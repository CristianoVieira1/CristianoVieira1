import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IconMail,
  IconMapPin,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconArrowUpRight,
  IconCheck,
  IconLoader2,
} from '@tabler/icons-react';
import Magnetic from '@/components/core/Magnetic';
import { useUIMode } from '@/components/core/uiModeContext';
import { useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';
import { PERSON } from '@/data/profile';

const Contact = () => {
  const { client } = useUIMode();
  const t = useT();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const details = [
    { icon: IconMail, label: t(copy.contact.email), value: PERSON.email, href: `mailto:${PERSON.email}` },
    { icon: IconBrandWhatsapp, label: t(copy.contact.whatsapp), value: PERSON.phoneDisplay, href: PERSON.whatsappUrl },
    { icon: IconMapPin, label: t(copy.contact.based), value: t(copy.contact.location) },
  ];

  const socials = [
    { icon: IconBrandWhatsapp, label: t(copy.contact.whatsapp), href: PERSON.whatsappUrl },
    { icon: IconBrandGithub, label: 'GitHub', href: PERSON.github },
    { icon: IconBrandLinkedin, label: 'LinkedIn', href: PERSON.linkedin },
  ];

  const update = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    setStatus('sending');
    // No backend — hand off to the user's mail client and show confirmation.
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    const subject = encodeURIComponent(form.subject || `${t(client ? copy.contact.subjectClient : copy.contact.subjectFallback)} — ${form.name}`);
    setTimeout(() => {
      window.location.href = `mailto:${PERSON.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 900);
  };

  return (
    <>
      <div className="aurora" aria-hidden="true" />

      <section className="section container page-top">
        <div className="contact">
          <div className="contact__intro">
            <span className="eyebrow" data-reveal>
              {t(copy.contact.eyebrow)}
            </span>
            <h1 className="page-title display" data-reveal data-reveal-delay={80}>
              {t(copy.contact.titleA)}
              <br />
              <span className="gradient-text">{t(copy.contact.titleB)}</span>
            </h1>
            <p className="contact__lead" data-reveal data-reveal-delay={140}>
              {t(copy.contact.lead)}
            </p>

            <div className="contact__details">
              {details.map(({ icon: Icon, label, value, href }) => (
                <div className="contact__detail" key={label} data-reveal>
                  <span className="contact__detail-icon">
                    <Icon size={20} />
                  </span>
                  <div>
                    <span className="contact__detail-label">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        className="contact__detail-value"
                        {...(href.startsWith('http')
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <span className="contact__detail-value">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact__socials">
              {socials.map(({ icon: Icon, label, href }) => (
                <Magnetic key={label} strength={0.3}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__social"
                  >
                    <Icon size={20} />
                    <span>{label}</span>
                    <IconArrowUpRight size={15} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          <div className="contact__form-wrap glass" data-reveal data-reveal-delay={120}>
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div
                  key="sent"
                  className="contact__success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                >
                  <span className="contact__success-icon">
                    <IconCheck size={34} />
                  </span>
                  <h3>{t(copy.contact.sentTitle)}</h3>
                  <p>{t(copy.contact.sentBody)}</p>
                  <button className="btn btn--ghost" onClick={() => setStatus('idle')}>
                    <span>{t(copy.contact.another)}</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                >
                  <h3 className="contact__form-title">{t(copy.contact.formTitle)}</h3>
                  <div className="field">
                    <label htmlFor="name">{t(copy.contact.name)}</label>
                    <input id="name" name="name" value={form.name} onChange={update} required />
                  </div>
                  <div className="field">
                    <label htmlFor="email">{t(copy.contact.email)}</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={update}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="subject">{t(copy.contact.subject)}</label>
                    <input
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={update}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="message">{t(copy.contact.message)}</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={update}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn--primary btn--lg contact__submit"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <IconLoader2 size={18} className="spin" />
                        <span>{t(copy.contact.sending)}</span>
                      </>
                    ) : (
                      <>
                        <span>{t(copy.contact.send)}</span>
                        <IconArrowUpRight size={18} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <style>{`
        .contact {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(2rem, 6vw, 5rem);
          align-items: start;
        }
        .page-title {
          font-size: clamp(2.6rem, 8vw, 5.5rem);
          letter-spacing: -0.04em;
          line-height: 0.98;
          margin-block: 1rem 1.4rem;
        }
        .contact__lead {
          color: var(--ink-dim);
          font-size: 1.1rem;
          max-width: 42ch;
          margin-bottom: 2.5rem;
        }
        .contact__details {
          display: flex;
          flex-direction: column;
          gap: 1.3rem;
          margin-bottom: 2.2rem;
        }
        .contact__detail {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .contact__detail-icon {
          display: grid;
          place-items: center;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          border: 1px solid var(--line);
          color: var(--cyan);
          flex-shrink: 0;
        }
        .contact__detail-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--ink-mute);
        }
        .contact__detail-value {
          font-size: 1.02rem;
          font-weight: 500;
        }
        a.contact__detail-value:hover {
          color: var(--cyan);
        }
        .contact__socials {
          display: flex;
          gap: 0.8rem;
          flex-wrap: wrap;
        }
        .contact__social {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.7rem 1.1rem;
          border-radius: 99px;
          border: 1px solid var(--line);
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.7s var(--ease-power3-out);
        }
        .contact__social:hover {
          border-color: var(--cyan);
          color: var(--cyan);
        }
        .contact__form-wrap {
          border-radius: var(--radius-lg);
          padding: clamp(1.6rem, 4vw, 2.6rem);
        }
        .contact__form-title {
          font-family: var(--font-display);
          font-size: 1.6rem;
          margin-bottom: 1.6rem;
        }
        .contact__submit {
          width: 100%;
          justify-content: center;
          margin-top: 0.5rem;
        }
        .contact__submit:disabled {
          opacity: 0.7;
          cursor: wait;
        }
        .spin {
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .contact__success {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1rem;
          padding: 2rem 0;
        }
        .contact__success-icon {
          display: grid;
          place-items: center;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--grad-ice);
          color: #07080d;
          box-shadow: var(--glow-cyan);
        }
        .contact__success h3 {
          font-family: var(--font-display);
          font-size: 1.6rem;
        }
        .contact__success p {
          color: var(--ink-dim);
          max-width: 36ch;
        }
        @media (max-width: 880px) {
          .contact { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
};

export default Contact;
