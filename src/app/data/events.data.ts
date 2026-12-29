import { CampusEvent } from '../models/event.model';

// Dates and times are local to Tunis. Both pages use the same catalog.
export const EVENTS: readonly CampusEvent[] = [
  {
    id: 1,
    title: 'Rooftop Sessions',
    category: 'Meetup',
    date: '2027-01-15T18:30',
    place: 'ESPRIT Rooftop, Ghazala',
    price: 0,
    imageUrl: 'images/rooftop.webp',
    host: 'Campus Music Club',
    description:
      'Spend golden hour on the roof with three student bands playing everything from indie rock to Tunisian covers. Doors open half an hour before the first set. Bring a jacket and stay for the open jam.',
  },
  {
    id: 2,
    title: 'Pottery & Clay Studio',
    category: 'Workshop',
    date: '2027-01-16T10:00',
    place: 'Studio 12, La Marsa',
    price: 25,
    imageUrl: 'images/pottery.webp',
    host: 'Studio 12 Collective',
    description:
      'Get your hands in the clay and throw your first bowl on a pottery wheel. A local ceramicist will guide you through centering, shaping and trimming. Clay, tools and firing are included. Collect your piece the following week.',
  },
  {
    id: 3,
    title: '3×3 Basketball Tournament',
    category: 'Sport',
    date: '2027-01-17T14:00',
    place: 'Campus Court, Ghazala',
    price: 0,
    imageUrl: 'images/basketball.webp',
    host: 'Campus Sports Club',
    description:
      'Grab two friends or come solo and join a team at the court. We start with short group games and finish with a knockout round. Bring court shoes and water. Spectators are welcome on the sidelines.',
  },
  {
    id: 4,
    title: 'Hack the Campus',
    category: 'Competition',
    date: '2027-01-20T09:00',
    place: 'Innovation Lab, ESPRIT',
    price: 15,
    imageUrl: 'images/hack.webp',
    host: 'Developer Club',
    description:
      'Build a working solution to a problem that students face every day. Form teams of up to four, get feedback from alumni and pitch your prototype in three minutes. Bring your laptop. Lunch is included.',
  },
  {
    id: 5,
    title: 'Founders by the Sea',
    category: 'Meetup',
    date: '2027-01-22T16:00',
    place: 'Café des Délices, Sidi Bou Saïd',
    price: 10,
    imageUrl: 'images/founders.webp',
    host: 'Student Entrepreneurs',
    description:
      'Meet students building their first companies over mint tea on the terrace. Each table will work through a different challenge, from finding a cofounder to landing a first customer. The first drink is included.',
  },
  {
    id: 6,
    title: 'Designing for Real People',
    category: 'Talk',
    date: '2027-01-23T11:00',
    place: 'Auditorium A, ESPRIT',
    price: 0,
    imageUrl: 'images/design.webp',
    host: 'Design Society',
    description:
      'Follow the redesign of a local transit app from the first passenger interviews to the final prototype. The speaker will share rejected ideas and the tests that changed the team’s mind. Stay for questions.',
  },
  {
    id: 7,
    title: 'Medina Photo Walk',
    category: 'Workshop',
    date: '2027-01-24T09:30',
    place: 'Bab Bhar, Tunis',
    price: 5,
    imageUrl: 'images/photo.webp',
    host: 'Camera Club',
    description:
      'Explore the light, tiled doorways and quiet courtyards of the Medina with a street photographer. Practice composition on a phone or camera, then pick one frame for our student exhibition.',
  },
  {
    id: 8,
    title: 'Sunrise Run Club',
    category: 'Sport',
    date: '2027-01-30T07:15',
    place: 'Corniche, La Marsa',
    price: 0,
    imageUrl: 'images/run.webp',
    host: 'Campus Sports Club',
    description:
      'Start the weekend with an easy five kilometres along the waterfront. Meet beside the main beach stairs for a warm-up. There will be a walking group and a running group, both finishing at the same café.',
  },
  {
    id: 9,
    title: 'Open Mic Night',
    category: 'Meetup',
    date: '2027-02-03T19:00',
    place: 'CinéMadart, Carthage',
    price: 8,
    imageUrl: 'images/mic.webp',
    host: 'Spoken Word Society',
    description:
      'Bring a poem, a song or five minutes of stand-up to our student stage. Sign up at the door to perform in Arabic, French or English, or grab a seat and enjoy the show.',
  },
  {
    id: 10,
    title: 'Robot Sprint Challenge',
    category: 'Competition',
    date: '2027-02-06T13:00',
    place: 'FabLab, ESPRIT',
    price: 12,
    imageUrl: 'images/robot.webp',
    host: 'Robotics Club',
    description:
      'Build and tune a line-following robot with a partner. Each pair gets the same kit and two hours to prepare before the timed trials. The fastest clean lap takes home the trophy.',
  },
  {
    id: 11,
    title: 'Board Game Social',
    category: 'Meetup',
    date: '2027-02-10T17:30',
    place: 'Student Lounge, Ghazala',
    price: 0,
    imageUrl: 'images/games.webp',
    host: 'Tabletop Club',
    description:
      'Pull up a chair for quick party games or settle in for an evening of strategy. Club members will teach the rules at each table. Bring a favourite game to share if you like.',
  },
  {
    id: 12,
    title: 'A Sky Full of Signals',
    category: 'Talk',
    date: '2027-02-13T18:00',
    place: 'City of Sciences, Tunis',
    price: 0,
    imageUrl: 'images/sky.webp',
    host: 'Astronomy Society',
    description:
      'Hear how radio telescopes turn distant signals into maps of the night sky. A live demonstration will reveal the sound of a pulsar, followed by outdoor stargazing if the weather allows.',
  },
];
