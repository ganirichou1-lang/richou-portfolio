import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { MaskReveal, RegMarks } from './Decor.jsx';

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/richouank_baik/',
    Icon: Instagram,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/ganirichou1-lang',
    Icon: Github,
  },
  {
    label: 'Email',
    href: 'mailto:ganirichou1@gmail.com',
    Icon: Mail,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/richouganteng/',
    Icon: Linkedin,
  },
];

export default function ContactFooter() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const sender = form.name.trim() || 'Teman';
    const subject = encodeURIComponent(`Pesan Portofolio dari ${sender}`);
    const body = encodeURIComponent(
      `Halo Richou,\n\nNama: ${sender}\nEmail: ${form.email.trim()}\n\nPesan:\n${form.message.trim()}`
    );
    window.location.href = `mailto:ganirichou1@gmail.com?subject=${subject}&body=${body}`;
    setStatus(`Membuka aplikasi email menuju ganirichou1@gmail.com — terima kasih, ${sender}!`);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 6000);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner container">
        <div className="contact-frame">
          <RegMarks xs={[0, 100]} rows={['top']} />

          <div className="contact-grid">
            {/* Kiri: ajakan + tautan sosial */}
            <div className="contact-copy">
              <p className="contact-kicker">OPEN FOR COLLABORATION</p>

              <MaskReveal className="contact-title" amount={0.5}>
                LET&apos;S BUILD
                <br />
                SOMETHING
                <br />
                <span className="accent-red">COOL.</span>
              </MaskReveal>

              <p className="contact-desc">
                Punya ide website, project kolaborasi sekolah, atau butuh bantuan pengembangan web
                dengan React, Laravel, maupun Python? Yuk ngobrol!
              </p>

              <div className="social-links">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="social-link"
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Kanan: kartu form abu-abu dengan tab merah */}
            <motion.div
              className="form-card"
              initial={{ opacity: 0, y: 36, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 170, damping: 20 }}
            >
              <span className="form-card-bar" aria-hidden="true" />
              <h3 className="form-title">KIRIM PESAN SINGKAT</h3>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="field">
                  <label htmlFor="senderName">Nama Kamu</label>
                  <input
                    id="senderName"
                    type="text"
                    placeholder="Misal: Budi Santoso"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="senderEmail">Email</label>
                  <input
                    id="senderEmail"
                    type="email"
                    placeholder="nama@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="senderMsg">Pesan</label>
                  <textarea
                    id="senderMsg"
                    rows={3}
                    placeholder="Ceritakan project atau pertanyaanmu..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn-submit">
                  <span>KIRIM PESAN</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>

                <AnimatePresence>
                  {status && (
                    <motion.p
                      className="form-status"
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                    >
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>{status}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        </div>

        <footer className="site-footer">
          <div className="footer-left">
            <strong>RICHOU ALBERTO GANI</strong> &bull; SMK WIKRAMA BOGOR &bull; 2026
          </div>
          <div className="footer-symbols" aria-hidden="true">
            <span>✸</span>
            <span>✦</span>
            <span>♣</span>
          </div>
          <a href="#top" className="back-top">
            BACK TO TOP ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
