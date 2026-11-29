// Daftar Channel IPTV ala Bit TV dengan Logo Asli
export const channels = [
  // ── MOTORSPORT & SPORTS ──
  { 
    id: 'f1', 
    name: 'Formula 1 Live', 
    category: 'Motorsport', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/33/F1.svg', 
    type: 'proxy', 
    url: 'https://cb.cdnid.win/matikan/master.xml', 
    referer: 'https://esp32.nontonx.com/' 
  },
  { 
    id: 'motogp', 
    name: 'MotoGP Live', 
    category: 'Motorsport', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/33/MotoGP_logo.svg', 
    type: 'proxy', 
    url: 'https://cb.cdnid.win/motogp/master.xml', 
    referer: 'https://esp32.nontonx.com/' 
  },
  { 
    id: 'bein-1', 
    name: 'beIN Sports 1 HD', 
    category: 'Sports', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/BeIN_Sports_1_Logo_%282020%29.svg', 
    type: 'direct', 
    url: 'https://jiotvplplay.live/bein1/index.m3u8' 
  },
  { 
    id: 'espn', 
    name: 'ESPN HD', 
    category: 'Sports', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/ESPN_wordmark.svg', 
    type: 'direct', 
    url: 'https://sports-live.pages.dev/espn/index.m3u8' 
  },

  // ── TV LOKAL INDONESIA (Logo Asli) ──
  { 
    id: 'trans7', 
    name: 'TRANS7', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Logo_Trans7_2013.png', 
    type: 'direct', 
    url: 'https://live.transtv.co.id/trans7/trans7.m3u8' 
  },
  { 
    id: 'transtv', 
    name: 'TRANS TV', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Logo_Trans_TV_2013.png', 
    type: 'direct', 
    url: 'https://live.transtv.co.id/transtv/transtv.m3u8' 
  },
  { 
    id: 'rcti', 
    name: 'RCTI', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/25/RCTI_logo_2015.png', 
    type: 'direct', 
    url: 'https://stream.rcti.plus/live/rcti.m3u8' 
  },
  { 
    id: 'sctv', 
    name: 'SCTV', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/07/SCTV_Logo_2015.png', 
    type: 'direct', 
    url: 'https://sctv-live.vidio.com/sctv/index.m3u8' 
  },
  { 
    id: 'indosiar', 
    name: 'Indosiar', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Indosiar_logo_2014.png', 
    type: 'direct', 
    url: 'https://indosiar-live.vidio.com/indosiar/index.m3u8' 
  },
  { 
    id: 'antv', 
    name: 'ANTV', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/ANTV_logo_2014.png', 
    type: 'direct', 
    url: 'https://antv-live.vidio.com/antv/index.m3u8' 
  },
  { 
    id: 'gtv', 
    name: 'GTV', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/67/GTV_Indonesia_2017.png', 
    type: 'direct', 
    url: 'https://gtv-live.vidio.com/gtv/index.m3u8' 
  },
  { 
    id: 'metrotv', 
    name: 'Metro TV', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Metro_TV_2010.png', 
    type: 'direct', 
    url: 'https://video.metrotvnews.com/live/smil:metrotvnews.smil/playlist.m3u8' 
  },
  { 
    id: 'tvri', 
    name: 'TVRI Nasional', 
    category: 'Local TV', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/TVRI_2019.svg', 
    type: 'direct', 
    url: 'https://s3.tarvel.io/tvri/index.m3u8' 
  }
]
