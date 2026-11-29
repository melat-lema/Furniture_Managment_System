/**
 * THE COMPANY'S OWN INFORMATION
 * ------------------------------
 * Everything on the About and Year-end sections comes from this file.
 * Nothing here is made up: where the information is missing, the website shows a clearly marked
 * placeholder, so nothing false can be published by accident.
 *
 * To fill it in:
 *   1. Put the photos in  website/public/about/  (for example  workshop.jpg, team.jpg, year-end-1.jpg).
 *   2. Replace each  null  or  []  below with the real text or photo.
 *   3. Save. The placeholder disappears by itself.
 *
 * A photo is written like this:   { src: '/about/workshop.jpg', alt: 'The workshop floor', caption: 'Optional line under the photo' }
 */

export interface Photo {
  /** the file, starting with /about/ (the file lives in public/about) */
  src: string;
  /** a short description for people who cannot see the picture */
  alt: string;
  caption?: string;
}

export interface Person {
  name: string;
  role: string;
  bio?: string;
  photo?: Photo;
}

export interface Principle {
  title: string;
  text: string;
}

export const company = {
  // --------------------------------------------------------------------------------- the story
  story: {
    /** One string per paragraph: how the company started, who started it, how it grew. */
    paragraphs: [] as string[],
    /** A photo for the story: the founders, the first workshop, an old picture... */
    photo: null as Photo | null,
  },

  // ------------------------------------------------------------------ owners and leadership
  /** One entry per person. Use real names and roles only. */
  leaders: [] as Person[],

  // --------------------------------------------------------------------- vision and values
  /** One or two sentences: where the company wants to go. */
  vision: null as string | null,
  /** The values the company lives by, each with a short explanation. */
  values: [] as Principle[],

  // --------------------------------------------------------------------------- how we work
  // These three statements are true for the business as it is set up (one workshop, one store, several showrooms).
  // Edit the wording if you like.
  approach: [
    { title: 'Made in our own workshop', text: 'Our furniture is made in our own workshop, by the people who work for us.' },
    { title: 'Kept in our store', text: 'Finished pieces are kept in our store until they are ready for a showroom.' },
    { title: 'Seen in our showrooms', text: 'You can see and try our pieces in person at a showroom before you decide.' },
  ] as Principle[],

  // ------------------------------------------------------------------------------- photos
  /** Photos of the workshop, the store, the showrooms, the team at work. Up to 6 are shown. */
  workplace: [] as Photo[],

  // --------------------------------------------------------------------- year-end program
  yearEnd: {
    /** What the company told us about this event. Add details (not invented ones) if you wish. */
    description: [
      'Every year, as the year comes to an end, we hold a year-end program for everyone who works with us.',
      'It is our way of saying thank you to the people in our workshop, our store and our showrooms, whose work stands behind every piece we make.',
    ],
    /** For example 'December 2025'. Leave null until you have it. */
    when: null as string | null,
    /** For example the name of the venue. Leave null until you have it. */
    where: null as string | null,
    /** Photos of the program. 3 to 6 work best. */
    photos: [] as Photo[],
  },

  // ---------------------------------------------- the four photos of the scrolling "journey"
  journey: {
    workshop: null as Photo | null,
    store: null as Photo | null,
    showroom: null as Photo | null,
    home: null as Photo | null,
  },
};
