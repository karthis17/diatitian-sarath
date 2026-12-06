export interface ReviewMediaItem {
  id: string;
  type: "video" | "image";
  src: string;
  alt: string;
}

const VIDEO_FILES = [
  "1000293840.webm",
  "1000294566.webm",
  "1000307744.webm",
  "1000308670.webm",
  "1000312426.webm",
  "1000375129.webm",
  "1000390703.webm",
  "1000473943.webm",
  "1000476170.webm",
] as const;

const IMAGE_FILES = [
  "IMG-20260217-WA0053.webp",
  "IMG-20260217-WA0055.webp",
  "IMG-20260515-WA0055.webp",
  "IMG-20260702-WA0081.webp",
  "IMG-20260706-WA0057.webp",
  "IMG_20241227_062658_481.webp",
  "IMG_20260301_114006.webp",
  "IMG_20260308_075927.webp",
  "IMG_20260411_093333.webp",
  "IMG_20260424_231850_412.webp",
  "IMG_20260425_233009.webp",
  "IMG_20260505_225437_096.webp",
  "IMG_20260516_233110.webp",
  "IMG_20260527_070915.webp",
  "IMG_20260605_174502.webp",
  "IMG_20260609_175732.webp",
  "IMG_20260613_182205.webp",
  "IMG_20260630_201637.webp",
] as const;

function makeVideo(file: string, index: number): ReviewMediaItem {
  return {
    id: `review-vid-${index + 1}`,
    type: "video",
    src: `/images/review/${file}`,
    alt: `Client video review ${index + 1} for Dietitian Sarath`,
  };
}

function makeImage(file: string, index: number): ReviewMediaItem {
  return {
    id: `review-img-${index + 1}`,
    type: "image",
    src: `/images/review/${file}`,
    alt: `Client review screenshot ${index + 1} for Dietitian Sarath`,
  };
}

const ALL_VIDEOS = VIDEO_FILES.map(makeVideo);
const ALL_IMAGES = IMAGE_FILES.map(makeImage);

/**
 * 8 mixed reviews for the Home page carousel (6 videos + 2 screenshots interleaved).
 */
export const HOME_REVIEW_MEDIA: readonly ReviewMediaItem[] = [
  ALL_VIDEOS[0],
  ALL_IMAGES[0],
  ALL_VIDEOS[1],
  ALL_VIDEOS[2],
  ALL_IMAGES[1],
  ALL_VIDEOS[3],
  ALL_VIDEOS[4],
  ALL_VIDEOS[5],
];

/**
 * All 27 client review videos & screenshots for the Stories page grid & full-screen reel viewer.
 */
export const REVIEW_MEDIA: readonly ReviewMediaItem[] = [
  ...HOME_REVIEW_MEDIA,
  ALL_IMAGES[2],
  ALL_VIDEOS[6],
  ALL_IMAGES[3],
  ALL_IMAGES[4],
  ALL_VIDEOS[7],
  ALL_IMAGES[5],
  ALL_IMAGES[6],
  ALL_VIDEOS[8],
  ...ALL_IMAGES.slice(7),
];
