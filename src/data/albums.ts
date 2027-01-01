export interface Album {
  title: string;
  artist: string;
  cover: string;
  youtubeUrl: string;
}

export const albums: Album[] = [
  {
    title: 'Cupra',
    artist: 'Frenesi',
    cover: '/images/music/frenesi-cupra.jpg',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Frenesi+Cupra+full+album',
  },
  {
    title: 'Bara no Seidou',
    artist: 'Malice Mizer',
    cover: '/images/music/malice-mizer-bara-no-seidou.jpg',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Malice+Mizer+Bara+no+Seidou+full+album',
  },
];
