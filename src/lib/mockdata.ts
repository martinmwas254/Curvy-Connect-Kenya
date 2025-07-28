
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
    senderId: number;
    text: string;
    timestamp: string;
    audioBlob?: Blob;
    file?: {
        name: string;
        type: string;
        url: string;
        isLocation?: boolean;
    };
    location?: {
        lat: number;
        long: number;
    }
};

export type Conversation = {
    id: number;
    userId: number; // The ID of the other user in the conversation
    messages: Message[];
};

export const allInterests: string[] = [
    'Art', 'Travel', 'Cooking', 'Music', 'Reading', 'Beach', 'Dining', 'Movies',
    'Hiking', 'Nature', 'Photography', 'Animals', 'Tech', 'Business', 'Fitness',
    'Podcasts', 'Fashion', 'Blogging', 'Socializing', 'Family', 'Gardening',
    'Yoga', 'Health', 'Meditation', 'Dancing', 'Festivals', 'Friends', 'Coding', 'Coffee'
];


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
  {
    id: 9,
    name: 'Alekie',
    age: 29,
    location: 'Nairobi',
    bio: 'A software developer who loves building beautiful things. In my free time I enjoy hiking and exploring new coffee shops.',
    imageUrl: 'https://placehold.co/400x400',
    interests: ['Coding', 'Hiking', 'Coffee', 'Photography'],
  },
];

// Logged in user is Alekie (id: 9)
export const mockConversations: Conversation[] = [
    {
        id: 1,
        userId: 1, // Asha
        messages: [
            { id: 1, senderId: 1, text: "Hey! I saw we both love art. Your profile is really cool.", timestamp: "10:00 AM" },
            { id: 2, senderId: 9, text: "Hey Asha! Thanks, you too. That's awesome, we should definitely talk more about it.", timestamp: "10:02 AM" },
        ]
    },
    {
        id: 2,
        userId: 3, // Wanjiku
        messages: [
            { id: 1, senderId: 3, text: "Hi Alekie! Your photos are amazing. Do you do photography professionally?", timestamp: "Yesterday" },
            { id: 2, senderId: 9, text: "Hi Wanjiku! Thank you! Just a hobby for now, but I'm passionate about it.", timestamp: "Yesterday" },
            { id: 3, senderId: 3, text: "That's really impressive. We should go on a photo walk sometime.", timestamp: "Yesterday" },
             { id: 4, senderId: 9, text: "I would love that! Let's plan something.", timestamp: "Yesterday" },
        ]
    }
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

    