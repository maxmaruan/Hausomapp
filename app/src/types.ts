export type Screen =
  | 'splash'
  | 'intro'
  | 'problem'
  | 'solution'
  | 'login'
  | 'setupName'
  | 'setupPhoto'
  | 'role'
  | 'verify'
  | 'meet'
  | 'detail'
  | 'request'
  | 'favorites'
  | 'chatList'
  | 'chatDetail'
  | 'profile'
  | 'myProfile'
  | 'myRequest'
  | 'scanning' | 'welcome' | 'idDocument' | 'editProfile' | 'requestSent' | 'incoming' | 'matched' | 'viewing' | 'sharePhone'
  | 'documents' | 'report' | 'subscription' | 'verification' | 'checking' | 'verified' | 'requestHome';

export type NavTab = 'meet' | 'favorite' | 'chat' | 'profile';

export type MatchKind = 'landlord' | 'tenant' | 'roommate';

export type LookingFor = 'room' | 'apartment' | 'entire-home';
export type RequestDuration = 'short' | 'medium' | 'long' | 'any';

export interface ProfileData {
  bio: string;
  lifestyleTags: string[];
  videoIntro: boolean;
  employed: boolean;
  socialHandle: string;
  socialVerified: boolean;
}

export interface RequestData {
  lookingFor: LookingFor;
  location: string;
  budgetMin: number;
  budgetMax: number;
  moveInDate: string;
  duration: RequestDuration;
  lifestyleTags: string[];
  mustHaves: string[];
  submitted: boolean;
  // Filled when the request comes with a place
  photos: number;
  placePrice: string;
  placeType: string;
  features: string[];
  visible: boolean;
}

export interface Match {
  id: string;
  kind: MatchKind;
  name: string;
  age: number;
  image: string;
  avatar: string;
  location: string;
  dates: string;
  price: string;
  tags: string[];
  cardTags?: string[];
  matchScore: number;
  languages?: string;
  quote?: string;
  about?: string;
  social?: boolean;
  // Apartment details (landlord listings)
  rooms?: number;
  size?: string;
  floor?: string;
  furnished?: boolean;
  deposit?: string;
  features?: string[];
  // Person details (tenant / roommate)
  occupation?: string;
  highlights?: string[];
}

export interface ChatMessage {
  id: string;
  from: 'me' | 'them';
  text: string;
  time: string;
}

export interface ChatThread {
  id: string;
  matchId: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  messages: ChatMessage[];
}
