"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReviewMediaItem } from "@/lib/reviews";

interface ReviewReelsProps {
  items: readonly ReviewMediaItem[];
  layout?: "carousel" | "grid";
  ariaLabel?: string;
}

export function ReviewReels({
  items,
  layout = "carousel",
  ariaLabel = "Client video and screenshot reviews",
}: ReviewReelsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [pausedIndex, setPausedIndex] = useState<number | null>(null);

  const isOpen = openIndex !== null;

  const scrollCarousel = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(260, track.clientWidth * 0.72);
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }, []);

  const goToSlide = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const clamped = Math.max(0, Math.min(items.length - 1, index));
      const slide = slideRefs.current[clamped];
      if (slide) {
        slide.scrollIntoView({ behavior, block: "start" });
      }
      setActiveIndex(clamped);
      setPausedIndex(null);
    },
    [items.length]
  );

  const openModal = useCallback((index: number) => {
    setOpenIndex(index);
    setActiveIndex(index);
    setPausedIndex(null);
  }, []);

  const closeModal = useCallback(() => {
    for (const vid of videoRefs.current) {
      if (vid && !vid.paused) {
        vid.pause();
      }
    }
    setOpenIndex(null);
    setPausedIndex(null);
  }, []);

  // Lock body scroll and jump to clicked slide when modal opens
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const target = slideRefs.current[openIndex];
    if (target) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, openIndex]);

  // Track active slide during vertical snap-scroll
  useEffect(() => {
    if (!isOpen) return;
    const feed = feedRef.current;
    if (!feed || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
              setPausedIndex(null);
            }
          }
        }
      },
      { root: feed, threshold: 0.6 }
    );

    for (const slide of slideRefs.current) {
      if (slide) observer.observe(slide);
    }

    return () => observer.disconnect();
  }, [isOpen, items.length]);

  // Auto-play active video and pause inactive ones
  useEffect(() => {
    if (!isOpen) return;

    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      vid.muted = isMuted;

      if (idx === activeIndex && pausedIndex !== idx) {
        vid.currentTime = vid.currentTime > 0 && vid.ended ? 0 : vid.currentTime;
        const playPromise = vid.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Fallback to muted playback if browser blocks unmuted autoplay
            vid.muted = true;
            setIsMuted(true);
            vid.play().catch(() => {});
          });
        }
      } else if (!vid.paused) {
        vid.pause();
      }
    });
  }, [isOpen, activeIndex, isMuted, pausedIndex]);

  // Keyboard navigation when modal is open
  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        goToSlide(activeIndex + 1);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        goToSlide(activeIndex - 1);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, closeModal, goToSlide]);

  function toggleVideoPlayback(index: number) {
    const vid = videoRefs.current[index];
    if (!vid) return;
    if (vid.paused) {
      setPausedIndex(null);
      vid.play().catch(() => {});
    } else {
      vid.pause();
      setPausedIndex(index);
    }
  }

  return (
    <div className="hm-reel-section">
      {layout === "carousel" ? (
        <div className="hm-reel-carousel-wrap">
          <button
            type="button"
            className="hm-reel-arrow hm-reel-arrow--prev"
            aria-label="Scroll reviews left"
            onClick={() => scrollCarousel(-1)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div
            ref={trackRef}
            className="hm-reel-track"
            role="region"
            aria-label={ariaLabel}
          >
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="hm-reel-card"
                onClick={() => openModal(idx)}
                aria-label={
                  item.type === "video"
                    ? `Play ${item.alt}`
                    : `View ${item.alt}`
                }
              >
                {item.type === "video" ? (
                  <>
                    <video
                      src={`${item.src}#t=0.1`}
                      muted
                      playsInline
                      preload="metadata"
                      className="hm-reel-thumb"
                    />
                    <span className="hm-reel-play-badge" aria-hidden="true">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                      </svg>
                    </span>
                  </>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="hm-reel-thumb"
                  />
                )}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="hm-reel-arrow hm-reel-arrow--next"
            aria-label="Scroll reviews right"
            onClick={() => scrollCarousel(1)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="hm-reel-grid" role="region" aria-label={ariaLabel}>
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="hm-reel-card hm-reel-card--grid"
              onClick={() => openModal(idx)}
              aria-label={
                item.type === "video"
                  ? `Play ${item.alt}`
                  : `View ${item.alt}`
              }
            >
              {item.type === "video" ? (
                <>
                  <video
                    src={`${item.src}#t=0.1`}
                    muted
                    playsInline
                    preload="metadata"
                    className="hm-reel-thumb"
                  />
                  <span className="hm-reel-play-badge" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                    </svg>
                  </span>
                </>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="hm-reel-thumb"
                />
              )}
            </button>
          ))}
        </div>
      )}

      {isOpen && (
        <div
          className="hm-reel-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Client reviews reel viewer"
        >
          <div className="hm-reel-modal-bar">
            <span className="hm-reel-counter">
              {activeIndex + 1} / {items.length}
            </span>
            <div className="hm-reel-bar-actions">
              {items[activeIndex]?.type === "video" && (
                <button
                  type="button"
                  className="hm-reel-icon-btn"
                  onClick={() => setIsMuted((prev) => !prev)}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                      <line x1="22" y1="9" x2="16" y2="15" />
                      <line x1="16" y1="9" x2="22" y2="15" />
                    </svg>
                  ) : (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                  )}
                </button>
              )}
              <button
                type="button"
                className="hm-reel-icon-btn"
                onClick={closeModal}
                aria-label="Close review viewer"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div ref={feedRef} className="hm-reel-feed">
            {items.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                data-index={idx}
                className="hm-reel-slide"
              >
                <div className="hm-reel-stage">
                  {item.type === "video" ? (
                    <button
                      type="button"
                      className="hm-reel-video-btn"
                      onClick={() => toggleVideoPlayback(idx)}
                      aria-label={
                        pausedIndex === idx ? "Play video" : "Pause video"
                      }
                    >
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={item.src}
                        playsInline
                        loop
                        preload={
                          Math.abs(idx - activeIndex) <= 1 ? "auto" : "metadata"
                        }
                        className="hm-reel-media"
                      />
                      {pausedIndex === idx && (
                        <span className="hm-reel-paused-icon" aria-hidden="true">
                          <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                          </svg>
                        </span>
                      )}
                    </button>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="hm-reel-media hm-reel-media--img"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="hm-reel-nav-controls">
            <button
              type="button"
              className="hm-reel-icon-btn"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous review"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>
            <button
              type="button"
              className="hm-reel-icon-btn"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === items.length - 1}
              aria-label="Next review"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
