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
  paragraphs: [
    "Gorgeous Furniture started with humble beginnings. The founders made pillows by hand, sewing them themselves and selling them on the streets. With hard work, determination, and a vision for something bigger, that small beginning grew into a structured company with nearly 200 employees and a growing community of satisfied customers.",

    "Today, the journey extends beyond furniture, with the establishment of Gorgeous Restaurant as a second business. What began with a simple sewing machine has grown into a story of ambition, growth, and the belief that great things start small."
  ],
photo: {
  src: '/about/story.jpg',
  alt: 'The founders and the journey of Gorgeous Furniture',
},
},


  leaders: [
  {
    name: 'Eshete Kebede',
    role: 'Founder & Owner',
    bio: 'Eshete Kebede is the founder of Gorgeous Furniture, a business built on vision, determination, and a passion for quality craftsmanship. His entrepreneurial journey began with humble beginnings, making and selling handmade pillows on the streets. Through hard work and persistence, he transformed that small venture into a structured furniture company with nearly 200 employees. Today, Gorgeous Furniture serves customers across Ethiopia, offering quality furniture for homes, offices, and commercial spaces. His vision and ambition have also extended beyond furniture, leading to the establishment of Gorgeous Restaurant.',
    photo: {
      src: '/about/leader-1.png',
      alt: 'Eshete Kebede, Founder and Owner of Gorgeous Furniture',
    },
  },
],


vision: 'To lead Ethiopia’s furniture industry through quality, style, and customer satisfaction.',

values: [
  {
    title: 'Quality',
    text: 'We create durable furniture with excellent craftsmanship.',
  },
  {
    title: 'Customer Focus',
    text: 'Our customers’ satisfaction comes first.',
  },
  {
    title: 'Integrity',
    text: 'We build trust through honesty and reliability.',
  },
  {
    title: 'Innovation',
    text: 'We embrace new ideas and better designs.',
  },
  {
    title: 'Teamwork',
    text: 'We grow through collaboration and dedication.',
  },
] as Principle[],

approach: [
  {
    title: 'Home Furniture',
    text: 'Stylish, comfortable furniture for modern homes.',
  },
  {
    title: 'Office Furniture',
    text: 'Functional furniture for productive workspaces.',
  },
  {
    title: 'Commercial Furniture',
    text: 'Quality furniture for business environments.',
  },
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
    when: 'August 22, 2026' as string | null,
    /** For example the name of the venue. Leave null until you have it. */
    where: 'At our workshop' as string | null,
    /** Photos of the program. 3 to 6 work best. */
     photos: [
    {
      src: '/about/year-end-1.jpg',
      alt: 'Gorgeous Furniture year-end celebration',
      caption: 'Celebrating our journey together',
    },
    {
      src: '/about/year-end-2.jpg',
      alt: 'Team members at the year-end program',
    },
    {
      src: '/about/year-end-3.jpg',
      alt: 'Gorgeous Furniture team celebration',
    },
    {
      src: '/about/year-end-4.jpg',
      alt: 'Employees celebrating together',
    },
    {
      src: '/about/year-end-2.jpg',
      alt: 'Memories from the year-end program',
    },
  ],
  },

  // ---------------------------------------------- the four photos of the scrolling "journey"
 journey: {
  workshop: {
    src: '/about/journey-workshop.jpg',
    alt: 'Furniture being made in our workshop',
  },
  store: {
    src: '/about/journey-store.jpg',
    alt: 'Finished furniture stored before distribution',
  },
  showroom: {
    src: '/about/journey-showroom.jpg',
    alt: 'Furniture displayed in our showroom',
  },
  home: {
    src: '/about/journey-home.jpg',
    alt: 'Finished furniture in a home setting',
  },
},
};
