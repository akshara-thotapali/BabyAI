export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  imageHint: string;
};

export type Baby = {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  avatarUrl: string;
  imageHint: string;
  parents: User[];
  feedingLogs: FeedingLog[];
  sleepLogs: SleepLog[];
  diaperLogs: DiaperLog[];
};

export type Log = {
  id: string;
  timestamp: string;
  notes?: string;
};

export type FeedingLog = Log & {
  type: 'Bottle' | 'Breastfeeding';
  amount?: number; // in ml for bottle
  duration?: number; // in minutes for breastfeeding
};

export type SleepLog = Log & {
  duration: number; // in minutes
};

export type DiaperLog = Log & {
  type: 'Wet' | 'Dirty' | 'Mixed';
};

export type DailyLog = FeedingLog | SleepLog | DiaperLog;

export type ForumPost = {
  id: string;
  title: string;
  content: string;
  author: User;
  timestamp: string;
  category: string;
  likes: number;
  comments: Comment[];
};

export type Comment = {
  id: string;
  author: User;
  content: string;
  timestamp: string;
};

export type Pediatrician = {
  id: string;
  name: string;
  specialty: string;
  avatarUrl: string;
  imageHint: string;
  bio: string;
};
