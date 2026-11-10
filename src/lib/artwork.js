/** Artwork registry. Real-person imagery remains intentionally unrendered until cleared. */
const PLACEHOLDER = '/media/placeholder-art.svg';
const placeholder = (alt) => ({ src: PLACEHOLDER, alt, width: 1200, height: 1200 });
export const art = {
  heroWide: placeholder('Abstract placeholder artwork pending an approved Chudy Almeida portrait.'),
  artistPortrait: placeholder('Chudy Almeida portrait pending artist approval.'),
  profilePortrait: placeholder('Chudy Almeida portrait pending artist approval.'),
  iemberPortrait: placeholder('Abstract placeholder artwork for the selected release.'),
};
export default art;
