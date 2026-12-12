import React from 'react';
import { motion } from 'framer-motion';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Judul yang naik dari balik garis mask saat masuk layar.
 * Pemicunya dipasang di wadah mask, bukan di judulnya: judul yang masih
 * tersembunyi di bawah `overflow: hidden` tidak pernah dianggap terlihat
 * oleh IntersectionObserver, sehingga animasinya tidak akan jalan.
 */
export function MaskReveal({
  as = 'h2',
  className,
  wrapClassName = '',
  from = '110%',
  delay = 0,
  amount = 0.5,
  children,
}) {
  const Tag = motion[as];
  return (
    <motion.div
      className={`mask-line ${wrapClassName}`.trim()}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount }}
    >
      <Tag
        className={className}
        variants={{
          hidden: { y: from },
          shown: { y: '0%', transition: { duration: 0.8, delay, ease: REVEAL_EASE } },
        }}
      >
        {children}
      </Tag>
    </motion.div>
  );
}

/** Tanda registrasi "+" tipis seperti pada poster referensi. */
export function PlusMark({ className = '', style }) {
  return (
    <svg
      className={`plus-mark ${className}`.trim()}
      style={style}
      viewBox="0 0 14 14"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 0V14M0 7H14" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Menaruh tanda "+" di tepi atas/bawah elemen induk.
 * Induknya wajib `position: relative`. `xs` = posisi horizontal dalam persen.
 */
export function RegMarks({ xs = [0, 100], rows = ['top', 'bottom'], className = '' }) {
  return rows.flatMap((row) =>
    xs.map((x) => (
      <PlusMark
        key={`${row}-${x}`}
        className={`reg-mark reg-${row} ${className}`.trim()}
        style={{ left: `${x}%` }}
      />
    ))
  );
}

/** Segitiga kecil ▶ ◀ ▲ ▼ (ukuran mengikuti font-size). */
export function Tri({ dir = 'right', className = '' }) {
  return <span className={`tri tri-${dir} ${className}`.trim()} aria-hidden="true" />;
}

/** Logo pribadi: wajah doodle Richou di dalam lingkaran bertanda bidik. */
export function AvatarMark() {
  return (
    <span className="avatar-mark" aria-hidden="true">
      <svg className="avatar-ring" viewBox="0 0 60 60" focusable="false">
        <circle cx="30" cy="30" r="21" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <path
          d="M30 1.5V9.5M30 50.5V58.5M1.5 30H9.5M50.5 30H58.5"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <img
        src="./assets/richou-doodle.png"
        alt=""
        className="avatar-face"
        width="651"
        height="873"
        draggable="false"
      />
    </span>
  );
}
