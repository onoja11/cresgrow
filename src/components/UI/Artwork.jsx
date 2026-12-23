import { Play } from 'lucide-react';

export function Artwork({ type }) {
  if (type === 'ai-video')
    return (
      <div className="artwork art-ai-video">
        <img
          src="/images/ai-video-poster.jpg"
          alt="Close-up of a Tangem card from Cresgrow's AI video"
          width="640"
          height="360"
          loading="lazy"
        />
        <span className="art-caption">CRESGROW / CINEMATIC AI VIDEO</span>
        <span className="video-play">
          <Play size={23} fill="currentColor" />
          <span>Watch the film</span>
        </span>
        <span className="art-bottom">A PRODUCT STORY, BROUGHT TO LIFE.</span>
        <span className="concept-label">00:43 / AI VIDEO</span>
      </div>
    );
  if (type === 'forme' || type === 'brand')
    return (
      <div
        className="artwork art-forme"
        role="img"
        aria-label="FORME skincare identity concept"
      >
        <span className="art-caption">FORME / DAILY ESSENTIALS</span>
        <div className="forme-word">
          forme<span>®</span>
        </div>
        <div className="product-scene">
          <div className="product-box">
            <span>forme</span>
            <small>
              GOOD BY NATURE.
              <br />
              BETTER BY DESIGN.
            </small>
            <span className="box-bottom">DAILY ESSENTIALS / 01</span>
          </div>
          <div className="product-bottle">
            <div className="bottle-cap" />
            <span>forme</span>
            <small>
              THE DAILY
              <br />
              BALANCE
            </small>
            <i>30 ml / 1 fl oz</i>
          </div>
        </div>
        <span className="art-bottom">LESS, BUT CONSIDERED.</span>
        <span className="concept-label">Identity concept</span>
      </div>
    );
  if (type === 'still' || type === 'web')
    return (
      <div
        className="artwork art-still"
        role="img"
        aria-label="STILL architecture website concept"
      >
        <div className="browser-frame">
          <div className="browser-nav">
            <strong>
              STILL<span>®</span>
            </strong>
            <span>Spaces. Stories. Studio.</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </div>
          <div className="still-copy">
            Spaces for
            <br />
            <em>the way we live.</em>
          </div>
          <div className="architecture">
            <div className="arch-window" />
            <div className="arch-plinth" />
            <div className="arch-vase" />
          </div>
          <div className="browser-bottom">
            <span>CONSIDERED SPACES. LASTING IMPRESSIONS.</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </div>
        </div>
        <span className="concept-label">Website concept</span>
      </div>
    );
  if (type === 'graphic')
    return (
      <div
        className="artwork art-graphic"
        role="img"
        aria-label="Typographic poster exploration"
      >
        <span className="art-caption">CRESGROW / POSTER EXPLORATION</span>
        <div className="poster-type">
          GOOD
          <br />
          <em>DESIGN</em>
          <br />
          MOVES
          <br />
          PEOPLE<span>↗</span>
        </div>
        <span className="art-bottom">MAKE EVERY IMPRESSION COUNT.</span>
      </div>
    );
  if (type === 'ugc')
    return (
      <div
        className="artwork art-ugc"
        role="img"
        aria-label="FORME creator-style social advertisement concept"
      >
        <span className="art-caption">CREATIVE THAT FEELS HUMAN.</span>
        <div className="phone-frame">
          <div className="phone-top">
            <span className="phone-avatar">f.</span>forme / daily rituals
          </div>
          <div className="ugc-product">
            <span>forme</span>
            <small>THE DAILY BALANCE</small>
          </div>
          <strong>
            My new
            <br />
            daily ritual.
          </strong>
          <span className="phone-cta">Meet your everyday essential ↗</span>
        </div>
        <span className="concept-label">Social ad concept</span>
      </div>
    );
  return (
    <div className="artwork art-offgrid">
      <img
        src="/images/mountain.jpg"
        alt="Dramatic mountain ridge beneath a moody sky"
        loading="lazy"
        width="1920"
        height="1280"
      />
      <span className="art-caption">OFFGRID / AN OUTDOOR CAMPAIGN CONCEPT</span>
      <div className="offgrid-title">
        FEEL
        <br />
        <em>FURTHER.</em>
      </div>
      <span className="art-bottom">LEAVE THE EXPECTED BEHIND. ↗</span>
      <span className="concept-label">Cinematic direction</span>
    </div>
  );
}