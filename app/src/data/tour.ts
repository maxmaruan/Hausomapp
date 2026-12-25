import { NavTab } from '../types';

export const tour: { tab: NavTab; target: string; after?: boolean; title: string; text: string }[] = [
  { tab: 'meet', target: '.filter-tabs button:last-child', title: 'Meet: the listings', text: 'Landlords, tenants and roommates. Switch here to see each.' },
  { tab: 'meet', target: '.match-score', after: true, title: 'Your match', text: 'The number shows how close this person is to your request.' },
  { tab: 'meet', target: '.mc-fav', title: 'Save for later', text: 'Tap the heart to keep someone in Favorite.' },
  { tab: 'favorite', target: '.favorites-list .mc-fav', title: 'Favorite', text: 'Everyone you save waits for you here.' },
  { tab: 'chat', target: '.chat-thread-item > :first-child', title: 'Chat', text: 'Once you both say yes, you talk here. Your number stays private until you share it.' },
  { tab: 'profile', target: '.cab-preview', title: 'Profile', text: 'This is your cabinet: your request and your profile.' },
];
