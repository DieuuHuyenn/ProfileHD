import { useEffect, useState } from 'react';
import { assetUrl } from '../../utils/assetUrl';

export default function LoadingScreen() {
  const [fadingOut, setFadingOut] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 900);

    const removeTimer = setTimeout(() => {
      setRemoved(true);
    }, 1700);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div id="loader-wrapper" className={fadingOut ? 'fade-out' : ''}>
      <div className="loader-content">
        <img
          src={assetUrl('img/codelogo.png')}
          alt="Logo"
          className="loader-logo"
        />
        <div className="loader-text">Loading...</div>
      </div>
    </div>
  );
}
