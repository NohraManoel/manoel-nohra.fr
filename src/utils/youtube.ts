// Embed URL for a YouTube link (youtu.be, watch?v= or embed/), or null if it isn't one.
export function getYoutubeEmbedUrl(url: string): string | null {
  const id = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|watch\?(?:.*&)?v=))([\w-]{11})/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&enablejsapi=1` : null;
}
