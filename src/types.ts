export interface VideoStatus {
  id: string;
  title: string;
  description: string;
  category: 'Love' | 'Sad' | 'Devotional' | 'Motivation' | 'Friendship' | 'Birthday' | 'Trending' | 'Cinema';
  movieName?: string;
  songName?: string;
  actor?: string;
  actress?: string;
  tags: string[];
  videoUrl: string;
  thumbnailUrl: string;
  durationSeconds: number;
  likesCount: number;
  viewsCount: number;
  sharesCount: number;
  downloadsCount: number;
  favoritesCount?: number;
  uploadedAt: string;
  isOwnerUploaded?: boolean;
}

export type CategoryType = 'Love' | 'Sad' | 'Devotional' | 'Motivation' | 'Friendship' | 'Birthday' | 'Trending' | 'Cinema';

export interface CategoryInfo {
  name: CategoryType;
  titleTa: string;
  description: string;
  coverImage: string;
  count: number;
  colorGradient: string;
}

export interface OwnerAuth {
  isAuthenticated: boolean;
  token?: string;
  email?: string;
}

export interface DownloadedVideo {
  id: string;
  video: VideoStatus;
  downloadedAt: string;
  fileSizeMb: number;
  localPath: string;
}

export interface OwnerAnalytics {
  totalUploaded: number;
  totalViews: number;
  totalLikes: number;
  totalShares: number;
  totalDownloads: number;
  totalFavorites: number;
  recentVideos: VideoStatus[];
}

export type TabType = 'home' | 'favorites' | 'profile' | 'settings';
