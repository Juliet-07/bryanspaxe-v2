// The hero background video is built from client project photos (see public/media/hero-reel.mp4).
// `at` is the second at which each shot starts; the caption and link follow the video.
// When the video file is replaced with real footage, update these timings and captions.
export const heroReel = {
  video: "/media/hero-reel.mp4",
  poster: "/images/home/hero-poster.jpg",
  duration: 25,
  shots: [
    { at: 0, project: "sentuo", title: "Sentuo Oil & Petrochemical Refinery", place: "Tema, Ghana" },
    { at: 4.5, project: "sentuo", title: "Sentuo Refinery control room", place: "SUPCON supOS commissioning" },
    { at: 8.5, project: "bua", title: "BUA Sugar Refinery", place: "Apapa, Lagos" },
    { at: 12.5, project: "olorunsogo", title: "Pacific Energy · Olorunsogo Power Plant", place: "Thermal mass flow meters" },
    { at: 16.5, project: "seplat", title: "Seplat Energy", place: "Ohaji, Imo State" },
    { at: 20.5, project: "bua", title: "BUA Sugar Refinery", place: "Wastewater treatment plant revamp" },
  ],
};
