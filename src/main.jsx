import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { assetUrl } from './utils/assetUrl';
import './styles/global.css';

// Gắn đường dẫn ảnh nền theo BASE_URL để hoạt động chuẩn trên GitHub Pages
document.documentElement.style.setProperty(
  '--bg-image',
  `url('${assetUrl('img/hoadao.jpg')}')`
);
document.documentElement.style.setProperty(
  '--hero-static-bg',
  `url('${assetUrl('img/mo.jpg')}')`
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);
