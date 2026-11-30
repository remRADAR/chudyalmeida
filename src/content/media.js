/** Official media confirmed from Chudy Almeida’s public YouTube channel. */
import { artist } from './artist.js';

export const videos = [
  { id: 'matimba-official', title: 'Matimba', subtitle: 'Official video · Unshakable · 2026', kind: 'Official video', year: 2026, currentProject: true, provider: 'youtube', videoId: 'tzdEEsPFtIA', url: 'https://www.youtube.com/watch?v=tzdEEsPFtIA', confirmedBy: 'Chudy Almeida official YouTube channel' },
  { id: 'catch-your-vibe', title: 'Catch Your Vibe', subtitle: 'Official upload · featuring Benzin Bushman', kind: 'Official upload', year: 2022, provider: 'youtube', videoId: 'P16HarTR3bo', url: 'https://www.youtube.com/watch?v=P16HarTR3bo', confirmedBy: 'Chudy Almeida official YouTube channel' },
  { id: 'if-i-have-you', title: 'If I Have You', subtitle: 'Official video', kind: 'Official video', year: 2020, provider: 'youtube', videoId: 'TFPedU-0fs0', url: 'https://www.youtube.com/watch?v=TFPedU-0fs0', confirmedBy: 'Chudy Almeida official YouTube channel' },
  { id: 'nakurandza', title: 'Nakurandza', subtitle: 'Official upload', kind: 'Official upload', year: 2019, provider: 'youtube', videoId: 'J8xVcNZlkF4', url: 'https://www.youtube.com/watch?v=J8xVcNZlkF4', confirmedBy: 'Chudy Almeida official YouTube channel' },
];

export const channels = artist.profileLinks;
export const photography = [{ id: 'artist-portrait', title: 'Artist portrait', caption: 'Portrait pending artist approval', src: '/media/placeholder-art.svg', ratio: '4 / 5', isPlaceholder: true, rightsNote: 'No portrait is rendered until the artist or management supplies a cleared asset. The files currently in public/media belong to another artist and must not be used.' }];
export const mediaDisclosure = 'Videos are listed from Chudy Almeida’s public YouTube channel. Portraits and release artwork remain placeholders until cleared assets are supplied by the artist or management.';
export default { videos, channels, photography, mediaDisclosure };
