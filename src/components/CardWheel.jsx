import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from 'framer-motion';
import { PROJECTS, SKILLS } from '../data/portfolioData.jsx';
import { Tri } from './Decor.jsx';

const AUTO_SPEED = 4.2; // derajat per detik saat berputar sendiri
const DRAG_DEG_PER_PX = 0.22; // derajat per piksel saat digeser
const INTRO_FROM = -46; // sudut awal sebelum roda "mengipas" masuk

/*
 * Urutan slot searah jarum jam, dimulai dari kartu paling atas.
 * Slot "project" diisi berurutan dari PROJECTS di portfolioData.jsx.
 */
const SLOT_PLAN = [
  'portrait',
  'project',
  'project',
  'skills',
  'project',
  'project',
  'contact',
  'project',
  'project',
  'school',
  'hello',
  'doodle',
];

const INFO_CARDS = {
  portrait: { label: 'Lihat profil Richou', target: 'hello' },
  skills: { label: 'Lihat daftar skills', target: 'skills' },
  contact: { label: 'Buka bagian kontak', target: 'contact' },
  school: { label: 'Lihat pendidikan Richou', target: 'hello' },
  hello: { label: 'Lihat bagian Hello', target: 'hello' },
  doodle: { label: 'Lihat profil Richou', target: 'hello' },
};

function buildCards() {
  const queue = [...PROJECTS];
  let projectCount = 0;
  return SLOT_PLAN.flatMap((kind) => {
    if (kind !== 'project') return [{ key: kind, kind, ...INFO_CARDS[kind] }];
    const project = queue.shift();
    if (!project) return [];
    const tone = projectCount % 2 === 0 ? 'light' : 'dark';
    projectCount += 1;
    return [{ key: project.id, kind, project, tone }];
  });
}

function scrollToSection(id) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}

function CardFace({ card }) {
  switch (card.kind) {
    case 'portrait':
      return (
        <span className="card-face card-photo">
          <img src="./assets/richou-portrait.jpg" alt="" width="432" height="576" draggable="false" />
          <span className="card-tag">
            RICHOU
            <br />
            2026
          </span>
        </span>
      );

    case 'doodle':
      return (
        <span className="card-face card-red card-doodle">
          <span className="pip pip-tl" />
          <img src="./assets/richou-doodle.png" alt="" width="651" height="873" draggable="false" />
          <span className="pip pip-br" />
        </span>
      );

    case 'project': {
      const { project } = card;
      return (
        <span className={`card-face card-${card.tone} card-project`}>
          <span className="cp-top">
            <span className="cp-cat">{project.categoryLabel}</span>
            <span>{project.year}</span>
          </span>
          <span className="cp-preview">{project.preview}</span>
          <span className="cp-title">{project.title}</span>
          <span className="cp-foot">
            <Tri dir="right" />
            DETAIL
          </span>
        </span>
      );
    }

    case 'skills':
      return (
        <span className="card-face card-dark card-info">
          <span className="ci-kicker">RICHOU.DEV</span>
          <span className="ci-big">SKILLS</span>
          <span className="ci-list">
            {SKILLS.map((skill) => (
              <span key={skill.name}>{skill.name}</span>
            ))}
          </span>
        </span>
      );

    case 'contact':
      return (
        <span className="card-face card-red card-info card-contact">
          <span className="ci-kicker">OPEN FOR COLLABORATION</span>
          <span className="ci-big">LET&apos;S BUILD SOMETHING COOL.</span>
          <span className="ci-foot">CONTACT ↗</span>
        </span>
      );

    case 'school':
      return (
        <span className="card-face card-light card-info card-school">
          <span className="ci-kicker">EDUCATION</span>
          <span className="ci-big">PPLG</span>
          <span className="ci-small">
            SMK Wikrama Bogor
            <br />
            2025 – Sekarang
          </span>
        </span>
      );

    case 'hello':
      return (
        <span className="card-face card-dark card-info card-hello">
          <span className="ci-big">
            <span className="ci-echo" aria-hidden="true">HELLO</span>
            HELLO
          </span>
          <span className="ci-small">Hi, I&apos;m Richou Alberto Gani.</span>
        </span>
      );

    default:
      return null;
  }
}

