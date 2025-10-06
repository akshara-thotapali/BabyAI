import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { User, Baby, ForumPost, Pediatrician } from '@/lib/types';

const getImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  return {
    url: img?.imageUrl ?? `https://picsum.photos/seed/${id}/200/200`,
    hint: img?.imageHint ?? 'placeholder',
  };
};

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Sarah Miller',
    email: 'sarah.miller@example.com',
    avatarUrl: getImage('user-mom').url,
    imageHint: getImage('user-mom').hint,
  },
  {
    id: 'user-2',
    name: 'Tom Miller',
    email: 'tom.miller@example.com',
    avatarUrl: getImage('user-dad').url,
    imageHint: getImage('user-dad').hint,
  },
  {
    id: 'user-3',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    avatarUrl: getImage('community-user-1').url,
    imageHint: getImage('community-user-1').hint,
  },
    {
    id: 'user-4',
    name: 'Alex Smith',
    email: 'alex.smith@example.com',
    avatarUrl: getImage('community-user-2').url,
    imageHint: getImage('community-user-2').hint,
  },
];

export const babies: Baby[] = [
  {
    id: 'baby-1',
    name: 'Leo Miller',
    dateOfBirth: '2024-05-15',
    gender: 'Male',
    avatarUrl: getImage('baby-leo').url,
    imageHint: getImage('baby-leo').hint,
    parents: [users[0], users[1]],
    feedingLogs: [
      { id: 'f1', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), type: 'Bottle', amount: 120, notes: 'Drank it all quickly.' },
      { id: 'f2', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), type: 'Breastfeeding', duration: 20 },
    ],
    sleepLogs: [
      { id: 's1', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), duration: 90, notes: 'Woke up happy.' },
    ],
    diaperLogs: [
      { id: 'd1', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), type: 'Wet' },
    ],
  },
  {
    id: 'baby-2',
    name: 'Mia Miller',
    dateOfBirth: '2022-11-20',
    gender: 'Female',
    avatarUrl: getImage('baby-mia').url,
    imageHint: getImage('baby-mia').hint,
    parents: [users[0], users[1]],
    feedingLogs: [],
    sleepLogs: [],
    diaperLogs: [],
  },
];

export const forumPosts: ForumPost[] = [
    {
        id: 'post-1',
        title: 'Sleep training tips for a 6-month-old?',
        content: "Hey everyone, my little one is 6 months old and we're struggling with sleep. He wakes up every 2-3 hours. Any advice on gentle sleep training methods? We're feeling so exhausted!",
        author: users[2],
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'Sleep',
        likes: 15,
        comments: [
            { id: 'c1-1', author: users[3], content: "We had the same issue! The Ferber method worked for us, but it was tough for the first few nights. Stay consistent!", timestamp: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString() },
            { id: 'c1-2', author: users[0], content: "Have you tried a consistent bedtime routine? A warm bath, a book, and a song really helps signal to our baby that it's time to sleep.", timestamp: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString() },
        ]
    },
    {
        id: 'post-2',
        title: 'Best solid foods to start with?',
        content: "Hi! My baby is almost 5 months old and our pediatrician said we can start introducing solids soon. What were your baby's first foods? Looking for some ideas besides rice cereal. Thanks!",
        author: users[3],
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'Feeding',
        likes: 22,
        comments: [
             { id: 'c2-1', author: users[2], content: "We started with avocado and sweet potato puree. They were a big hit!", timestamp: new Date(Date.now() - 47 * 60 * 60 * 1000).toISOString() },
        ]
    }
];

export const pediatricians: Pediatrician[] = [
  {
    id: 'ped-1',
    name: 'Dr. Emily Carter',
    specialty: 'General Pediatrics',
    avatarUrl: getImage('pediatrician-1').url,
    imageHint: getImage('pediatrician-1').hint,
    bio: 'With over 15 years of experience, Dr. Carter is passionate about providing comprehensive and compassionate care to children from birth through adolescence.'
  },
  {
    id: 'ped-2',
    name: 'Dr. Ben Jacobs',
    specialty: 'Developmental-Behavioral Pediatrics',
    avatarUrl: getImage('pediatrician-2').url,
    imageHint: getImage('pediatrician-2').hint,
    bio: 'Dr. Jacobs specializes in developmental and behavioral issues, helping families navigate the challenges of childhood development with expertise and care.'
  },
  {
    id: 'ped-3',
    name: 'Dr. Sarah Chen',
    specialty: 'Pediatric Allergy and Immunology',
    avatarUrl: getImage('pediatrician-3').url,
    imageHint: getImage('pediatrician-3').hint,
    bio: 'Dr. Chen is a leading expert in pediatric allergies and immunology, dedicated to helping children live healthy and full lives despite their conditions.'
  }
]
