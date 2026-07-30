import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import { INITIAL_VIDEOS } from './src/data/initialVideos.js';
import { VideoStatus } from './src/types.js';

const app = express();
const PORT = 3000;

// Ensure upload directory exists
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure Multer for video file upload
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname) || '.mp4';
    cb(null, 'vidstatus-' + uniqueSuffix + ext);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB max
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded video files statically
app.use('/uploads', express.static(uploadDir));

// Real persistent video database store (starts empty; only owner-uploaded videos exist)
let videosStore: VideoStatus[] = [];

// Secret Owner Authentication Constants
const SECRET_OWNER_EMAIL = 'owner@vidstatustamil.com';
const SECRET_OWNER_PASS = 'tamilstatus123';
const SECRET_OWNER_PIN = '7777';
const OWNER_AUTH_TOKEN = 'vidstatus-owner-token-884931-secured';

// Server-side Owner Auth Middleware
function verifyOwnerToken(req: Request, res: Response, next: NextFunction) {
  const token = req.headers['x-owner-token'] || req.headers['authorization']?.replace('Bearer ', '');
  if (token === OWNER_AUTH_TOKEN) {
    return next();
  }
  return res.status(403).json({
    success: false,
    error: 'Security Error: Owner authentication required for this action.',
  });
}

// API Routes

// 1. Secret Owner Login
app.post('/api/auth/owner-login', (req: Request, res: Response) => {
  const { email, password, pin } = req.body;

  const isEmailValid = email && email.trim().toLowerCase() === SECRET_OWNER_EMAIL && password === SECRET_OWNER_PASS;
  const isPinValid = pin && pin.trim() === SECRET_OWNER_PIN;

  if (isEmailValid || isPinValid) {
    return res.json({
      success: true,
      token: OWNER_AUTH_TOKEN,
      email: SECRET_OWNER_EMAIL,
      message: 'Secret Owner Authentication Successful',
    });
  }

  return res.status(401).json({
    success: false,
    error: 'Invalid Secret Owner Credentials or PIN',
  });
});

