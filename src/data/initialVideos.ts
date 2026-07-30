import { VideoStatus, CategoryInfo } from '../types';

export const INITIAL_CATEGORIES: CategoryInfo[] = [
  {
    name: 'Trending',
    titleTa: 'டிரெண்டிங்',
    description: 'Hot viral status videos in Tamil Nadu today',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    count: 42,
    colorGradient: 'from-zinc-800 to-zinc-900',
  },
  {
    name: 'Love',
    titleTa: 'காதல் ஸ்டேட்டஸ்',
    description: 'Romantic Tamil couple status and song clips',
    coverImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
    count: 68,
    colorGradient: 'from-slate-800 to-zinc-900',
  },
  {
    name: 'Cinema',
    titleTa: 'சினிமா மாஸ்',
    description: 'Hero mass dialogue & high energy intro scenes',
    coverImage: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    count: 85,
    colorGradient: 'from-blue-950 to-slate-900',
  },
  {
    name: 'Sad',
    titleTa: 'கவலை & பிரிவு',
    description: 'Heartbroken BGM, feel sad Tamil whatsapp status',
    coverImage: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80',
    count: 34,
    colorGradient: 'from-gray-900 to-zinc-950',
  },
  {
    name: 'Motivation',
    titleTa: 'நம்பிக்கை & லட்சியம்',
    description: 'Powerful Tamil motivational quotes & dialogues',
    coverImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    count: 29,
    colorGradient: 'from-slate-800 to-slate-950',
  },
  {
    name: 'Devotional',
    titleTa: 'பக்தி அலைகள்',
    description: 'Murugan, Shiva & Amman morning devotional status',
    coverImage: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80',
    count: 51,
    colorGradient: 'from-zinc-800 to-stone-900',
  },
  {
    name: 'Friendship',
    titleTa: 'நட்பு ஸ்டேட்டஸ்',
    description: 'Friendship goals, college memories & comedy status',
    coverImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    count: 38,
    colorGradient: 'from-slate-900 to-zinc-900',
  },
  {
    name: 'Birthday',
    titleTa: 'பிறந்தநாள் வாழ்த்து',
    description: 'Happy Birthday wishes status for friends & family',
    coverImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
    count: 25,
    colorGradient: 'from-zinc-900 to-gray-950',
  },
];

export const INITIAL_VIDEOS: VideoStatus[] = [];
