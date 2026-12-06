/**
 * Optional 16:9 video introduction block.
 *
 * HOW TO ADD YOUR REAL VIDEO:
 * Replace the `.hm-video-placeholder` div below with either:
 * 1. A YouTube / Vimeo embed:
 *    <iframe
 *      src="https://www.youtube-nocookie.com/embed/YOUR_VIDEO_ID"
 *      title="Meet Dietitian Sarath — How Online Nutrition Programs Work"
 *      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
 *      allowFullScreen
 *      className="hm-video-embed"
 *    />
 * 2. Or a self-hosted MP4 video:
 *    <video controls preload="metadata" poster="/images/sarath-hero.jpg" className="hm-video-embed">
 *      <source src="/videos/intro.mp4" type="video/mp4" />
 *    </video>
 */
export function VideoIntroBlock() {
  return (
    <div className="hm-video-wrap">
      <div className="hm-video-frame">
        {/* REPLACE WITH REAL VIDEO URL (YouTube iframe or <video> element) */}
        <div className="hm-video-placeholder">
          <span className="hm-video-play" aria-hidden="true">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
          <p className="hm-video-title">
            Video introduction placeholder — 16:9 frame
          </p>
          <p className="hm-video-sub">
            Add your clinic introduction or client story video URL in{" "}
            <code>components/VideoIntroBlock.tsx</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
