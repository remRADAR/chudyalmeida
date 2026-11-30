/**
 * Content integrity tests — the guardrails for requirement §4 (content accuracy).
 * Run with:  npm test
 *
 * These assert the things a redesign could silently break: the artist's name
 * spelling, newest-first ordering, the solo/collaboration split, that no link is
 * invented, and that uncertain records are flagged rather than asserted.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import { artist, career } from '../src/content/artist.js';
import { soloReleases, collaborations } from '../src/content/releases.js';
import { press } from '../src/content/press.js';
import { videos, channels, photography } from '../src/content/media.js';
import { sources } from '../src/content/sources.js';
import { sortedSolo, sortedCollaborations, allReleases, catalogStats, featuredRelease } from '../src/lib/catalog.js';

const everything = JSON.stringify({
  artist, career, soloReleases, collaborations, press, videos, channels, sources,
});

test('artist name is always "Chudy Almeida"', () => {
  assert.equal(artist.displayName, 'Chudy Almeida');

  // Case-SENSITIVE so the correct spelling must not become a false positive:
  // these are the real mis-spellings the requirement forbids.
  const badSpellings = [/ChudyAlmeida/, /CHUDY ALMEIDA/, /ChudyAlmeida/];
  for (const bad of badSpellings) {
    assert.ok(!bad.test(everything), `forbidden spelling found: ${bad}`);
  }
});

test('the name never appears in all-caps, which would break the casing rule', () => {
  // URLs are slugs and exempt; visible copy must keep the mixed case.
  const withoutUrls = everything.replace(/https?:\/\/[^"']+/g, '');
  assert.ok(!/CHUDY\s+ALMEIDA/.test(withoutUrls), 'name must not be rendered in all caps in content');
});

test('display name has exactly two words, both capitalised', () => {
  const parts = artist.displayName.split(' ');
  assert.equal(parts.length, 2);
  parts.forEach((p) => assert.match(p, /^[A-Z][a-z]+$/));
});

test('catalogue is newest-first', () => {
  for (const list of [sortedSolo, sortedCollaborations, allReleases]) {
    const keys = list.map((r) => r.sortDate ?? `${r.year}-01-01`);
    const sorted = [...keys].sort().reverse();
    assert.deepEqual(keys, sorted, 'releases must be ordered newest first');
  }
});

test('solo and collaboration sets are disjoint', () => {
  const soloIds = new Set(soloReleases.map((r) => r.id));
  const collabIds = new Set(collaborations.map((r) => r.id));
  const overlap = [...soloIds].filter((id) => collabIds.has(id));
  assert.deepEqual(overlap, [], 'a release cannot be both solo and a collaboration');
});

test('every release has a stable id, a year and at least one official link', () => {
  for (const release of allReleases) {
    assert.ok(release.id, 'release needs an id');
    assert.ok(Number.isInteger(release.year), `${release.id} needs an integer year`);
    assert.ok(Array.isArray(release.links) && release.links.length > 0, `${release.id} needs a link`);
  }
});

test('all ids are unique across the catalogue', () => {
  const ids = allReleases.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every outbound link is https and points at a known official host', () => {
  const allowed = [
    'music.apple.com',
    'audiomack.com',
    'music.amazon.com',
    'open.spotify.com',
    'www.youtube.com',
    'youtube.com',
    'x.com',
    'www.tiktok.com',
    'www.threads.com',
    'linktr.ee',
    'www.instagram.com',
    'www.facebook.com',
    'guardian.ng',
    'radarcharts.net',
    'voyagedenver.com',
    'www.nta.ng',
    'thenationonlineng.net',
    'musicinafrica.net',
    'www.portaldamusica.org.mz',
    'mozentretenimento.co.mz',
  ];

  const urls = [
    ...allReleases.flatMap((r) => r.links.map((l) => l.url)),
    ...press.map((p) => p.url).filter(Boolean),
    ...videos.map((v) => v.url),
    ...channels.map((c) => c.url),
    ...sources.map((s) => s.url).filter(Boolean),
    ...Object.values(artist.links).filter(Boolean),
  ];

  for (const url of urls) {
    const parsed = new URL(url); // throws on a malformed or placeholder URL
    assert.equal(parsed.protocol, 'https:', `${url} must be https`);
    assert.ok(allowed.includes(parsed.hostname), `${parsed.hostname} is not an allow-listed official host: ${url}`);
  }
});

test('the EPK and current public profiles are represented', () => {
  const ids = new Set(artist.profileLinks.map((profile) => profile.id));
  for (const id of ['spotify', 'youtube', 'instagram', 'facebook', 'appleMusic', 'audiomack']) {
    assert.ok(ids.has(id), `${id} should be represented in the public profile archive`);
    assert.ok(artist.links[id], `${id} should have a verified destination`);
  }
});

test('uncertain catalogue records are flagged, not asserted', () => {
  for (const release of allReleases) {
    if (release.verified === false) {
      assert.ok(release.note, `${release.id} is unverified and must carry a note explaining why`);
    }
  }
});

test('the documented profile chronology is represented', () => {
  const current = career.find((c) => c.id === 'unshakable');
  assert.ok(current, 'the current project entry must exist');
  assert.equal(current.status, 'confirmed');
});

test('no award claim, birth year or booking contact is published', () => {
  assert.ok(!/award/i.test(JSON.stringify(career)), 'no award may be stated as fact');
  assert.equal(artist.contact.booking, null);
  assert.equal(artist.contact.press, null);
  assert.match(artist.contact.management, /@/);
});

test('press items without a URL carry an explanation', () => {
  for (const item of press) {
    if (!item.url) assert.ok(item.verificationNote, `${item.id} needs a verification note`);
  }
});

test('press is ordered newest first', () => {
  const dates = press.map((p) => p.published);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test('only videos with a validated platform id are listed', () => {
  for (const video of videos) {
    assert.match(video.videoId, /^[A-Za-z0-9_-]{11}$/, `${video.id} needs a valid 11-character video id`);
    assert.ok(video.confirmedBy, `${video.id} must record how it was confirmed`);
  }
});

test('uncleared portrait is explicitly labeled as placeholder photography', () => {
  assert.equal(photography.length, 1, 'only the supplied portrait is present');
  assert.equal(photography[0].isPlaceholder, true);
  assert.match(photography[0].rightsNote, /cleared asset/i);
});

test('no release references a cover file that does not exist', () => {
  // The catalogue previously pointed at /media/covers/*.jpg files that were
  // never committed, so every release row rendered a broken image. Covers are
  // now a designed pending plate until a cleared asset is registered.
  for (const release of allReleases) {
    assert.equal(release.artwork, undefined, `${release.id} must not name a cover file directly`);
  }
  const coversDir = new URL('../public/media/covers/', import.meta.url);
  assert.ok(!fs.existsSync(coversDir), 'no /media/covers directory should be referenced');
});

test('no asset from another artist is shipped in public/media', () => {
  // Every image that used to sit in public/media was byte-identical to the
  // Teeroy Tyobee project's assets. Shipping another artist's photography as
  // Chudy Almeida is a content-integrity failure, so only the abstract
  // placeholder may remain until cleared assets are supplied.
  // The one exception is the social preview image: it is supplied by the
  // artist's own team for the link card, not inherited from another project,
  // and it is required for og:image to resolve. It is allow-listed by name
  // rather than by pattern so a stray portrait still fails this test.
  const mediaDir = new URL('../public/media/', import.meta.url);
  const files = fs.readdirSync(mediaDir).filter((f) => !f.startsWith('.'));
  const allowed = ['og-chudyalmeida.jpg', 'placeholder-art.svg'];
  assert.deepEqual(
    files.filter((f) => !allowed.includes(f)),
    [],
    'public/media must contain only the placeholder and the artist-supplied preview image',
  );
});

test('every image path referenced by content exists on disk', () => {
  const publicDir = new URL('../public/', import.meta.url);
  const referenced = photography.map((p) => p.src).filter((src) => typeof src === 'string' && src.startsWith('/'));
  for (const src of referenced) {
    assert.ok(fs.existsSync(new URL(src.replace(/^\//, ''), publicDir)), `${src} is referenced but missing`);
  }
});

test('the sitemap lists each URL exactly once', () => {
  const xml = fs.readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.length > 0, 'the sitemap must list URLs');
  assert.equal(new Set(locs).size, locs.length, 'the sitemap must not contain duplicate URLs');
});

test('the favicon carries the artist monogram, not a previous project’s', () => {
  const svg = fs.readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
  assert.match(svg, /CA/, 'the favicon must show the Chudy Almeida monogram');
  assert.ok(!/>TT</.test(svg), 'the favicon must not still show the previous project monogram');
});

test('no interactive control is a no-op transport', () => {
  // A play/pause button that toggles state but plays nothing is a broken
  // promise. The homepage voice note and Spotify panel must be real links.
  const home = fs.readFileSync(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8');
  assert.ok(!/setVoicePlaying/.test(home), 'the voice note must not be a state-only toggle');
  assert.ok(!/setPlaying/.test(home), 'the Spotify panel must not be a state-only toggle');
  assert.match(home, /chudy-voice[\s\S]{0,400}href=/, 'the voice note must be a real link');
});

test('the media archive does not mount every player eagerly', () => {
  const media = fs.readFileSync(new URL('../src/pages/Media.jsx', import.meta.url), 'utf8');
  assert.match(media, /player--facade/, 'archive players must render a click-to-load facade');
});

test('the featured release exists and comes from the solo set', () => {
  const featured = featuredRelease();
  assert.ok(featured, 'a featured release is required');
  assert.equal(featured.verified, true, 'the featured release must be a verified record');
  assert.ok(soloReleases.some((r) => r.id === featured.id));
});

test('catalog stats agree with the source arrays', () => {
  assert.equal(catalogStats.solo, soloReleases.length);
  assert.equal(catalogStats.collaborations, collaborations.length);
  assert.equal(catalogStats.total, soloReleases.length + collaborations.length);
});

test('preview route manifest declares every application page route', () => {
  const manifest = JSON.parse(fs.readFileSync(new URL('../public/manus-routes.json', import.meta.url), 'utf8'));
  assert.ok(Array.isArray(manifest.routes));
  assert.deepEqual(manifest.routes.map((route) => route.path), [
    '/',
    '/catalog',
    '/catalog/:id',
    '/press',
    '/media',
    '/artist',
  ]);
  for (const route of manifest.routes) {
    assert.match(route.path, /^\//);
    assert.ok(route.title);
  }
});
