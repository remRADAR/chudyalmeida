import { useState } from 'react';
import { videos, channels, photography, mediaDisclosure } from '../content/media.js';
import { useRevealOnMount } from '../components/Img.jsx';
import { ExternalIcon, PlayIcon } from '../components/Icons.jsx';
import { art } from '../lib/artwork.js';

/**
 * Official YouTube player, loaded on demand.
 *
 * The archive renders four or five of these at once. Mounting every iframe
 * eagerly costs several megabytes of third-party JavaScript and blocks the
 * page's own load, so each card shows a lightweight poster until the visitor
 * asks for the video. The poster is a real button with a real label, and the
 * official source link is always available beside it.
 */
function VideoPlayer({ video, poster = true }) {
  const [active, setActive] = useState(!poster);

  if (!active) {
    return (
      <button
        type="button"
        className="player player--facade"
        onClick={() => setActive(true)}
        aria-label={`Play ${video.title} — official Chudy Almeida video`}
      >
        <img
          src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
          alt=""
          width="480"
          height="360"
          loading="lazy"
          decoding="async"
        />
        <span className="player__play" aria-hidden="true"><PlayIcon /></span>
        <span className="player__label">{video.title}</span>
      </button>
    );
  }

  return (
    <div className="player">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`}
        title={`${video.title} — official Chudy Almeida video`}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; web-share; compute-pressure"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

export default function Media() {
  const ref = useRevealOnMount();
  const lead = videos.find((video) => video.id === 'matimba-official') ?? videos[0];

  return (
    <main ref={ref} id="main">
      <div className="wrap page-head">
        <p className="eyebrow" data-reveal>Visual world</p>
        <div className="page-head__row">
          <h1 className="page-head__title" data-reveal data-reveal-delay="1">
            Media<span className="serif-italic">.</span>
          </h1>
          <div className="page-head__stats" data-reveal data-reveal-delay="2">
            <div>
              <p className="stat__n">{videos.length}</p>
              <p className="stat__l">Confirmed videos</p>
            </div>
            <div>
              <p className="stat__n">{channels.length}</p>
              <p className="stat__l">Official channels</p>
            </div>
            <div>
              <p className="stat__n">{photography.length}</p>
              <p className="stat__l">Portrait supplied</p>
            </div>
          </div>
        </div>
        <p className="lede" style={{ marginTop: '1.5rem' }} data-reveal>
          Music videos, visuals and photography. Only releases confirmed through the artist’s own channel
          are published, with official YouTube players embedded directly on this page.
        </p>
      </div>

      <section className="section section--flush" aria-labelledby="videos-heading">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div className="section-head__title">
              <p className="eyebrow">Official video</p>
              <h2 className="h2" id="videos-heading">{lead.title}</h2>
            </div>
            <a
              className="link-arrow"
              href={lead.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${lead.title} on YouTube (opens in a new tab)`}
            >
              Open on YouTube <ExternalIcon />
            </a>
          </div>

          <div className="video-feature" data-reveal data-reveal-delay="1">
            <VideoPlayer video={lead} poster={false} />
            <div>
              <p className="eyebrow eyebrow--plain">{lead.subtitle}</p>
              <p className="body" style={{ marginTop: '1rem' }}>
                Published on the artist’s official channel. Watch it here, or open the verified source in a new tab.
              </p>
              <p className="micro" style={{ marginTop: '1.25rem' }}>
                Verified via {lead.confirmedBy}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--flush" aria-labelledby="all-videos-heading">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div className="section-head__title">
              <p className="eyebrow">Official YouTube</p>
              <h2 className="h2" id="all-videos-heading">The video archive</h2>
            </div>
            <p className="lede">Current-project visuals first, followed by the verified archive.</p>
          </div>
          <div className="video-grid" data-reveal data-reveal-delay="1">
            {videos.map((video) => (
              <article className="video-card" key={video.id}>
                <VideoPlayer video={video} />
                <div className="video-card__copy">
                  <p className="eyebrow eyebrow--plain">{video.kind} · {video.year}</p>
                  <h3>{video.title}</h3>
                  {video.currentProject && <span className="badge">Unshakable</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-heading">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div className="section-head__title">
              <p className="eyebrow">Photography</p>
              <h2 className="h2" id="gallery-heading">Artist portrait</h2>
            </div>
            <span className="badge badge--warn">Clearance pending</span>
          </div>

          <div className="gallery" data-reveal data-reveal-delay="1">
            {photography.map((shot) => (
              <figure
                className="gallery__cell gallery__cell--tall"
                key={shot.id}
                style={{ margin: 0 }}
              >
                <div className="media-photo" role="img" aria-label={art.artistPortrait.alt}>
                  <img src={art.artistPortrait.src} alt={art.artistPortrait.alt} width={art.artistPortrait.width} height={art.artistPortrait.height} />
                </div>
                <figcaption className="gallery__cap">
                  <b>{shot.title}</b>
                  <span>{shot.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="disclosure" data-reveal>
            <strong>Asset status</strong>
            {photography[0]?.rightsNote}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="channels-heading">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div className="section-head__title">
              <p className="eyebrow">Follow &amp; listen</p>
              <h2 className="h2" id="channels-heading">Social &amp; music profiles</h2>
            </div>
          </div>

          <div className="channel-grid" data-reveal data-reveal-delay="1">
            {channels.map((c) => (
              <a
                key={c.id}
                className="channel"
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <b>{c.label}</b>
                  <small>{c.handle} · {c.role}</small>
                </span>
                <ExternalIcon />
              </a>
            ))}
          </div>

          <p className="disclosure" data-reveal>
            <strong>Media policy</strong>
            {mediaDisclosure}
          </p>
        </div>
      </section>
    </main>
  );
}