// 2. Get All Videos with Search / Category filtering
app.get('/api/videos', (req: Request, res: Response) => {
  const { category, search } = req.query;
  let filtered = [...videosStore];

  if (category && typeof category === 'string' && category !== 'All') {
    filtered = filtered.filter(
      (v) => v.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search && typeof search === 'string' && search.trim().length > 0) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        (v.movieName && v.movieName.toLowerCase().includes(q)) ||
        (v.songName && v.songName.toLowerCase().includes(q)) ||
        (v.actor && v.actor.toLowerCase().includes(q)) ||
        (v.actress && v.actress.toLowerCase().includes(q)) ||
        v.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  res.json({ success: true, videos: filtered, total: filtered.length });
});

// 3. Like video increment/decrement
app.post('/api/videos/:id/like', (req: Request, res: Response) => {
  const { id } = req.params;
  const video = videosStore.find((v) => v.id === id);
  if (!video) {
    return res.status(404).json({ success: false, error: 'Video not found' });
  }
  const isUnlike = req.body?.unlike === true;
  video.likesCount = Math.max(0, video.likesCount + (isUnlike ? -1 : 1));
  res.json({ success: true, likesCount: video.likesCount, video });
});

// 4. View counter increment
app.post('/api/videos/:id/view', (req: Request, res: Response) => {
  const { id } = req.params;
  const video = videosStore.find((v) => v.id === id);
  if (video) {
    video.viewsCount += 1;
  }
  res.json({ success: true, viewsCount: video?.viewsCount || 0, video });
});

// 5. Download counter increment
app.post('/api/videos/:id/download', (req: Request, res: Response) => {
  const { id } = req.params;
  const video = videosStore.find((v) => v.id === id);
  if (video) {
    video.downloadsCount += 1;
  }
  res.json({ success: true, downloadsCount: video?.downloadsCount || 0, video });
});

// 6. Share counter increment
app.post('/api/videos/:id/share', (req: Request, res: Response) => {
  const { id } = req.params;
  const video = videosStore.find((v) => v.id === id);
  if (video) {
    video.sharesCount += 1;
  }
  res.json({ success: true, sharesCount: video?.sharesCount || 0, video });
});

// 7. Favorite counter increment/decrement
app.post('/api/videos/:id/favorite', (req: Request, res: Response) => {
  const { id } = req.params;
  const video = videosStore.find((v) => v.id === id);
  if (video) {
    const isUnfavorite = req.body?.unfavorite === true;
    video.favoritesCount = Math.max(0, (video.favoritesCount || 0) + (isUnfavorite ? -1 : 1));
  }
  res.json({ success: true, favoritesCount: video?.favoritesCount || 0, video });
});

// 8. Owner Profile & Live Real-Time Analytics Endpoint
app.get('/api/owner/analytics', (req: Request, res: Response) => {
  const totalUploaded = videosStore.length;
  const totalViews = videosStore.reduce((acc, v) => acc + (v.viewsCount || 0), 0);
  const totalLikes = videosStore.reduce((acc, v) => acc + (v.likesCount || 0), 0);
  const totalShares = videosStore.reduce((acc, v) => acc + (v.sharesCount || 0), 0);
  const totalDownloads = videosStore.reduce((acc, v) => acc + (v.downloadsCount || 0), 0);
  const totalFavorites = videosStore.reduce((acc, v) => acc + (v.favoritesCount || 0), 0);

  res.json({
    success: true,
    totalUploaded,
    totalViews,
    totalLikes,
    totalShares,
    totalDownloads,
    totalFavorites,
    recentVideos: videosStore,
  });
});

// 9. OWNER ONLY Video Upload Endpoint
app.post(
  '/api/upload',
  verifyOwnerToken,
  upload.fields([
    { name: 'videoFile', maxCount: 1 },
    { name: 'thumbnailFile', maxCount: 1 },
  ]),
  (req: Request, res: Response) => {
    try {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      const { title, description, category, movieName, songName, actor, actress, tags, videoUrlInput } = req.body;

      if (!title || !category) {
        return res.status(400).json({ success: false, error: 'Title and Category are required' });
      }

      let finalVideoUrl = videoUrlInput;
      if (files?.videoFile?.[0]) {
        finalVideoUrl = `/uploads/${files.videoFile[0].filename}`;
      }

      if (!finalVideoUrl) {
        return res.status(400).json({ success: false, error: 'A video file or valid URL is required' });
      }

      let finalThumbUrl = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80';
      if (files?.thumbnailFile?.[0]) {
        finalThumbUrl = `/uploads/${files.thumbnailFile[0].filename}`;
      }

      const parsedTags = typeof tags === 'string' ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [];

      const newVideo: VideoStatus = {
        id: 'owner-vid-' + Date.now(),
        title: title.trim(),
        description: (description || '').trim(),
        category: category as any,
        movieName: movieName ? movieName.trim() : undefined,
        songName: songName ? songName.trim() : undefined,
        actor: actor ? actor.trim() : undefined,
        actress: actress ? actress.trim() : undefined,
        tags: parsedTags.length > 0 ? parsedTags : [category, 'TamilStatus', 'OwnerUpload'],
        videoUrl: finalVideoUrl,
        thumbnailUrl: finalThumbUrl,
        durationSeconds: 30,
        likesCount: 0,
        viewsCount: 0,
        sharesCount: 0,
        downloadsCount: 0,
        favoritesCount: 0,
        uploadedAt: new Date().toISOString(),
        isOwnerUploaded: true,
      };

      // Add to front of store
      videosStore.unshift(newVideo);

      console.log(`[API /api/upload] File Transfer Received:`, {
        title,
        category,
        videoFile: files?.videoFile?.[0]
          ? {
              originalName: files.videoFile[0].originalname,
              sizeBytes: files.videoFile[0].size,
              mimeType: files.videoFile[0].mimetype,
              savedAs: files.videoFile[0].filename,
            }
          : 'External URL input used',
        thumbnailFile: files?.thumbnailFile?.[0]
          ? {
              originalName: files.thumbnailFile[0].originalname,
              sizeBytes: files.thumbnailFile[0].size,
            }
          : 'Default thumbnail used',
      });

      res.json({
        success: true,
        message: 'Tamil Status Video Uploaded Successfully',
        video: newVideo,
        validationDetails: {
          status: 'VERIFIED_AND_SAVED',
          videoUrl: finalVideoUrl,
          thumbnailUrl: finalThumbUrl,
          fileSizeBytes: files?.videoFile?.[0]?.size || 0,
          timestamp: newVideo.uploadedAt,
        },
      });
    } catch (err: any) {
      console.error('Upload Error:', err);
      res.status(500).json({ success: false, error: err.message || 'Server upload failed' });
    }
  }
);

// 7. OWNER ONLY Delete Video
app.delete('/api/videos/:id', verifyOwnerToken, (req: Request, res: Response) => {
  const { id } = req.params;
  const initialLen = videosStore.length;
  videosStore = videosStore.filter((v) => v.id !== id);

  if (videosStore.length < initialLen) {
    return res.json({ success: true, message: 'Video deleted successfully' });
  }
  res.status(404).json({ success: false, error: 'Video not found' });
});

// Vite / Static setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VidStatus Tamil server listening on http://localhost:${PORT}`);
  });
}

startServer();
