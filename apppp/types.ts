export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  studentId: string;
  name: string;
  nickname: string;
  avatar: string;
  major: string;
  role: UserRole;
  bio?: string;
  friends?: string[]; // list of user IDs
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  images?: string[];
  video?: string; // URL mock
  likes: number;
  comments: number;
  timestamp: string;
  type: 'image' | 'video' | 'text';
  isLiked?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
}

export interface ForumThread {
  id: string;
  title: string;
  content: string;
  authorId: string;
  category: 'Campus' | 'Study' | 'Lab' | 'Trade';
  replies: number;
  views: number;
  isTop?: boolean;
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'voice';
}

export interface ChatSession {
  id: string;
  partnerId: string;
  lastMessage: string;
  unreadCount: number;
  timestamp: string;
}