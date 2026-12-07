const alanTranscript = require('./transcripts/alan');
const andyTranscript = require('./transcripts/andy');
const anitaTranscript = require('./transcripts/anita');
const ashleyTranscript = require('./transcripts/ashley');
const beckyTranscript = require('./transcripts/becky');
const emilyTranscript = require('./transcripts/emily');
const florenceTranscript = require('./transcripts/florence');
const harunTranscript = require('./transcripts/harun');
// const jamesTranscript = require('./transcripts/james');
const jideTranscript = require('./transcripts/jide');
const johnTranscript = require('./transcripts/john');
const jonathanTranscript = require('./transcripts/jonathan');
const joseTranscript = require('./transcripts/jose');
const joshTranscript = require('./transcripts/josh');
const joshuaTranscript = require('./transcripts/joshua');
const martinTranscript = require('./transcripts/martin');
const michalTranscript = require('./transcripts/michal');
const philipTranscript = require('./transcripts/philip');
const rahimTranscript = require('./transcripts/rahim');
const stephenTranscript = require('./transcripts/stephen');
const timTranscript = require('./transcripts/tim');
const veriteeBarryTranscript = require('./transcripts/veritee-barry');

const stories = [
  {
    title: 'Alan',
    slug: 'alan',
    mainImage: 'alan.jpg',
    images: [
      'photo-8.jpg',
      'photo-12.jpg',
      'photo-13.jpg',
      'photo-20.jpg',
      'photo-32.jpg',
    ],
    audioFile: '/audio/alan.mp3',
    shortDescription: "Alan's photos",
    transcript: alanTranscript,
  },
  {
    title: 'Andy',
    slug: 'andy',
    mainImage: 'andy.jpg',
    images: [
      'photo-25.jpg',
      'photo-26.jpg',
      'photo-28.jpg',
      'photo-29.jpg',
      'photo-30.jpg',
    ],
    audioFile: '/audio/andy.mp3',
    shortDescription: "Andy's photos",
    transcript: andyTranscript,
  },
  {
    title: 'Anita',
    slug: 'anita',
    mainImage: 'anita.jpg',
    images: [
      'photo-48.jpg',
      'photo-49.jpg',
      'photo-50.jpg',
      'photo-51.jpg',
      'photo-52.jpg',
    ],
    audioFile: '/audio/anita.mp3',
    shortDescription: "Anita's photos",
    transcript: anitaTranscript,
  },
  {
    title: 'Ashley',
    slug: 'ashley',
    mainImage: 'ashley.jpg',
    images: [
      'photo-999.jpg',
      'photo-91.jpg',
      'photo-92.jpg',
      'photo-93.jpg',
      'photo-94.jpg',
      'photo-95.jpg',
    ],
    audioFile: '/audio/ashley.mp3',
    shortDescription: "Ashley's photos",
    transcript: ashleyTranscript,
  },
  {
    title: 'Becky',
    slug: 'becky',
    mainImage: 'becky.jpg',
    images: [
      'photo-82.jpg',
      'photo-83.jpg',
      'photo-84.jpg',
      'photo-85.jpg',
      'photo-106.jpg',
    ],
    audioFile: '/audio/becky.mp3',
    shortDescription: "Becky's photos",
    transcript: beckyTranscript,
  },
  {
    title: 'Emily',
    slug: 'emily',
    mainImage: 'emily.jpg',
    images: [
      'photo-107.jpg',
      'photo-108.jpg',
      'photo-109.jpg',
      'photo-110.jpg',
      'photo-111.jpg',
    ],
    audioFile: '/audio/emily.mp3',
    shortDescription: "Emily's photos",
    transcript: emilyTranscript,
  },
  {
    title: 'Florence',
    slug: 'florence',
    mainImage: 'florence.jpg',
    images: [
      'photo-9.jpg',
      'photo-11.jpg',
      'photo-16.jpg',
      'photo-18.jpg',
      'photo-112.jpg',
    ],
    audioFile: '/audio/florence.mp3',
    shortDescription: "Florence's photos",
    transcript: florenceTranscript,
  },
  {
    title: 'Harun',
    slug: 'harun',
    mainImage: 'harun.jpg',
    images: ['photo-42.jpg', 'photo-44.jpg', 'photo-45.jpg', 'photo-57.jpg'],
    audioFile: '/audio/harun.mp3',
    shortDescription: "Harun's photos",
    transcript: harunTranscript,
  },
  {
    title: 'Jide',
    slug: 'jide',
    mainImage: 'jide.jpg',
    images: [
      'photo-6.jpg',
      'photo-19.jpg',
      'photo-21.jpg',
      'photo-22.jpg',
      'photo-23.jpg',
    ],
    audioFile: '/audio/jide.mp3',
    shortDescription: "Jide's photos",
    transcript: jideTranscript,
  },
  {
    title: 'John',
    slug: 'john',
    mainImage: 'john.jpg',
    images: [
      'photo-38.jpg',
      'aphoto-196.jpg',
      'photo-97.jpg',
      'photo-390.jpg',
      'photo-40.jpg',
    ],
    audioFile: '/audio/john.mp3',
    shortDescription: "John's photos",
    transcript: johnTranscript,
  },
  {
    title: 'Jonathan',
    slug: 'jonathan',
    mainImage: 'jonathan.jpg',
    images: [
      'photo-1.jpg',
      'photo-5.jpg',
      'photo-15.jpg',
      'photo-17.jpg',
      'photo-98.jpg',
    ],
    audioFile: '/audio/jonathan.mp3',
    shortDescription: "Jonathan's photos",
    transcript: jonathanTranscript,
  },
  {
    title: 'José',
    slug: 'jose',
    mainImage: 'jose.jpg',
    images: [
      'photo-55.jpg',
      'photo-69.jpg',
      'photo-74.jpg',
      'photo-75.jpg',
      'photo-77.jpg',
    ],
    audioFile: '/audio/jose.mp3',
    shortDescription: "Jose's photos",
    transcript: joseTranscript,
  },
  {
    title: 'Josh',
    slug: 'josh',
    mainImage: 'josh.jpg',
    images: [
      'photo-35.jpg',
      'photo-62.jpg',
      'photo-63.jpg',
      'photo-64.jpg',
      'photo-68.jpg',
    ],
    audioFile: '/audio/josh.mp3',
    shortDescription: "Josh's photos",
    transcript: joshTranscript,
  },
  {
    title: 'Joshua',
    slug: 'joshua',
    mainImage: 'joshua.jpg',
    images: [
      'photo-27.jpg',
      'photo-33.jpg',
      'photo-54.jpg',
      'photo-81.jpg',
      'photo-105.jpg',
    ],
    audioFile: '/audio/joshua.mp3',
    shortDescription: "Joshua's photos",
    transcript: joshuaTranscript,
  },
  {
    title: 'Martin',
    slug: 'martin',
    mainImage: 'martin.jpg',
    images: [
      'photo-100.jpg',
      'photo-101.jpg',
      'photo-102.jpg',
      'photo-103.jpg',
      'photo-104.jpg',
    ],
    audioFile: '/audio/martin.mp3',
    shortDescription: "Martin's photos",
    transcript: martinTranscript,
  },
  {
    title: 'Michal',
    slug: 'michal',
    mainImage: 'michal.jpg',
    images: [
      'photo-2.jpg',
      'photo-4.jpg',
      'photo-7.jpg',
      'photo-10.jpg',
      'photo-14.jpg',
    ],
    audioFile: '',
    shortDescription: "Michal's photos",
    transcript: michalTranscript,
  },
  {
    title: 'Philip',
    slug: 'philip',
    mainImage: 'philip.jpg',
    images: [
      'photo-31.jpg',
      'photo-34.jpg',
      'photo-46.jpg',
      'photo-56.jpg',
      'photo-59.jpg',
    ],
    audioFile: '/audio/philip.mp3',
    shortDescription: "Philip's photos",
    transcript: philipTranscript,
  },
  {
    title: 'Rahim',
    slug: 'rahim',
    mainImage: 'rahim.jpg',
    images: [
      'photo-86.jpg',
      'photo-87.jpg',
      'photo-88.jpg',
      'photo-89.jpg',
      'photo-90.jpg',
    ],
    audioFile: '/audio/rahim.mp3',
    shortDescription: "Rahim's photos",
    transcript: rahimTranscript,
  },
  {
    title: 'Stephen',
    slug: 'stephen',
    mainImage: 'stephen.jpg',
    images: [
      'photo-67.jpg',
      'photo-70.jpg',
      'photo-71.jpg',
      'photo-72.jpg',
      'photo-73.jpg',
    ],
    audioFile: '/audio/stephen.mp3',
    shortDescription: "Stephen's photos",
    transcript: stephenTranscript,
  },
  {
    title: 'Tim',
    slug: 'tim',
    mainImage: 'tim.jpg',
    images: [
      'photo-24.jpg',
      'photo-58.jpg',
      'photo-60.jpg',
      'photo-61.jpg',
      'photo-79.jpg',
    ],
    audioFile: '/audio/tim.mp3',
    shortDescription: "Tim's photos",
    transcript: timTranscript,
  },
  {
    title: 'Veritee and Barry',
    slug: 'veritee-and-barry',
    mainImage: 'veritee-and-barry.jpg',
    images: [
      'photo-53.jpg',
      'photo-76.jpg',
      'photo-78.jpg',
      'photo-80.jpg',
      'photo-99.jpg',
    ],
    audioFile: '/audio/veritee-barry.mp3',
    shortDescription: "Veritee and Barry's photos",
    transcript: veriteeBarryTranscript,
  },
];

module.exports = stories;