export default function CardWheel({ onOpenProject }) {
  const cards = useMemo(buildCards, []);
  const step = 360 / cards.length;
  const reduceMotion = useReducedMotion();
  const wheelRef = useRef(null);
  const inView = useInView(wheelRef, { margin: '120px 0px' });
  const rotation = useMotionValue(reduceMotion ? 0 : INTRO_FROM);

  const speed = useRef(0);
  const inertia = useRef(0);
  const hovering = useRef(false);
  const focused = useRef(false);
  const drag = useRef(null);
  const dragging = useRef(false);
  const suppressClick = useRef(false);
  const tween = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  // Scroll yang cepat ikut mempercepat putaran roda
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 300 });

  const stopTween = () => {
    tween.current?.stop();
    tween.current = null;
  };

  const runTween = (target, options) => {
    stopTween();
    const controls = animate(rotation, target, {
      ...options,
      onComplete: () => {
        if (tween.current === controls) tween.current = null;
      },
    });
    tween.current = controls;
  };

  // Intro: kartu mengipas masuk lalu berhenti di posisi awal
  useEffect(() => {
    if (reduceMotion) {
      rotation.set(0);
      return undefined;
    }
    runTween(0, { duration: 1.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] });
    return stopTween;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useAnimationFrame((_, delta) => {
    if (!inView || dragging.current || tween.current) return;
    const dt = Math.min(delta, 50) / 1000;
    const paused = hovering.current || focused.current || reduceMotion;
    const boost = Math.min(Math.abs(smoothVelocity.get()) / 450, 5);
    const target = paused ? 0 : AUTO_SPEED * (1 + boost);
    speed.current += (target - speed.current) * Math.min(1, dt * 2.4);
    inertia.current *= Math.pow(0.06, dt);
    if (Math.abs(inertia.current) < 0.02) inertia.current = 0;
    const velocity = speed.current + inertia.current;
    if (Math.abs(velocity) > 0.0005) rotation.set(rotation.get() + velocity * dt);
  });

  /* ---------- Geser (drag) untuk memutar ---------- */
  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = { id: e.pointerId, lastX: e.clientX, lastT: e.timeStamp, travelled: 0, vel: 0 };
  };

  const handlePointerMove = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.lastX;
    d.travelled += Math.abs(dx);

    if (!dragging.current && d.travelled > 6) {
      dragging.current = true;
      setIsDragging(true);
      stopTween();
      try {
        wheelRef.current?.setPointerCapture(e.pointerId);
      } catch {
        /* pointer sudah dilepas */
      }
    }

    if (dragging.current) {
      const deg = dx * DRAG_DEG_PER_PX;
      rotation.set(rotation.get() + deg);
      const dtMs = Math.max(8, e.timeStamp - d.lastT);
      d.vel = d.vel * 0.6 + (deg / (dtMs / 1000)) * 0.4;
      d.lastT = e.timeStamp;
    }
    d.lastX = e.clientX;
  };

  const endDrag = () => {
    if (dragging.current && drag.current) {
      inertia.current = Math.max(-360, Math.min(360, drag.current.vel));
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }
    dragging.current = false;
    drag.current = null;
    setIsDragging(false);
  };

  /* ---------- Hover, fokus keyboard, dan klik kartu ---------- */
  const handleCardEnter = (e) => {
    if (e.pointerType === 'mouse') hovering.current = true;
  };

  const handleCardLeave = () => {
    hovering.current = false;
  };

  // Saat kartu difokus lewat keyboard, putar roda sampai kartu itu berada di atas
  const handleCardFocus = (index) => (e) => {
    let keyboardFocus = true;
    try {
      keyboardFocus = e.currentTarget.matches(':focus-visible');
    } catch {
      /* browser lama */
    }
    if (!keyboardFocus) return;
    focused.current = true;
    const current = rotation.get();
    let target = -index * step;
    target += Math.round((current - target) / 360) * 360;
    if (reduceMotion) {
      stopTween();
      rotation.set(target);
      return;
    }
    runTween(target, { type: 'spring', stiffness: 80, damping: 17 });
  };

  const handleCardBlur = () => {
    focused.current = false;
  };

  const activate = (card) => {
    if (suppressClick.current) return;
    if (card.kind === 'project') onOpenProject?.(card.project);
    else scrollToSection(card.target);
  };

  return (
    <div
      ref={wheelRef}
      className={`wheel${isDragging ? ' is-dragging' : ''}`}
      role="group"
      aria-label="Roda kartu portofolio. Geser untuk memutar."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* Lingkaran putus-putus + teks melingkar */}
      <div className="wheel-dial" aria-hidden="true">
        <svg className="dial-ring" viewBox="-100 -100 200 200" focusable="false">
          <circle className="dial-dash" r="97" />
        </svg>
        <svg className="dial-text" viewBox="-100 -100 200 200" focusable="false">
          <defs>
            <path id="wheel-text-path" d="M0,-70 A70,70 0 1,1 -0.01,-70" />
          </defs>
          <text className="dial-copy">
            <textPath href="#wheel-text-path" textLength="436" lengthAdjust="spacing">
              PORTFOLIO + RICHOU ALBERTO GANI + 2026 +
            </textPath>
          </text>
        </svg>
      </div>

      <a href="#hello" className="wheel-me" aria-label="Tentang saya, lihat bagian Hello">
        <Tri dir="up" />
        <span>ME</span>
      </a>

      <motion.div
        className="wheel-rotor"
        style={{ rotate: rotation }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.45 }}
      >
        {cards.map((card, i) => (
          <button
            key={card.key}
            type="button"
            className="wheel-card"
            style={{ '--a': `${i * step}deg` }}
            aria-label={
              card.kind === 'project' ? `Lihat detail project ${card.project.title}` : card.label
            }
            onClick={() => activate(card)}
            onFocus={handleCardFocus(i)}
            onBlur={handleCardBlur}
            onPointerEnter={handleCardEnter}
            onPointerLeave={handleCardLeave}
          >
            <CardFace card={card} />
          </button>
        ))}
      </motion.div>
    </div>
  );
}
