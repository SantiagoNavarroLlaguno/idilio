/**
 * Firebase Firestore Seed Data Script
 * 
 * Run this script to populate your Firestore database with initial data.
 * 
 * Usage:
 * 1. Install Firebase CLI: npm install -g firebase-tools
 * 2. Login: firebase login
 * 3. Initialize: firebase init firestore
 * 4. Run this script: node firebase/seed-data.js
 * 
 * Or use the Firebase Console to manually add the data.
 */

const admin = require('firebase-admin');

// Initialize Firebase Admin (you'll need to download serviceAccountKey.json from Firebase Console)
// const serviceAccount = require('./serviceAccountKey.json');
// admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });

// For manual seeding via Firebase Console, use the data below:

const seedData = {
  categories: [
    { id: 'cat-drama', name: 'Drama', created_at: new Date().toISOString() },
    { id: 'cat-comedia', name: 'Comedia', created_at: new Date().toISOString() },
    { id: 'cat-populares', name: 'Populares', created_at: new Date().toISOString() },
  ],
  shows: [
    // Drama
    {
      id: 'show-breaking-bad',
      title: 'Breaking Bad',
      synopsis: 'Un profesor de química se convierte en fabricante de metanfetaminas después de ser diagnosticado con cáncer.',
      poster_url: 'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
      category_id: 'cat-drama',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-the-crown',
      title: 'The Crown',
      synopsis: 'Sigue la vida política rivalidades y romances de la reina Isabel II y los eventos que dieron forma a la segunda mitad del siglo XX.',
      poster_url: 'https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg',
      category_id: 'cat-drama',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-game-of-thrones',
      title: 'Game of Thrones',
      synopsis: 'Nueve familias nobles luchan por el control de las tierras de Westeros, mientras un antiguo enemigo regresa después de estar dormido durante milenios.',
      poster_url: 'https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg',
      category_id: 'cat-drama',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-stranger-things',
      title: 'Stranger Things',
      synopsis: 'Cuando un niño desaparece, una pequeña ciudad revela un misterio que involucra experimentos secretos, fuerzas sobrenaturales y una niña muy extraña.',
      poster_url: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
      category_id: 'cat-drama',
      created_at: new Date().toISOString(),
    },
    // Comedia
    {
      id: 'show-the-office',
      title: 'The Office',
      synopsis: 'Una comedia mockumentary sobre un grupo de típicos trabajadores de oficina, donde el trabajo diario consiste en conflictos egoístas, comportamiento inapropiado y tedio.',
      poster_url: 'https://image.tmdb.org/t/p/w500/qWnJzyZhyy74gjpSjPmnm3xqyqy.jpg',
      category_id: 'cat-comedia',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-friends',
      title: 'Friends',
      synopsis: 'Sigue las vidas personales y profesionales de seis amigos de veintitantos años que viven en Manhattan.',
      poster_url: 'https://image.tmdb.org/t/p/w500/f496cm9enuEsZkSPzCwnTESEK5s.jpg',
      category_id: 'cat-comedia',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-big-bang-theory',
      title: 'The Big Bang Theory',
      synopsis: 'Un grupo de físicos geek y sus amigos navegan por la vida en Pasadena, California.',
      poster_url: 'https://image.tmdb.org/t/p/w500/ooBGRQBdbGzBxAVfExiO8r7kloA.jpg',
      category_id: 'cat-comedia',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-brooklyn-nine-nine',
      title: 'Brooklyn Nine-Nine',
      synopsis: 'Las aventuras cómicas de un grupo de detectives en una comisaría de policía de Brooklyn.',
      poster_url: 'https://image.tmdb.org/t/p/w500/hgUS8Jm6d8X5H0WCN60HdV2fDvN.jpg',
      category_id: 'cat-comedia',
      created_at: new Date().toISOString(),
    },
    // Populares
    {
      id: 'show-mandalorian',
      title: 'The Mandalorian',
      synopsis: 'Las aventuras de un cazarrecompensas solitario en los confines de la galaxia, lejos de la autoridad de la Nueva República.',
      poster_url: 'https://image.tmdb.org/t/p/w500/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg',
      category_id: 'cat-populares',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-witcher',
      title: 'The Witcher',
      synopsis: 'Geralt de Rivia, un cazador de monstruos mutado, lucha por encontrar su lugar en un mundo donde las personas suelen ser más malvadas que las bestias.',
      poster_url: 'https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg',
      category_id: 'cat-populares',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-house-of-cards',
      title: 'House of Cards',
      synopsis: 'Un congresista despiadado y su igualmente despiadada esposa maniobran para obtener poder en Washington D.C.',
      poster_url: 'https://image.tmdb.org/t/p/w500/hKWxWjFwnM0sJ3bO0kF9VnJpB5l.jpg',
      category_id: 'cat-populares',
      created_at: new Date().toISOString(),
    },
    {
      id: 'show-the-boys',
      title: 'The Boys',
      synopsis: 'Un grupo de vigilantes se propone derribar superhéroes corruptos que abusan de sus superpoderes en lugar de usarlos para el bien.',
      poster_url: 'https://image.tmdb.org/t/p/w500/mY7SeH4HFFxW1hiI6cWuwCRKptN.jpg',
      category_id: 'cat-populares',
      created_at: new Date().toISOString(),
    },
  ],
  chapters: [
    // Breaking Bad
    { show_id: 'show-breaking-bad', chapter_number: 1, title: 'Pilot', created_at: new Date().toISOString() },
    { show_id: 'show-breaking-bad', chapter_number: 2, title: "Cat's in the Bag...", created_at: new Date().toISOString() },
    { show_id: 'show-breaking-bad', chapter_number: 3, title: "...And the Bag's in the River", created_at: new Date().toISOString() },
    { show_id: 'show-breaking-bad', chapter_number: 4, title: 'Cancer Man', created_at: new Date().toISOString() },
    { show_id: 'show-breaking-bad', chapter_number: 5, title: 'Gray Matter', created_at: new Date().toISOString() },
    // The Crown
    { show_id: 'show-the-crown', chapter_number: 1, title: 'Wolferton Splash', created_at: new Date().toISOString() },
    { show_id: 'show-the-crown', chapter_number: 2, title: 'Hyde Park Corner', created_at: new Date().toISOString() },
    { show_id: 'show-the-crown', chapter_number: 3, title: 'Windsor', created_at: new Date().toISOString() },
    { show_id: 'show-the-crown', chapter_number: 4, title: 'Act of God', created_at: new Date().toISOString() },
    // Game of Thrones
    { show_id: 'show-game-of-thrones', chapter_number: 1, title: 'Winter Is Coming', created_at: new Date().toISOString() },
    { show_id: 'show-game-of-thrones', chapter_number: 2, title: 'The Kingsroad', created_at: new Date().toISOString() },
    { show_id: 'show-game-of-thrones', chapter_number: 3, title: 'Lord Snow', created_at: new Date().toISOString() },
    { show_id: 'show-game-of-thrones', chapter_number: 4, title: 'Cripples, Bastards, and Broken Things', created_at: new Date().toISOString() },
    { show_id: 'show-game-of-thrones', chapter_number: 5, title: 'The Wolf and the Lion', created_at: new Date().toISOString() },
    // Stranger Things
    { show_id: 'show-stranger-things', chapter_number: 1, title: 'Chapter One: The Vanishing of Will Byers', created_at: new Date().toISOString() },
    { show_id: 'show-stranger-things', chapter_number: 2, title: 'Chapter Two: The Weirdo on Maple Street', created_at: new Date().toISOString() },
    { show_id: 'show-stranger-things', chapter_number: 3, title: 'Chapter Three: Holly, Jolly', created_at: new Date().toISOString() },
    { show_id: 'show-stranger-things', chapter_number: 4, title: 'Chapter Four: The Body', created_at: new Date().toISOString() },
    // The Office
    { show_id: 'show-the-office', chapter_number: 1, title: 'Pilot', created_at: new Date().toISOString() },
    { show_id: 'show-the-office', chapter_number: 2, title: 'Diversity Day', created_at: new Date().toISOString() },
    { show_id: 'show-the-office', chapter_number: 3, title: 'Health Care', created_at: new Date().toISOString() },
    { show_id: 'show-the-office', chapter_number: 4, title: 'The Alliance', created_at: new Date().toISOString() },
    { show_id: 'show-the-office', chapter_number: 5, title: 'Basketball', created_at: new Date().toISOString() },
    // Friends
    { show_id: 'show-friends', chapter_number: 1, title: 'The One Where Monica Gets a Roommate', created_at: new Date().toISOString() },
    { show_id: 'show-friends', chapter_number: 2, title: 'The One with the Sonogram at the End', created_at: new Date().toISOString() },
    { show_id: 'show-friends', chapter_number: 3, title: 'The One with the Thumb', created_at: new Date().toISOString() },
    { show_id: 'show-friends', chapter_number: 4, title: 'The One with George Stephanopoulos', created_at: new Date().toISOString() },
    // The Big Bang Theory
    { show_id: 'show-big-bang-theory', chapter_number: 1, title: 'Pilot', created_at: new Date().toISOString() },
    { show_id: 'show-big-bang-theory', chapter_number: 2, title: 'The Big Bran Hypothesis', created_at: new Date().toISOString() },
    { show_id: 'show-big-bang-theory', chapter_number: 3, title: 'The Fuzzy Boots Corollary', created_at: new Date().toISOString() },
    { show_id: 'show-big-bang-theory', chapter_number: 4, title: 'The Luminous Fish Effect', created_at: new Date().toISOString() },
    { show_id: 'show-big-bang-theory', chapter_number: 5, title: 'The Hamburger Postulate', created_at: new Date().toISOString() },
    // Brooklyn Nine-Nine
    { show_id: 'show-brooklyn-nine-nine', chapter_number: 1, title: 'Pilot', created_at: new Date().toISOString() },
    { show_id: 'show-brooklyn-nine-nine', chapter_number: 2, title: 'The Tagger', created_at: new Date().toISOString() },
    { show_id: 'show-brooklyn-nine-nine', chapter_number: 3, title: 'The Slump', created_at: new Date().toISOString() },
    { show_id: 'show-brooklyn-nine-nine', chapter_number: 4, title: 'M.E. Time', created_at: new Date().toISOString() },
    // The Mandalorian
    { show_id: 'show-mandalorian', chapter_number: 1, title: 'Chapter 1: The Mandalorian', created_at: new Date().toISOString() },
    { show_id: 'show-mandalorian', chapter_number: 2, title: 'Chapter 2: The Child', created_at: new Date().toISOString() },
    { show_id: 'show-mandalorian', chapter_number: 3, title: 'Chapter 3: The Sin', created_at: new Date().toISOString() },
    { show_id: 'show-mandalorian', chapter_number: 4, title: 'Chapter 4: Sanctuary', created_at: new Date().toISOString() },
    { show_id: 'show-mandalorian', chapter_number: 5, title: 'Chapter 5: The Gunslinger', created_at: new Date().toISOString() },
    // The Witcher
    { show_id: 'show-witcher', chapter_number: 1, title: "The End's Beginning", created_at: new Date().toISOString() },
    { show_id: 'show-witcher', chapter_number: 2, title: 'Four Marks', created_at: new Date().toISOString() },
    { show_id: 'show-witcher', chapter_number: 3, title: 'Betrayer Moon', created_at: new Date().toISOString() },
    { show_id: 'show-witcher', chapter_number: 4, title: 'Of Banquets, Bastards and Burials', created_at: new Date().toISOString() },
    // House of Cards
    { show_id: 'show-house-of-cards', chapter_number: 1, title: 'Chapter 1', created_at: new Date().toISOString() },
    { show_id: 'show-house-of-cards', chapter_number: 2, title: 'Chapter 2', created_at: new Date().toISOString() },
    { show_id: 'show-house-of-cards', chapter_number: 3, title: 'Chapter 3', created_at: new Date().toISOString() },
    { show_id: 'show-house-of-cards', chapter_number: 4, title: 'Chapter 4', created_at: new Date().toISOString() },
    { show_id: 'show-house-of-cards', chapter_number: 5, title: 'Chapter 5', created_at: new Date().toISOString() },
    // The Boys
    { show_id: 'show-the-boys', chapter_number: 1, title: 'The Name of the Game', created_at: new Date().toISOString() },
    { show_id: 'show-the-boys', chapter_number: 2, title: 'Cherry', created_at: new Date().toISOString() },
    { show_id: 'show-the-boys', chapter_number: 3, title: 'Get Some', created_at: new Date().toISOString() },
    { show_id: 'show-the-boys', chapter_number: 4, title: 'The Female of the Species', created_at: new Date().toISOString() },
  ],
};

// Export for manual use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = seedData;
}

console.log('Seed data structure ready. Use this data to populate Firestore via Firebase Console or Admin SDK.');

