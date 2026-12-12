import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData.jsx';
import { MaskReveal, RegMarks } from './Decor.jsx';

const EASE = [0.22, 1, 0.36, 1];
const TONES = ['light', 'dark', 'red'];

const FILTERS = [
  { id: 'all', label: 'ALL', count: PROJECTS.length },
  { id: 'laravel', label: 'LARAVEL' },
  { id: 'frontend', label: 'HTML / CSS / JS' },
  { id: 'python', label: 'PYTHON' },
];

export default function ProjectsSection({
  activeFilter,
  onFilterChange,
  selectedProject,
  onSelectProject,
}) {
  const closeRef = useRef(null);

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  // Modal: kunci scroll, tutup dengan Escape, pindahkan fokus masuk & kembalikan saat ditutup
  useEffect(() => {
    if (!selectedProject) return undefined;
    const lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };
  }, [selectedProject, onSelectProject]);

  return (
    <section className="projects container" id="projects">
      <div className="projects-header">
        <RegMarks xs={[0, 100]} rows={['top']} />

        <p className="projects-eyebrow">SELECTED WORKS &bull; 2025–2026</p>

        <div className="projects-title-wrap">
          <motion.span
            className="pt-bar"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE }}
          />
          <MaskReveal className="projects-title" delay={0.1} amount={0.6}>
            <span className="pt-line">THE STUFF</span>
            <span className="pt-line">I BUILT</span>
          </MaskReveal>
        </div>

        <p className="projects-subtitle">
          Kumpulan project pilihan yang saya bangun menggunakan HTML, CSS, JavaScript, React,
          Laravel, dan Python. Klik kartu project untuk melihat detailnya.
        </p>

        <div className="filter-bar" role="group" aria-label="Filter kategori project">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isActive}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => onFilterChange(f.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterBg"
                    className="filter-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="filter-label-text">{f.label}</span>
                {f.count && <span className="filter-count">{f.count}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid kartu poster: hitam, putih, merah — sedikit miring seperti kartu di roda */}
      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project) => {
            const tone = TONES[PROJECTS.indexOf(project) % TONES.length];
            return (
              <motion.article
                key={project.id}
                layout
                className={`project-card tone-${tone}`}
                tabIndex={0}
                role="button"
                aria-label={`Lihat detail project ${project.title}`}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: project.tilt * 0.5 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                whileHover={{
                  rotate: 0,
                  y: -10,
                  transition: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                whileTap={{ scale: 0.985 }}
              >
                <div className="pcard-top">
                  <span>{project.categoryLabel}</span>
                  <span>{project.year}</span>
                </div>
                <div className="pcard-frame">{project.preview}</div>
                <h3 className="pcard-title">{project.title}</h3>
                <p className="pcard-summary">{project.summary}</p>
                <div className="pcard-foot">
                  <div className="pcard-tags">
                    {project.stack.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="pcard-more">DETAIL →</span>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Modal detail project */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) onSelectProject(null);
            }}
          >
            <motion.div
              className="modal-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modalTitle"
              initial={{ opacity: 0, y: 28, scale: 0.94, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            >
              <button
                ref={closeRef}
                className="modal-close"
                type="button"
                aria-label="Tutup detail project"
                onClick={() => onSelectProject(null)}
              >
                <X size={18} />
              </button>

              <div className="modal-preview">{selectedProject.preview}</div>

              <div className="modal-meta">
                <span className="modal-cat">{selectedProject.categoryLabel}</span>
                <span className="modal-year">{selectedProject.year}</span>
              </div>
              <h3 className="modal-title" id="modalTitle">
                {selectedProject.title}
              </h3>
              <p className="modal-desc">{selectedProject.description}</p>

              <ul className="modal-features">
                {selectedProject.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <div className="modal-stack">
                {selectedProject.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="modal-actions">
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-btn primary"
                >
                  <span>Live Preview</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-btn secondary"
                >
                  <Github size={14} />
                  <span>Source Code</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
