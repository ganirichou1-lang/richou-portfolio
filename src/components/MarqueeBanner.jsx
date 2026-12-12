import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

function MarqueeChunk() {
  return (
    <div className="marquee-group">
      <span>WEB DEVELOPER</span>
      <span className="mq-bar" />
      <span className="mq-outline">FULLSTACK CODER</span>
      <span className="mq-bar" />
      <span>SMK WIKRAMA BOGOR</span>
      <span className="mq-bar" />
    </div>
  );
}

/**
 * Pita hitam dengan marquee yang bereaksi pada kecepatan scroll,
 * plus foto cutout Richou yang muncul keluar dari tepi atas pita.
 */
export default function MarqueeBanner() {
  const bannerRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(bannerRef, { margin: '160px 0px' });

  const { scrollY, scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  // Foto naik keluar dari pita saat di-scroll; bagian bawahnya selalu terpotong rapi di tepi pita
  const rawCutoutY = useTransform(scrollYProgress, [0, 0.55, 1], [64, 6, 0]);
  const cutoutY = useSpring(rawCutoutY, { stiffness: 130, damping: 24 });
  const cutoutScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.03, 1.01]);

  // Parallax kursor (horizontal saja)
  const pointerX = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 160, damping: 22 });

  // Marquee tanpa ujung yang makin cepat saat scroll cepat
  const baseX = useMotionValue(0);
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 380 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 3.6], { clamp: false });
  const directionRef = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (!inView || reduceMotion) return;
    const dt = Math.min(delta, 40) / 1000;
    const vf = velocityFactor.get();
    if (vf < -0.15) directionRef.current = 1;
    else if (vf > 0.15) directionRef.current = -1;

    const baseSpeed = 4.2; // % lebar track per detik
    const moveBy = directionRef.current * baseSpeed * (1 + Math.min(Math.abs(vf), 4.5)) * dt;
    let next = baseX.get() + moveBy;
    // Dua salinan identik -> lompat mulus di antara -50% dan 0%
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const marqueeX = useTransform(baseX, (v) => `${v}%`);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width - 0.5) * 18);
  };

  return (
    <section
      ref={bannerRef}
      className="mq-banner"
      aria-label="Sorotan profil Richou Alberto Gani"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => pointerX.set(0)}
    >
      <div className="mq-band" aria-hidden="true">
        <div className="marquee-wrap">
          <motion.div className="marquee-track" style={{ x: marqueeX }}>
            <MarqueeChunk />
            <MarqueeChunk />
          </motion.div>
        </div>
      </div>

      <div className="cutout-clip">
        <motion.div className="cutout-stage" style={{ y: cutoutY, scale: cutoutScale }}>
          <motion.img
            src="./assets/richou-cutout.png"
            alt="Potret Richou Alberto Gani dengan bingkai kolase merah"
            className="cutout-portrait"
            width="752"
            height="606"
            draggable="false"
            style={{ x: smoothPointerX }}
          />
        </motion.div>
      </div>
    </section>
  );
}
