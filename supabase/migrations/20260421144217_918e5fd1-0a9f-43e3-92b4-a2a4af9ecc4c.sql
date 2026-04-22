-- Roles infrastructure (security best practice)
CREATE TYPE public.app_role AS ENUM ('admin', 'editor', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage roles"
ON public.user_roles FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Updated-at trigger function (shared)
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Blog posts
CREATE TABLE public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  tag TEXT NOT NULL,
  cover_image_url TEXT,
  author_name TEXT NOT NULL DEFAULT 'Swahili Developers',
  read_minutes INT NOT NULL DEFAULT 5,
  published BOOLEAN NOT NULL DEFAULT true,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published posts"
ON public.blog_posts FOR SELECT
TO anon, authenticated
USING (published = true);

CREATE POLICY "Admins can read all posts"
ON public.blog_posts FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert posts"
ON public.blog_posts FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update posts"
ON public.blog_posts FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete posts"
ON public.blog_posts FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_blog_posts_updated_at
BEFORE UPDATE ON public.blog_posts
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_blog_posts_published_at ON public.blog_posts (published_at DESC) WHERE published = true;
CREATE INDEX idx_blog_posts_tag ON public.blog_posts (tag);

-- Publications
CREATE TABLE public.publications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  authors TEXT NOT NULL,
  venue TEXT NOT NULL,
  year INT NOT NULL,
  abstract TEXT NOT NULL,
  link_url TEXT,
  pdf_url TEXT,
  category TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.publications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read publications"
ON public.publications FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Admins can insert publications"
ON public.publications FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update publications"
ON public.publications FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete publications"
ON public.publications FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_publications_updated_at
BEFORE UPDATE ON public.publications
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_publications_year ON public.publications (year DESC);
CREATE INDEX idx_publications_category ON public.publications (category);

-- Seed blog posts
INSERT INTO public.blog_posts (slug, title, excerpt, content, tag, read_minutes, published_at) VALUES
('swahili-tokenization-matters', 'Why Swahili tokenization matters for African LLMs',
 'Most LLMs treat Swahili as an afterthought. We dug into the tokenizer to understand what that costs in practice.',
 E'## The hidden cost of poor tokenization\n\nWhen we benchmarked five major LLMs on Swahili reasoning tasks, the same sentence consumed **2.4× more tokens** than its English equivalent. That gap is not just an inference-cost problem — it directly degrades model quality on African languages.\n\n### What we found\n\n- Sub-word tokenizers split common Swahili morphemes into fragments\n- Noun-class prefixes (`m-`, `wa-`, `ki-`, `vi-`) get separated from their stems\n- Long agglutinative verbs become up to 9 tokens for what should be 1–2\n\n### What we are doing about it\n\nWe are training a Swahili-first BPE tokenizer on 4.2B tokens of locally collected text — news, parliamentary records, Wikipedia, and community-contributed conversational data. Early results show a **38% reduction** in token count and measurable improvements on downstream QA.\n\nThe full technical report is forthcoming on our Publications page.',
 'Swahili NLP', 8, '2026-04-12'),
('voice-ai-tanzanian-hospitals', 'Lessons from deploying voice AI in Tanzanian hospitals',
 'What changes when your transcription model has to work in a busy ward with three languages mid-sentence.',
 E'## Code-switching is the norm, not the exception\n\nIn the cardiology ward at Muhimbili, a single doctor–patient consultation routinely shifts between Swahili, English medical terminology, and one of several regional languages. Off-the-shelf ASR systems collapse under this load.\n\n### Three things we changed\n\n1. **Mixed-vocabulary acoustic modeling** rather than language-detection switching\n2. **Domain-specific fine-tuning** on 1,200 hours of clinical audio (consented and de-identified)\n3. **On-device inference** so patient audio never leaves the hospital network\n\n### Results so far\n\nWord error rate dropped from 41% (baseline) to 12% on real ward recordings. More importantly, doctors stopped switching the recorder off mid-consultation — the trust signal we actually care about.',
 'Health AI', 11, '2026-03-28'),
('swahili-audio-corpus', 'Building an ethically sourced Swahili audio corpus',
 'Consent, compensation, and dialect coverage — the human side of dataset collection.',
 E'## Datasets are not neutral\n\nEvery hour of audio in our corpus has a name behind it, a consent form on file, and a payment trail. That sounds obvious; in practice it is rare in African AI work.\n\n### How the corpus is structured\n\n- **3,400 hours** across Standard Swahili, Coastal, Unguja, and Pemba dialects\n- **Gender-balanced** speakers across five age brackets\n- **Open-licensed subset** (400 hours) for research; full corpus available under commercial terms\n\n### What we learned about consent\n\nForms in English, even with Swahili summaries, did not work. We rebuilt the consent flow as a guided audio conversation in Swahili, with the speaker recording their own consent statement. Withdrawal rates dropped, and trust scores went up.',
 'Data ecosystem', 6, '2026-03-04'),
('sovereign-ai-east-africa', 'What ''sovereign AI'' really means for East Africa',
 'Beyond the buzzword: the policy and infrastructure choices that decide who owns African AI.',
 E'## Sovereignty is an infrastructure question\n\nEveryone is talking about sovereign AI. Few are talking about the GPU lease agreements, the data residency rules, or the talent pipelines that actually decide who controls a model trained on African data.\n\n### Three things we are watching\n\n1. **Compute** — Tanzania, Kenya, and Rwanda are negotiating regional GPU capacity. The terms matter more than the headlines.\n2. **Data** — Cross-border data flow rules under the AfCFTA digital protocol will shape what corpora can legally exist.\n3. **Talent** — Sovereignty without local ML engineers is just rebranded dependency.\n\nWe will be releasing a longer position paper on this in Q3.',
 'AI in Africa', 9, '2026-02-19');

-- Seed publications
INSERT INTO public.publications (title, authors, venue, year, abstract, category, featured, link_url) VALUES
('SwahiliBERT: A morphologically-aware language model for East African Swahili',
 'M. Mwangi, A. Hassan, J. Kimaro, et al.',
 'AfricaNLP Workshop @ ICLR', 2026,
 'We present SwahiliBERT, a 340M-parameter encoder pretrained on 12B tokens of Swahili text with a morphologically-aware tokenizer. SwahiliBERT outperforms multilingual baselines by 14.2 F1 on Swahili NER and 9.8 EM on KiSwQA.',
 'NLP', true, '#'),
('Clinical voice transcription in low-resource multilingual settings',
 'F. Mushi, R. Otieno, P. Salim, S. Ngonyani',
 'ML4H — Machine Learning for Health', 2025,
 'A field study of automatic speech recognition deployed across three Tanzanian referral hospitals. We document a 29-point WER reduction on code-switched clinical audio using domain adaptation and on-device decoding.',
 'Health AI', true, '#'),
('An ethically sourced Swahili audio corpus: methodology and benchmarks',
 'A. Hassan, M. Mwangi, L. Komba',
 'LREC — Language Resources and Evaluation Conference', 2025,
 'We release a 3,400-hour Swahili speech corpus with documented consent, demographic balance, and dialect coverage. We provide ASR and TTS benchmarks across four dialects.',
 'Datasets', false, '#'),
('Document understanding for Kiswahili administrative records',
 'J. Kimaro, P. Salim, T. Mahmoud',
 'ICDAR Workshop on Document Intelligence', 2025,
 'We introduce a layout-aware OCR pipeline for handwritten and typewritten Kiswahili administrative documents, covering land titles, court records, and clinic ledgers.',
 'Computer Vision', false, '#'),
('Federated learning across African research hospitals: a deployment report',
 'R. Otieno, F. Mushi, M. Mwangi',
 'NeurIPS Workshop on Federated Learning', 2024,
 'Lessons from a 14-month federated learning deployment for medical imaging across four hospitals in Tanzania, Kenya, and Uganda. We discuss bandwidth constraints, governance, and model drift.',
 'Health AI', false, '#'),
('Towards sovereign AI: a policy framework for African data and compute',
 'Swahili Developers Policy Group',
 'Position paper — Swahili Developers', 2024,
 'A framework for evaluating AI sovereignty across compute, data, and talent dimensions, with concrete recommendations for East African Community member states.',
 'Policy', false, '#');