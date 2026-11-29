// IPTV Engine mandiri (BitTV Style) — Murni open-source streams, 100% Ad-Free
export const defaultChannels = [
  // ── INDONESIAN LOCAL TV ──
  {
    id: 'tvri',
    name: 'TVRI Nasional',
    category: 'Local TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/TVRI_2019.svg',
    url: 'https://s3.tarvel.io/tvri/index.m3u8'
  },
  {
    id: 'metrotv',
    name: 'Metro TV',
    category: 'Local TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Metro_TV_2010.png',
    url: 'https://video.metrotvnews.com/live/smil:metrotvnews.smil/playlist.m3u8'
  },
  {
    id: 'kompastv',
    name: 'Kompas TV',
    category: 'Local TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Kompas_TV_2019.svg',
    url: 'https://live.kompas.tv/hls/kompastv.m3u8'
  },
  {
    id: 'transtv',
    name: 'Trans TV',
    category: 'Local TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Logo_Trans_TV_2013.png',
    url: 'https://live.transtv.co.id/transtv/transtv.m3u8'
  },
  {
    id: 'trans7',
    name: 'Trans 7',
    category: 'Local TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Logo_Trans7_2013.png',
    url: 'https://live.transtv.co.id/trans7/trans7.m3u8'
  },

  // ── SPORTS & MOTORSPORT ──
  {
    id: 'f1-live',
    name: 'F1 Live Server',
    category: 'Sports',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/33/F1.svg',
    url: 'http://localhost:3030/stream?src=f1'
  },
  {
    id: 'motogp-live',
    name: 'MotoGP Live Server',
    category: 'Sports',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/33/MotoGP_logo.svg',
    url: 'http://localhost:3030/stream?src=motogp'
  }
]
