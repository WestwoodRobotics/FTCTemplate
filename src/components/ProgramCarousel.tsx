import { createSignal, onCleanup, onMount, type Component } from "solid-js";

import { arrow_left, arrow_right, close } from "../icons";

type CarouselImage = {
  src: string;
  alt: string;
  label: string;
};

type ProgramCarouselProps = {
  images: CarouselImage[];
};

const ProgramCarousel: Component<ProgramCarouselProps> = (props) => {
  const autoAdvanceMs = 5500;
  const [activeIndex, setActiveIndex] = createSignal(0);
  const [progressKey, setProgressKey] = createSignal(1);
  const [zoomedIndex, setZoomedIndex] = createSignal<number | null>(null);
  let intervalId: number | undefined;

  const imageCount = () => props.images.length;
  const goTo = (index: number) => {
    const nextIndex = (index + imageCount()) % imageCount();
    if (nextIndex !== activeIndex()) setProgressKey((key) => key + 1);
    setActiveIndex(nextIndex);
  };
  const goNext = () => goTo(activeIndex() + 1);
  const goZoomPrevious = () => setZoomedIndex((current) => current === null ? null : (current - 1 + imageCount()) % imageCount());
  const goZoomNext = () => setZoomedIndex((current) => current === null ? null : (current + 1) % imageCount());

  onMount(() => {
    intervalId = window.setInterval(goNext, autoAdvanceMs);
  });

  onCleanup(() => {
    if (intervalId) window.clearInterval(intervalId);
  });

  return (
    <div class="program-carousel" aria-label="Program photos">
      <div class="program-carousel-stage">
        <div class="carousel-slide-track" style={{ transform: `translateX(-${activeIndex() * 100}%)` }}>
          {props.images.map((image, index) => (
            <figure aria-hidden={activeIndex() !== index}>
              <button type="button" class="carousel-image-button" aria-label={`Open ${image.label}`} onclick={() => setZoomedIndex(index)}>
                <img src={image.src} alt={image.alt} />
              </button>
            </figure>
          ))}
        </div>
      </div>
      <div class="carousel-progress" aria-hidden="true">
        <span
          class={`carousel-progress-fill ${progressKey() % 2 === 0 ? "progress-even" : "progress-odd"}`}
          style={{ "animation-duration": `${autoAdvanceMs}ms` }}
        />
      </div>

      {zoomedIndex() !== null && (
        <div class="image-lightbox" role="dialog" aria-modal="true" aria-label={props.images[zoomedIndex()!].label}>
          <button type="button" class="lightbox-close" aria-label="Close image" onclick={() => setZoomedIndex(null)}>
            {close()}
          </button>
          <button type="button" class="lightbox-arrow previous" aria-label="Previous image" onclick={goZoomPrevious}>
            {arrow_left()}
          </button>
          <figure>
            <img src={props.images[zoomedIndex()!].src} alt={props.images[zoomedIndex()!].alt} />
            <figcaption>{props.images[zoomedIndex()!].label}</figcaption>
          </figure>
          <button type="button" class="lightbox-arrow next" aria-label="Next image" onclick={goZoomNext}>
            {arrow_right()}
          </button>
        </div>
      )}
    </div>
  );
};

export default ProgramCarousel;
