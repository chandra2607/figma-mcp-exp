export type BlogCategoryTone =
  | 'purple'
  | 'indigo'
  | 'pink'
  | 'blue'
  | 'rose'
  | 'green'
  | 'blueGray'
  | 'orange';

export interface BlogCategory {
  label: string;
  tone: BlogCategoryTone;
}

export interface BlogPost {
  slug: string;
  author: string;
  date: string;
  title: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  categories: BlogCategory[];
}

export interface BlogNotification {
  id: string;
  avatarSrc: string;
  avatarAlt: string;
  opacity: 'full' | 'medium' | 'soft';
  lines: Array<{
    text: string;
    accent?: boolean;
  }>;
  supportingText?: string;
}

export const recentBlogPosts: ReadonlyArray<BlogPost> = [
  {
    slug: 'ux-review-presentations',
    author: 'Olivia Rhye',
    date: '20 Jan 2022',
    title: 'UX review presentations',
    excerpt:
      'How do you create compelling presentations that wow your colleagues and impress your managers?',
    imageSrc: '/images/blog/recent/recent-ux-review.jpg',
    imageAlt: 'A minimalist office scene with white chairs and a red office chair in the background.',
    categories: [
      { label: 'Design', tone: 'purple' },
      { label: 'Research', tone: 'indigo' },
      { label: 'Presentation', tone: 'pink' },
    ],
  },
  {
    slug: 'migrating-to-linear-101',
    author: 'Phoenix Baker',
    date: '19 Jan 2022',
    title: 'Migrating to Linear 101',
    excerpt:
      'Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get started.',
    imageSrc: '/images/blog/recent/recent-linear.jpg',
    imageAlt: 'A product team collaborating around a desk with laptops.',
    categories: [
      { label: 'Design', tone: 'blue' },
      { label: 'Research', tone: 'pink' },
    ],
  },
  {
    slug: 'building-your-api-stack',
    author: 'Lana Steiner',
    date: '18 Jan 2022',
    title: 'Building your API Stack',
    excerpt:
      'The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.',
    imageSrc: '/images/blog/recent/recent-api-stack.jpg',
    imageAlt: 'A desktop workspace with a monitor, keyboard, and desk accessories.',
    categories: [
      { label: 'Design', tone: 'green' },
      { label: 'Research', tone: 'pink' },
    ],
  },
];

export const allBlogPosts: ReadonlyArray<BlogPost> = [
  {
    slug: 'bill-walsh-leadership-lessons',
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    title: 'Bill Walsh leadership lessons',
    excerpt:
      'Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?',
    imageSrc: '/images/blog/all/bill-walsh-leadership.jpg',
    imageAlt: 'Snow-covered mountain peaks with a soft pastel sky.',
    categories: [
      { label: 'Leadership', tone: 'purple' },
      { label: 'Management', tone: 'blueGray' },
    ],
  },
  {
    slug: 'pm-mental-models',
    author: 'Demi Wilkinson',
    date: '16 Jan 2022',
    title: 'PM mental models',
    excerpt:
      'Mental models are simple expressions of complex processes or relationships.',
    imageSrc: '/images/blog/all/pm-mental-models.jpg',
    imageAlt: 'A collaborative workshop with sticky notes on a glass wall.',
    categories: [
      { label: 'Product', tone: 'blue' },
      { label: 'Research', tone: 'indigo' },
      { label: 'Frameworks', tone: 'orange' },
    ],
  },
  {
    slug: 'what-is-wireframing',
    author: 'Candice Wu',
    date: '15 Jan 2022',
    title: 'What is Wireframing?',
    excerpt:
      'Introduction to Wireframing and its Principles. Learn from the best in the industry.',
    imageSrc: '/images/blog/all/what-is-wireframing.jpg',
    imageAlt: 'A desk setup with headphones, a monitor, and stationery.',
    categories: [
      { label: 'Design', tone: 'purple' },
      { label: 'Research', tone: 'indigo' },
    ],
  },
  {
    slug: 'how-collaboration-makes-us-better-designers',
    author: 'Natali Craig',
    date: '14 Jan 2022',
    title: 'How collaboration makes us better designers',
    excerpt:
      'Collaboration can make our teams stronger, and our individual designs better.',
    imageSrc: '/images/blog/all/collaboration-designers.jpg',
    imageAlt: 'A designer standing beside a whiteboard filled with notes.',
    categories: [
      { label: 'Design', tone: 'purple' },
      { label: 'Research', tone: 'indigo' },
    ],
  },
  {
    slug: 'our-top-10-javascript-frameworks-to-use',
    author: 'Drew Cano',
    date: '13 Jan 2022',
    title: 'Our top 10 Javascript frameworks to use',
    excerpt:
      'JavaScript frameworks make development easy with extensive features and functionalities.',
    imageSrc: '/images/blog/all/top-javascript-frameworks.jpg',
    imageAlt: 'A developer working on a laptop in a warmly lit space.',
    categories: [
      { label: 'Software Development', tone: 'green' },
      { label: 'Tools', tone: 'pink' },
      { label: 'SaaS', tone: 'rose' },
    ],
  },
  {
    slug: 'podcast-creating-a-better-cx-community',
    author: 'Orlando Diggs',
    date: '12 Jan 2022',
    title: 'Podcast: Creating a better CX Community',
    excerpt:
      'Starting a community doesn’t need to be complicated, but how do you get started?',
    imageSrc: '/images/blog/all/cx-community-podcast.jpg',
    imageAlt: 'A woman sitting on a sofa wearing headphones and speaking into a microphone.',
    categories: [
      { label: 'Podcasts', tone: 'purple' },
      { label: 'Customer Success', tone: 'blueGray' },
    ],
  },
];

export const blogNotifications: ReadonlyArray<BlogNotification> = [
  {
    id: 'olivia-followed',
    avatarSrc: '/images/blog/cta/notification-avatar-olivia.jpg',
    avatarAlt: 'Avatar of Olivia Rhye',
    opacity: 'full',
    lines: [
      { text: 'Olivia Rhye', accent: true },
      { text: ' followed you!' },
    ],
    supportingText: '@oliviarhye',
  },
  {
    id: 'candice-kudos',
    avatarSrc: '/images/blog/cta/notification-avatar-candice.jpg',
    avatarAlt: 'Avatar of Candice Wu',
    opacity: 'full',
    lines: [
      { text: 'Candice Wu', accent: true },
      { text: ' and 2 other gave you kudos on ' },
      { text: 'Clubhouse 101', accent: true },
      { text: ' post' },
    ],
  },
  {
    id: 'phoenix-team',
    avatarSrc: '/images/blog/cta/notification-avatar-phoenix.jpg',
    avatarAlt: 'Avatar of Phoenix Baker',
    opacity: 'medium',
    lines: [
      { text: 'Phoenix Baker', accent: true },
      { text: ' joined your team ' },
      { text: 'Melbourne Startups Growth', accent: true },
    ],
  },
  {
    id: 'lana-launch',
    avatarSrc: '/images/blog/cta/notification-avatar-lana.jpg',
    avatarAlt: 'Avatar of Lana Steiner Baker',
    opacity: 'soft',
    lines: [
      { text: 'Lana Steiner Baker', accent: true },
      { text: ' just launched ' },
      { text: 'The 10k users challenge', accent: true },
    ],
  },
];