/*
  PERSONAL WORKS — drawings, paintings, animations and other personal pieces.

  One list, shown three per row on a computer, filled left to right (newest first).
  To split the page into sections, use several { title: "Drawing", pieces: [...] } blocks.
  A piece:  { src: "personal/drawing/file.jpg", title: "Untitled", medium: "Charcoal on paper", size: "15.5 × 21.5 in", year: "2023" }
  home: "small image" also puts the piece on the home screen with the works.
        It can be a small mp4 too; put a still with the same name (.jpg) next to it.
        ringSize sets how big it is in the ring (most pieces are about 0.6, works about 1.1).
        homeOrder: a number, puts the piece later or earlier among the personal pieces on the home screen.
  edge: true draws a thin grey line around a piece with a white background
        (on the home screen its card gets a hint of grey instead).
  series: give pieces of one project the same name. Only the first one shows on the page;
  click it and the enlarged view lets you go through the rest. seriesMedium on that first piece
  is the line under the title on the page, for the whole series.
  Only src is required. Images (jpg, png, gif) and videos (mp4) both work.
  Put the files in the personal/ folder. Newest pieces first.
  A section with no pieces yet shows "Coming soon".
*/
window.PERSONAL = [
  { pieces: [
    { src: "personal/graphic/red-sheep-motion-web.mp4", title: "Year of the Red Sheep", medium: "Motion poster", year: "2027", series: "red-sheep", seriesMedium: "Poster series", edge: true, home: "personal/thumb/red-sheep-motion.mp4", ringSize: 1 },
    { src: "personal/graphic/red-sheep-mockup-white.jpg", title: "Year of the Red Sheep", medium: "Poster mockup", year: "2027", series: "red-sheep" },
    { src: "personal/graphic/red-sheep-mockup-black.jpg", title: "Year of the Red Sheep", medium: "Poster mockup", year: "2027", series: "red-sheep" },
    { src: "personal/graphic/red-sheep-poster-white.jpg", title: "Year of the Red Sheep", medium: "Poster", year: "2027", series: "red-sheep", edge: true },
    { src: "personal/graphic/red-sheep-poster-black.jpg", title: "Year of the Red Sheep", medium: "Poster", year: "2027", series: "red-sheep" },
    { src: "personal/animation/vibing.gif", title: "Vibing", medium: "Animation", year: "2024", home: "personal/animation/vibing.gif" }, // the artist's original GIF, unchanged
    // size = the real sheet (4-jeol, 394 × 545 mm = 15.5 × 21.5 in); the photo is cropped to the paper edge. Sizes are in inches.
    { src: "personal/drawing/untitled-2023.jpg", title: "Untitled", medium: "Charcoal on paper", size: "15.5 × 21.5 in", year: "2023" },
    { src: "personal/drawing/brothership.jpg", title: "Brothership", medium: "Colored pencil and watercolor", size: "14.6 × 14.6 in", year: "2022" },
    { src: "personal/painting/january-1st.jpg", title: "January 1st", medium: "Oil on canvas", size: "51.2 × 38.2 in", year: "2022", home: "personal/thumb/january-1st.jpg", homeOrder: 2 },
    { src: "personal/drawing/nostalgia.jpg", title: "Nostalgia", medium: "Pen, watercolor, and ink on illustration board", size: "12.6 × 20.1 in", year: "2022" },
    { src: "personal/drawing/emptiness-in-repetitive-lifetime.jpg", title: "Emptiness in Repetitive Lifetime", medium: "Pen and marker on wooden panel", size: "13 × 17.7 in", year: "2021" },
    { src: "personal/drawing/untitled-2018.jpg", title: "Untitled", medium: "Charcoal on paper", size: "15.5 × 21.5 in", year: "2018", home: "personal/thumb/untitled-2018.jpg", homeOrder: 1 },
  ] },
];
