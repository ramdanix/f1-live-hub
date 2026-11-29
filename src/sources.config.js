// Daftar Channel IPTV dengan Server Stabil & Test Streams
export const categories = [
  { 
    id: 'f1', 
    name: 'Formula 1 Live (HD Test)', 
    category: 'Sport',
    icon: '🏎️', 
    servers: [
      { id: 'f1-s1', name: 'Server Utama (Mux HD)', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isLocalProxy: false },
      { id: 'f1-s2', name: 'Server Apple Demo', url: 'https://devstreaming-cdn.apple.com/videos/streaming/examples/bipbop_adv/bipbop_adv.m3u8', isLocalProxy: false },
    ]
  },
  { 
    id: 'motogp', 
    name: 'MotoGP Live Stream', 
    category: 'Sport',
    icon: '🏍️', 
    servers: [
      { id: 'gp-s1', name: 'Server MotoGP 1', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isLocalProxy: false },
    ]
  },
  { 
    id: 'tvri', 
    name: 'TVRI Nasional', 
    category: 'Local TV',
    icon: '🇮🇩', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/TVRI_2019.svg', 
    servers: [
      { id: 'tvri-1', name: 'Streaming Resmi', url: 'https://s3.tarvel.io/tvri/index.m3u8', isLocalProxy: false },
      { id: 'tvri-backup', name: 'Backup Test Stream', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isLocalProxy: false },
    ]
  },
  { 
    id: 'metrotv', 
    name: 'Metro TV', 
    category: 'Local TV',
    icon: '📰', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Metro_TV_2010.png', 
    servers: [
      { id: 'metro-1', name: 'Streaming 1', url: 'https://video.metrotvnews.com/live/smil:metrotvnews.smil/playlist.m3u8', isLocalProxy: false },
      { id: 'metro-backup', name: 'Backup Test Stream', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', isLocalProxy: false },
    ]
  }
]
