
export type UserProfile = {
  id: number;
  name: string;
  age: number;
  location: string;
  bio: string;
  imageUrl: string;
  interests: string[];
};

export type Message = {
    id: number;
    sender: 'Me' | string;
    text?: string;
    timestamp: string;
    type: 'text' | 'audio';
    audioUrl?: string;
}

export type Conversation = {
    id: number;
    userId: number;
    messages: Message[];
}

export const mockUsers: UserProfile[] = [
  {
    id: 1,
    name: 'Asha',
    age: 28,
    location: 'Nairobi',
    bio: 'Lover of art, travel, and good food. Looking for someone with a great sense of humor to explore the city with.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Art', 'Travel', 'Cooking', 'Music'],
  },
  {
    id: 2,
    name: 'Fatima',
    age: 32,
    location: 'Mombasa',
    bio: 'Ambitious and driven, but I know how to have fun. I enjoy beach walks, trying new restaurants, and curling up with a good book.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Reading', 'Beach', 'Dining', 'Movies'],
  },
  {
    id: 3,
    name: 'Wanjiku',
    age: 25,
    location: 'Kisumu',
    bio: 'Passionate about nature and conservation. My ideal weekend involves hiking or camping. Seeking an adventurous partner.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Hiking', 'Nature', 'Photography', 'Animals'],
  },
  {
    id: 4,
    name: 'Zola',
    age: 30,
    location: 'Nakuru',
    bio: 'Entrepreneur with a love for technology and innovation. I work hard and play hard. Let\'s build an empire together.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Tech', 'Business', 'Fitness', 'Podcasts'],
  },
  {
    id: 5,
    name: 'Chidinma',
    age: 27,
    location: 'Nairobi',
    bio: 'Fashion enthusiast and blogger. My life is colorful and creative. Looking for a stylish and confident man.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Fashion', 'Blogging', 'Art', 'Socializing'],
  },
  {
    id: 6,
    name: 'Lerato',
    age: 35,
    location: 'Eldoret',
    bio: 'Family-oriented and caring. I value honesty and loyalty above all. I enjoy cooking for my loved ones.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Family', 'Cooking', 'Gardening', 'Music'],
  },
   {
    id: 7,
    name: 'Imani',
    age: 29,
    location: 'Nairobi',
    bio: 'Fitness is my passion. Yoga instructor and wellness coach. Looking for a partner who values a healthy lifestyle.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Fitness', 'Yoga', 'Health', 'Meditation'],
  },
  {
    id: 8,
    name: 'Nia',
    age: 26,
    location: 'Mombasa',
    bio: 'Life of the party! I love dancing, music festivals, and meeting new people. Spontaneity is key.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Dancing', 'Music', 'Festivals', 'Friends'],
  },
];


export const mockUserGrowth = [
  { month: "Jan", users: Math.floor(Math.random() * 500) + 100 },
  { month: "Feb", users: Math.floor(Math.random() * 500) + 200 },
  { month: "Mar", users: Math.floor(Math.random() * 500) + 300 },
  { month: "Apr", users: Math.floor(Math.random() * 500) + 400 },
  { month: "May", users: Math.floor(Math.random() * 500) + 500 },
  { month: "Jun", users: Math.floor(Math.random() * 500) + 600 },
];

export const mockReportedUsers = [
  { id: 4, name: 'Zola', reason: 'Suspicious Profile Link', date: '2024-07-20' },
  { id: 2, name: 'Fatima', reason: 'Inappropriate Photos', date: '2024-07-19' },
];

export const mockConversations: Conversation[] = [
    {
        id: 1,
        userId: 1,
        messages: [
            { id: 1, sender: 'Asha', text: "Hey! I saw your profile, you seem really interesting. Love your taste in music!", timestamp: "10:30 AM", type: 'text' },
            { id: 2, sender: 'Me', text: "Hey Asha! Thanks, likewise! What kind of music are you into?", timestamp: "10:32 AM", type: 'text' },
            { id: 3, sender: 'Asha', text: "I'm a big fan of Afrobeat and classic Rhumba. You?", timestamp: "10:35 AM", type: 'text' },
        ]
    },
    {
        id: 2,
        userId: 3,
        messages: [
            { id: 1, sender: 'Wanjiku', text: "That picture from your hike looks amazing! Where was it taken?", timestamp: "Yesterday", type: 'text' },
            { id: 2, sender: 'Me', text: "Thanks! That was at the Aberdare Ranges. You should definitely check it out sometime.", timestamp: "Yesterday", type: 'text' },
        ]
    },
    {
        id: 3,
        userId: 5,
        messages: [
            { id: 1, sender: 'Chidinma', text: "Your style is impeccable!", timestamp: "3 days ago", type: 'text' },
        ]
    }
];
