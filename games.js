// Every game on the page, in the order shown. FreeMTG's spot at the top is in index.html.
//
// To add a game: copy one block, paste it at the top of the list, change the words,
// and put its picture (800 x 450) in the images folder.
//
//   kind    'play' for a browser game, 'download' for something people install
//   note    short line under the description (what people need to run it)
//   added   'YYYY-MM-DD' shows a "New" tag for 45 days; leave it out for older games
//   legal   optional notice added to the bottom of the page
window.GAMES = [
  {
    name: 'STORMWAKE',
    blurb: 'Arcade racing in powerboats that change shape.',
    picture: 'images/stormwake.jpg',
    link: 'https://stormwake.digidice.net/',
    kind: 'play',
    note: 'Computer, Chrome or Edge',
  },
  {
    name: 'VEC SHOT',
    blurb: 'A top-down ricochet roguelite. Every wall is a weapon.',
    picture: 'images/vec-shot.jpg',
    link: 'https://vecshot.digidice.net/',
    kind: 'play',
    note: 'Best on a computer',
  },
];
