import coverTokenization from "@/assets/cover-tokenization.jpg";
import coverVoice from "@/assets/cover-voice.jpg";
import coverAudio from "@/assets/cover-audio.jpg";
import coverSovereign from "@/assets/cover-sovereign.jpg";
import coverBigData from "@/assets/cover-bigdata.jpg";
import coverSystems from "@/assets/cover-systems.jpg";

/**
 * Maps a blog post slug to a bundled cover image.
 * Falls back to undefined when no curated cover exists, in which case the
 * post's own cover_image_url (if any) is used.
 */
export const blogCoverBySlug: Record<string, string> = {
  "swahili-tokenization-matters": coverTokenization,
  "voice-ai-tanzanian-hospitals": coverVoice,
  "swahili-audio-corpus": coverAudio,
  "sovereign-ai-east-africa": coverSovereign,
  "big-data-african-enterprise": coverBigData,
  "system-development-east-africa": coverSystems,
};

export function getCoverForSlug(slug: string, fallback?: string | null): string | undefined {
  return blogCoverBySlug[slug] ?? (fallback || undefined);
}
