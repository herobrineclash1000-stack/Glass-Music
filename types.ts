export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  year: number;
}

export type Theme = 'dark' | 'light';

export interface PlayerState {
  isPlaying: boolean;
  currentSong: Song | null;
  volume: number;
  progress: number;
}
