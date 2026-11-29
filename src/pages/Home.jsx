import { useState } from 'react';
import { Link } from 'react-router-dom';
import { artist } from '../content/artist.js';
import { soloReleases } from '../content/releases.js';
import { videos } from '../content/media.js';
import { ExternalIcon, PlatformIcon, PlayIcon } from '../components/Icons.jsx';
import { art } from '../lib/artwork.js';

const spotifyRelease = soloReleases.find((release) => release.id === 'unshakable') ?? soloReleases[0];
const leadVideo = videos.find((video) => video.id === 'matimba-official') ?? videos[0];
const spotifyTracks = spotifyRelease?.tracks ?? ['Matimba', 'Guilty Pleasure', 'Wine Me Slow', 'Soulmate', 'Mama'];

function MicIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="3" width="8" height="12" rx="4" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" /></svg>;
}

function SpotifyMark() {
  return <PlatformIcon kind="spotify" />;
}

function Waveform() {
  return <span className="chudy-waveform" aria-hidden="true">{Array.from({ length: 26 }, (_, index) => <i key={index} style={{ '--bar': `${28 + ((index * 19) % 62)}%` }} />)}</span>;
}

function VoiceNote() {
  // There is no cleared audio introduction for Chudy Almeida, so this is a real
  // link to the artist's official channel rather than a play button that would
  // toggle a state and play nothing. It says exactly what it does.
  return (
    <a
      className="chudy-voice"
      href={artist.links.youtube}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hear Chudy Almeida on her official YouTube channel (opens in a new tab)"
    >
      <span className="chudy-voice__mic"><MicIcon /></span>
      <span className="chudy-voice__wave"><Waveform /></span>
      <span className="chudy-voice__label">Hear Chudy on her official channel</span>
      <span className="chudy-voice__status">YouTube</span>
    </a>
  );
}

function PlatformRail() {
  const links = [
    { id: 'apple', kind: 'apple', label: 'Apple Music', url: artist.links.appleMusic },
    { id: 'spotify', kind: 'spotify', label: 'Spotify', url: artist.links.spotify },
    { id: 'youtube', kind: 'youtube', label: 'YouTube', url: artist.links.youtube },
    { id: 'play', kind: 'play', label: 'Play official video', url: leadVideo.url },
    { id: 'audiomack', kind: 'audiomack', label: 'Audiomack', url: artist.links.audiomack },
  ];
  return (
    <nav className="chudy-platforms" aria-label="Chudy Almeida music and video platforms">
      {links.map((link) => (
        <a href={link.url} key={link.id} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
          {link.kind === 'play' ? <span className="chudy-platforms__play"><PlayIcon /></span> : <PlatformIcon kind={link.kind} />}
        </a>
      ))}
    </nav>
  );
}

function SpotifyPlayer() {
  // No licensed audio preview is available, so this panel does not pretend to
  // be a transport. The artwork plate is a real link to the release on Spotify,
  // and every track row opens the official destination.
  const spotifyUrl = spotifyRelease?.links?.find((link) => link.platform === 'Spotify')?.url ?? artist.links.spotify;
  return (
    <section className="chudy-spotify" aria-labelledby="spotify-heading">
      <div className="chudy-spotify__bar">
        <a
          className="chudy-spotify__control"
          href={spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${spotifyRelease?.title ?? 'the release'} on Spotify (opens in a new tab)`}
        >
          <span className="chudy-spotify__heart" aria-hidden="true">♡</span>
          <span className="chudy-spotify__skip" aria-hidden="true">|◀</span>
          <span className="chudy-spotify__mainplay"><PlayIcon /></span>
          <span className="chudy-spotify__skip" aria-hidden="true">▶|</span>
          <span className="chudy-spotify__plus" aria-hidden="true">⊕</span>
        </a>
      </div>
      <div className="chudy-spotify__heading">
        <div><span className="chudy-spotify__eyebrow">Listen on Spotify</span><h2 id="spotify-heading">{spotifyRelease?.title ?? 'Unshakable'}</h2></div>
        <a href={artist.links.spotify} target="_blank" rel="noopener noreferrer" aria-label="Open Chudy Almeida on Spotify"><SpotifyMark /></a>
      </div>
      <ol className="chudy-tracklist">
        {spotifyTracks.map((track, index) => (
          <li key={track}>
            <a href={spotifyRelease?.links?.find((link) => link.platform === 'Spotify')?.url ?? artist.links.spotify} target="_blank" rel="noopener noreferrer">
              <span>{String(index + 1).padStart(2, '0')}</span><strong>{track}</strong><small>Spotify</small>
            </a>
          </li>
        ))}
      </ol>
      <p className="chudy-spotify__note">Tap the player or any song to listen to the full release on Spotify.</p>
    </section>
  );
}

function YouTubeCard() {
  const [loaded, setLoaded] = useState(false);
  return (
    <section className="chudy-video" aria-labelledby="chudy-video-heading">
      <div className="chudy-video__frame">
        {loaded ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${leadVideo.videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`} title={`${artist.displayName} — ${leadVideo.title}`} allow="autoplay; encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <button type="button" className="chudy-video__poster" onClick={() => setLoaded(true)} aria-label={`Play ${leadVideo.title} on YouTube`}>
            <img src={`https://i.ytimg.com/vi/${leadVideo.videoId}/hqdefault.jpg`} alt="" />
            <span className="chudy-video__ytmark">▶</span>
          </button>
        )}
      </div>
      <div className="chudy-video__caption"><span>Official YouTube</span><h2 id="chudy-video-heading">{leadVideo.title}</h2><a href={leadVideo.url} target="_blank" rel="noopener noreferrer">Open channel <ExternalIcon /></a></div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main" className="chudy-home">
      <section className="chudy-hero" aria-labelledby="chudy-hero-title">
        <div className="chudy-hero__portrait" data-pending="true"><img src={art.heroWide.src} alt={art.heroWide.alt} width="1200" height="1200" fetchPriority="high" /><div className="chudy-hero__shade" /></div>
        <h1 id="chudy-hero-title">Chudy Almeida</h1>
        <VoiceNote />
        <PlatformRail />
      </section>
      <section className="chudy-intro" aria-label="About Chudy Almeida">
        <p>Mozambican-born singer and songwriter Chudy (Piedade Almeida Tamele) crafts a vibrant, magnetic blend of Afro-fusion, Afrobeats, and Afro-R&amp;B. Singing since the age of seven, Chudy combines infectious tropical rhythms, lush melodic textures, and outspoken vulnerability into a global sound that transcends borders.</p>
      </section>
      <SpotifyPlayer />
      <YouTubeCard />
      <section className="chudy-home__next"><Link to="/catalog">Explore the full catalogue <span>↗</span></Link><Link to="/artist">Read Chudy’s artist file <span>↗</span></Link></section>
      <p className="chudy-home__source">Official artist links and source notes are maintained in the artist file.</p>
    </main>
  );
}
