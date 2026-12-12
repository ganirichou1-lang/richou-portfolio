import React from 'react';
import { motion } from 'framer-motion';
import TwistWord from './TwistWord.jsx';
import CardWheel from './CardWheel.jsx';
import { AvatarMark, RegMarks, Tri } from './Decor.jsx';

const EASE = [0.22, 1, 0.36, 1];

const fadeIn = (delay) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

export default function Hero({ onOpenProject }) {
  return (
    <section id="top" className="hero" aria-label="Hero Portfolio Richou Alberto Gani">
      {/* Poster: grid bertanda "+", balok merah, dan wordmark yang saling menyilang */}
      <div className="hero-poster container">
        <RegMarks xs={[0, 100]} />
        <RegMarks xs={[35.7, 64.3]} className="reg-inner" />
        <Tri dir="right" className="hero-tri left" />
        <Tri dir="left" className="hero-tri right" />

        <motion.div
          className="hero-bar"
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: EASE }}
        />

        <motion.p className="hero-welcome" {...fadeIn(0.55)}>
          WELCOME
          <br />
          TO MY
        </motion.p>

        <motion.a
          href="#hello"
          className="hero-mark"
          aria-label="Lihat bagian Hello"
          {...fadeIn(0.65)}
          whileHover={{ rotate: 90, transition: { duration: 0.5, ease: EASE } }}
          whileTap={{ scale: 0.92 }}
        >
          <AvatarMark />
        </motion.a>

        <h1 className="hero-title">
          <span className="sr-only">PORTFOLIO</span>
          <TwistWord text="PORTFOLIO" delay={0.3} />
        </h1>

        {/* Pembungkus = posisi (tepat di garis bawah); paragraf di dalamnya = animasi masuk */}
        <div className="hero-meta hero-meta-left">
          <motion.p className="hero-name" {...fadeIn(0.75)}>
            RICHOU ALBERTO GANI
          </motion.p>
        </div>
        <div className="hero-meta hero-meta-right">
          <motion.p className="hero-role" {...fadeIn(0.75)}>
            WEB DEVELOPER&nbsp;/ PROGRAMMER
          </motion.p>
        </div>
        <motion.p className="hero-year" {...fadeIn(0.95)}>
          2026
        </motion.p>
      </div>

      {/* Roda kartu: foto, doodle, project, dan pintasan ke tiap bagian */}
      <CardWheel onOpenProject={onOpenProject} />
    </section>
  );
}
