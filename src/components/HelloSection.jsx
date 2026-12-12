import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EDUCATIONS, EXPERIENCES, EXTRA_TOOLS, SKILLS } from '../data/portfolioData.jsx';
import { MaskReveal, RegMarks, Tri } from './Decor.jsx';

export default function HelloSection({ onSelectSkillFilter }) {
  const sectionRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Parallax halus pada kartu foto
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [28, -24]);

  const handlePhotoMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 8 });
  };

  const resetPhotoTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section ref={sectionRef} className="hello container" id="hello">
      <div className="hello-frame">
        <RegMarks xs={[0, 100]} rows={['top']} />

        <div className="hello-grid">
          {/* KIRI: kartu foto hitam-putih (berwarna saat disorot) */}
          <motion.aside className="photo-col" style={{ y: photoY }}>
            <motion.div
              className="photo-card"
              tabIndex={0}
              aria-label="Foto Richou Alberto Gani"
              onMouseMove={handlePhotoMove}
              onMouseLeave={resetPhotoTilt}
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              style={{ transformPerspective: 800 }}
            >
              <img
                src="./assets/richou-portrait.jpg"
                alt="Foto Richou Alberto Gani"
                className="photo-img"
                width="432"
                height="576"
              />
              <span className="photo-tag" aria-hidden="true">
                RICHOU
                <br />
                2026
              </span>
            </motion.div>
          </motion.aside>

          {/* TENGAH: HELLO + bio + EDUCATION */}
          <div className="bio-col">
            <MaskReveal className="hello-title" wrapClassName="hello-mask" from="130%" amount={0.6}>
              <span className="ht-echo" aria-hidden="true">
                HELLO
              </span>
              <span className="ht-solid">HELLO</span>
            </MaskReveal>

            <p className="bio-lead">Hi, I&apos;m Richou Alberto Gani.</p>

            <p className="bio-text">
              Ngoding bagi saya bukan sekadar hobi atau tugas sekolah — tapi cara saya mengubah
              ide menjadi website dan aplikasi digital yang nyata, cepat, dan bermanfaat.
            </p>
            <p className="bio-text">
              Saya selalu tertarik pada detail visual yang bikin sebuah produk terasa beda dan
              berkesan. Mulai dari membangun tampilan interaktif memakai HTML, CSS, JavaScript,
              dan React hingga merancang sistem backend rapi dengan Laravel, Python, dan GitHub.
            </p>
            <p className="bio-text">
              Saat ini saya belajar di <strong>SMK Wikrama Bogor</strong> jurusan PPLG sambil aktif
              menggarap berbagai project web modern dan terus mengasah skill fullstack.
            </p>

            <div className="education-block">
              <h3 className="block-title">
                <Tri dir="right" />
                EDUCATION
              </h3>
              <ol className="edu-list" aria-label="Riwayat pendidikan Richou Alberto Gani">
                {EDUCATIONS.map((edu, idx) => (
                  <motion.li
                    key={edu.school}
                    className={`edu-item${edu.current ? ' is-current' : ''}`}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="edu-dot" aria-hidden="true" />
                    <div className="edu-content">
                      <p className="edu-period">{edu.period}</p>
                      <p className="edu-school">{edu.school}</p>
                      <p className="edu-detail">{edu.detail}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>

          {/* KANAN: SKILLS + EXPERIENCE */}
          <div className="skills-col" id="skills">
            <div className="skills-block">
              <h3 className="block-title">
                <Tri dir="right" />
                SKILLS
              </h3>

              <ul className="skills-grid" aria-label="Daftar keahlian teknologi Richou">
                {SKILLS.map((skill) => (
                  <li key={skill.name}>
                    <button
                      type="button"
                      className="skill-tile"
                      title={`Klik untuk lihat project ${skill.name}`}
                      onClick={() => onSelectSkillFilter(skill.filter)}
                    >
                      <span className="skill-icon-box">
                        <span
                          className="skill-brand"
                          style={{ background: skill.bg }}
                          aria-hidden="true"
                        />
                        {skill.icon}
                      </span>
                      <span className="skill-label">{skill.name}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="skills-extra">
                {EXTRA_TOOLS.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>

            <div className="experience-block">
              <h3 className="block-title">
                <Tri dir="right" />
                EXPERIENCE
              </h3>
              {EXPERIENCES.map((exp) => (
                <article key={exp.role} className="exp-item">
                  <p className="exp-period">{exp.period}</p>
                  <p className="exp-role">{exp.role}</p>
                  <p className="exp-place">{exp.place}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
