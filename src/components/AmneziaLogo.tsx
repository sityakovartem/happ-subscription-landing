import mark from "../assets/amnezia-mark.asset.json";

// Amnezia lockup: the brush mark is a mask, so it follows the text colour in both themes.
export function AmneziaLogo() {
  return <span className="logo" role="img" aria-label="Amnezia"><span className="logo-mark" style={{ maskImage: `url(${mark.url})` }} aria-hidden="true" /><span aria-hidden="true">Amnezia</span></span>;
}
