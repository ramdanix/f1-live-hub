// Edit file ini saat race weekend untuk update URL stream
// Format: { name, url, quality }
// URL bisa M3U8 (HLS) atau MP4 langsung

export const streams = [
  {
    name: 'F1 Main Feed',
    quality: '1080p',
    url: '', // ← paste URL M3U8 di sini saat race
  },
  {
    name: 'F1 Backup Feed',
    quality: '720p',
    url: '', // ← backup URL
  },
]
