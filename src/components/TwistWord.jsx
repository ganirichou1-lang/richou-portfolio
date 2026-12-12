import React, { useCallback, useLayoutEffect, useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/*
 * Wordmark "pita terpilin": dua baris kata yang sama saling menyilang.
 * Baris A padat di kiri lalu menjadi garis tepi di kanan; baris B kebalikannya.
 * Di titik silang huruf dipipihkan dan ditarik ke tengah, sehingga kata padat
 * terbaca turun dari kiri-atas ke kanan-bawah dan kata garis tepi naik
 * dari kiri-bawah ke kanan-atas — persis seperti poster referensi.
 */
const ROWS = [
  { key: 'a', sign: 1, solidLeft: true, fromX: -56 },
  { key: 'b', sign: -1, solidLeft: false, fromX: 56 },
];
const LAYERS = ['solid', 'outline'];

const TWIST_WIDTH = 0.13; // lebar area pelintiran, dalam fraksi panjang kata
const TRAVEL = 0.37; // seberapa jauh huruf ditarik ke tengah (em)
const SQUASH = 0.62; // seberapa pipih huruf tepat di titik silang
const REST_SPLIT = 0.46; // posisi silang saat gerak dikurangi (reduced motion)
const SWING = 0.17; // amplitudo ayunan titik silang
const PERIOD = 7.5; // detik untuk satu ayunan penuh

export default function TwistWord({ text = 'PORTFOLIO', delay = 0.3 }) {
  const letters = Array.from(text);
  const reduceMotion = useReducedMotion();
  const wrapRef = useRef(null);
  const inView = useInView(wrapRef, { margin: '120px 0px' });
  const split = useMotionValue(reduceMotion ? REST_SPLIT : 0.5);
  const hoverTarget = useRef(null);

  // [baris][lapisan] dan [baris][lapisan][huruf]
  const layerEls = useRef([[], []]);
  const letterEls = useRef([
    [[], []],
    [[], []],
  ]);
  const geo = useRef({
    centers: letters.map((_, i) => (i + 0.5) / letters.length),
    wordEm: letters.length * 0.95,
  });

  const paint = useCallback((s) => {
    const { centers, wordEm } = geo.current;
    const span = TWIST_WIDTH * wordEm;
    const leftClip = `inset(-60% ${(100 - s * 100).toFixed(3)}% -60% -12%)`;
    const rightClip = `inset(-60% -12% -60% ${(s * 100).toFixed(3)}%)`;

    ROWS.forEach((row, r) => {
      const [solidEl, outlineEl] = layerEls.current[r];
      if (solidEl) solidEl.style.clipPath = row.solidLeft ? leftClip : rightClip;
      if (outlineEl) outlineEl.style.clipPath = row.solidLeft ? rightClip : leftClip;

      centers.forEach((c, i) => {
        const t = (c - s) / TWIST_WIDTH;
        const g = Math.exp(-t * t);
        const ty = row.sign * TRAVEL * g;
        // Kemiringan kurva naik-turun -> skewY agar huruf mengikuti lengkung pita
        const slope = (row.sign * TRAVEL * -2 * t * g) / span;
        const skew = (Math.atan(slope) * 180) / Math.PI;
        const sy = 1 - SQUASH * g;
        const transform = `translateY(${ty.toFixed(4)}em) skewY(${skew.toFixed(3)}deg) scaleY(${sy.toFixed(4)})`;
        LAYERS.forEach((_, l) => {
          const el = letterEls.current[r][l][i];
          if (el) el.style.transform = transform;
        });
      });
    });
  }, []);

  const measure = useCallback(() => {
    const layer = layerEls.current[0][0];
    const chars = letterEls.current[0][0].filter(Boolean);
    if (!layer || !chars.length || !layer.offsetWidth) return;
    const width = layer.offsetWidth;
    const fontSize = parseFloat(window.getComputedStyle(layer).fontSize) || 16;
    geo.current = {
      centers: chars.map((el) => (el.offsetLeft + el.offsetWidth / 2) / width),
      wordEm: width / fontSize,
    };
    paint(split.get());
  }, [paint, split]);

  // Ukur posisi tiap huruf sebelum paint pertama, ulangi saat font selesai dimuat / ukuran berubah
  useLayoutEffect(() => {
    measure();
    const layer = layerEls.current[0][0];
    let observer;
    if (layer && 'ResizeObserver' in window) {
      observer = new ResizeObserver(() => measure());
      observer.observe(layer);
    }
    if (document.fonts?.ready) document.fonts.ready.then(measure);
    return () => observer?.disconnect();
  }, [measure]);

  useAnimationFrame((time, delta) => {
    if (!inView) return;
    const auto = reduceMotion
      ? REST_SPLIT
      : 0.5 + SWING * Math.sin((time / 1000) * ((2 * Math.PI) / PERIOD));
    const following = hoverTarget.current != null;
    const target = following ? hoverTarget.current : auto;
    const current = split.get();
    const ease = Math.min(1, (Math.min(delta, 64) / 1000) * (following ? 7 : 3.2));
    const next = current + (target - current) * ease;
    if (Math.abs(next - current) > 0.00002) {
      split.set(next);
      paint(next);
    }
  });

  // Easter egg: arahkan kursor ke kata untuk menggeser titik silangnya
  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const layer = layerEls.current[0][0];
    if (!layer) return;
    const rect = layer.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    hoverTarget.current = Math.min(0.9, Math.max(0.1, x));
  };

  const handlePointerLeave = () => {
    hoverTarget.current = null;
  };

  return (
    <span
      className="tw"
      ref={wrapRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {ROWS.map((row, r) => (
        <motion.span
          key={row.key}
          className={`tw-row tw-row-${row.key}`}
          initial={{ opacity: 0, x: row.fromX }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.05, delay: delay + r * 0.08, ease: EASE }}
        >
          {LAYERS.map((layer, l) => (
            <span
              key={layer}
              className={`tw-layer tw-${layer}`}
              ref={(el) => {
                layerEls.current[r][l] = el;
              }}
            >
              {letters.map((ch, i) => (
                <span
                  key={i}
                  className="tw-ch"
                  ref={(el) => {
                    letterEls.current[r][l][i] = el;
                  }}
                >
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </motion.span>
      ))}
    </span>
  );
}
