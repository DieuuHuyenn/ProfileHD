import { assetUrl } from '../../utils/assetUrl';

const LANTERN_FALLBACK =
  'https://vn-live-01.slatic.net/p/87c46f481c4e85747657969806354652.jpg_720x720q80.jpg';
const CAT_FALLBACK =
  'https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-white-cat-3d-illustration-png-image_9233157.png';

export default function Decorations() {
  const handleFallback = (fallbackUrl) => (e) => {
    if (e.currentTarget.src !== fallbackUrl) {
      e.currentTarget.src = fallbackUrl;
    }
  };

  return (
    <>
      <div className="lantern-wrapper wrapper-left">
        <img
          src={assetUrl('img/den-removebg-preview.png')}
          onError={handleFallback(LANTERN_FALLBACK)}
          className="lantern-swing"
          alt="Lantern left"
        />
      </div>

      <div className="lantern-wrapper wrapper-right">
        <img
          src={assetUrl('img/den-removebg-preview.png')}
          onError={handleFallback(LANTERN_FALLBACK)}
          className="lantern-swing"
          alt="Lantern right"
        />
      </div>

      <div id="cat-container" title="Meow! ✨">
        <img
          id="cat-img"
          src={assetUrl('img/cat.png')}
          onError={handleFallback(CAT_FALLBACK)}
          alt="Cute cat"
        />
      </div>
    </>
  );
}
