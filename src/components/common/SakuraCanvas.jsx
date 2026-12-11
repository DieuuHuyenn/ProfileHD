import { useEffect, useRef } from 'react';
import { assetUrl } from '../../utils/assetUrl';

const PETAL_COUNT = 45;

function randomIn(option) {
  switch (option) {
    case 'x':
      return Math.random() * window.innerWidth;
    case 'y':
      return Math.random() * window.innerHeight;
    case 's':
      return Math.random();
    case 'r':
      return Math.random() * 6;
    case 'fnx': {
      const rand = -0.5 + Math.random();
      return (x) => x + 0.5 * rand - 1.7;
    }
    case 'fny': {
      const rand = 1.5 + Math.random() * 0.7;
      return (y) => y + rand;
    }
    case 'fnr': {
      const rand = Math.random() * 0.03;
      return (r) => r + rand;
    }
    default:
      return 0;
  }
}

export default function SakuraCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const img = new Image();
    img.src = assetUrl('img/sakura-petal.png');

    let animationId = null;
    let isCancelled = false;

    const createPetal = () => ({
      x: randomIn('x'),
      y: randomIn('y'),
      s: randomIn('s'),
      r: randomIn('r'),
      fnx: randomIn('fnx'),
      fny: randomIn('fny'),
      fnr: randomIn('fnr'),
    });

    img.onload = () => {
      if (isCancelled) return;

      const petals = Array.from({ length: PETAL_COUNT }, createPetal);

      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < petals.length; i += 1) {
          const p = petals[i];
          p.x = p.fnx(p.x);
          p.y = p.fny(p.y);
          p.r = p.fnr(p.r);

          if (
            p.x > window.innerWidth ||
            p.x < 0 ||
            p.y > window.innerHeight ||
            p.y < 0
          ) {
            p.r = randomIn('r');
            if (Math.random() > 0.4) {
              p.x = randomIn('x');
              p.y = 0;
            } else {
              p.x = window.innerWidth;
              p.y = randomIn('y');
            }
            p.s = randomIn('s');
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.r);
          ctx.drawImage(img, 0, 0, 40 * p.s, 40 * p.s);
          ctx.restore();
        }

        animationId = window.requestAnimationFrame(render);
      };

      animationId = window.requestAnimationFrame(render);
    };

    return () => {
      isCancelled = true;
      window.removeEventListener('resize', resize);
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return <canvas ref={canvasRef} id="canvas_sakura" className="sakura-canvas" />;
}
