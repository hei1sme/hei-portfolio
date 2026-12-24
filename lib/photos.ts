export type TrailPhoto = { src: string; alt: string; caption: string };

// Photos for the photos.exe window on the homepage desktop. The window and its taskbar
// button stay hidden while this list is empty. Put files in public/images/trail/ and add, e.g.
// { src: "/images/trail/morning-run.webp", alt: "What the photo shows", caption: "Where, when" }
export const trailPhotos: TrailPhoto[] = [];
