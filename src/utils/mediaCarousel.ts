import { enableDragScroll } from './dragScroll';

const AUTO_SCROLL_SPEED = 0.5; // pixels per frame

// Thumbnail strip of a game card: drag to scroll, plus arrows and an infinite auto-scroll
// when it is a carousel (its items are then rendered twice, so it can loop halfway).
export function setupMediaCarousel(wrapper: HTMLElement) {
  const track = wrapper.querySelector<HTMLElement>('.sub-media')!;
  pauseHiddenYoutubeVideos(track);

  if (!track.classList.contains('is-carousel')) {
    enableDragScroll(track);
    return;
  }

  let exactScroll = track.scrollLeft; // scrollLeft may be rounded, so keep the exact value here
  let isHovered = false;

  const syncScroll = () => {
    exactScroll = track.scrollLeft;
    loopScroll();
  };

  const loopScroll = () => {
    const halfWidth = track.scrollWidth / 2;
    if (track.scrollLeft >= halfWidth) {
      track.scrollLeft -= halfWidth;
      exactScroll -= halfWidth;
    } else if (track.scrollLeft <= 0) {
      track.scrollLeft += halfWidth;
      exactScroll += halfWidth;
    }
  };

  const scrollByOneItem = (direction: 1 | -1) => {
    track.scrollBy({ left: (direction * track.clientWidth) / 3, behavior: 'smooth' });
    setTimeout(syncScroll, 350); // once the smooth scroll is over
  };

  wrapper.addEventListener('mouseenter', () => { isHovered = true; });
  wrapper.addEventListener('mouseleave', () => {
    isHovered = false;
    syncScroll(); // resume auto-scroll from where the user left it
  });
  wrapper.querySelector('.prev-btn')?.addEventListener('click', () => scrollByOneItem(-1));
  wrapper.querySelector('.next-btn')?.addEventListener('click', () => scrollByOneItem(1));

  const isMouseDown = enableDragScroll(track, syncScroll);

  const autoScroll = () => {
    if (!isMouseDown() && !isHovered) {
      exactScroll += AUTO_SCROLL_SPEED;
      track.scrollLeft = exactScroll;
      loopScroll();
    }
    requestAnimationFrame(autoScroll);
  };
  autoScroll();
}

function pauseHiddenYoutubeVideos(track: HTMLElement) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) continue;
      entry.target.querySelector('iframe')?.contentWindow
        ?.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    }
  }, { root: track, threshold: 0.1 });

  track.querySelectorAll('.sub-media-item').forEach((item) => observer.observe(item));
}
