import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  IconArrowUp,
  IconBrandWhatsapp,
  IconMail,
  IconPencil,
  IconRefresh,
  IconX,
} from '@tabler/icons-react';
import { useAssistant } from './assistantContext';
import { SLOTS, SLOT_ORDER, answerLabel, emailLink, whatsappLink } from '@/lib/assistant';
import { useLang, useT } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';
import '@/styles/assistant.css';

const EASE = [0.16, 1, 0.3, 1];

const Mark = ({ busy }) => (
  <span className={`asst-mark ${busy ? 'is-busy' : ''}`} aria-hidden="true">
    <span>&gt;</span>
    <i />
  </span>
);

const Summary = ({ answers, onEdit }) => {
  const { lang } = useLang();
  const t = useT();
  return (
    <div className="asst-sum">
      <dl>
        {SLOT_ORDER.map(slot => (
          <div key={slot} className="asst-sum__row">
            <dt>{t(SLOTS[slot].label)}</dt>
            <dd>{answerLabel(slot, answers[slot], lang)}</dd>
            <button
              type="button"
              onClick={() => onEdit(slot)}
              aria-label={`${t(copy.assistant.edit)}: ${t(SLOTS[slot].label)}`}
            >
              <IconPencil size={15} />
            </button>
          </div>
        ))}
      </dl>
    </div>
  );
};

const Assistant = () => {
  const { open, setOpen, messages, typing, chat, send, reset, edit, openAssistant } =
    useAssistant();
  const { lang } = useLang();
  const t = useT();
  const reduced = useReducedMotion();
  const [draft, setDraft] = useState('');
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const wasOpen = useRef(false);

  const done = chat.step === 'done';
  const slot = SLOTS[chat.step];
  const options = !typing && slot?.options;

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTo({ top: log.scrollHeight, behavior: reduced ? 'auto' : 'smooth' });
  }, [messages, typing, chat, open, reduced]);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) launcherRef.current?.focus({ preventScroll: true });
      wasOpen.current = false;
      return undefined;
    }
    wasOpen.current = true;
    // No toque, focar abriria o teclado por cima da primeira mensagem.
    if (window.matchMedia('(pointer: fine)').matches)
      inputRef.current?.focus({ preventScroll: true });
    const onKey = e => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const submit = e => {
    e.preventDefault();
    if (!draft.trim() || typing) return;
    send(draft);
    setDraft('');
  };

  return (
    <>
      {!open && (
        <a
          className="wa-float"
          href={whatsappLink({}, lang)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t(copy.assistant.direct)}
          title={t(copy.assistant.direct)}
        >
          <IconBrandWhatsapp size={30} />
        </a>
      )}

      {!open && (
        <button
          ref={launcherRef}
          type="button"
          className="asst-launch"
          onClick={() => openAssistant()}
        >
          <Mark />
          <span>{t(copy.assistant.launch)}</span>
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.section
            className="asst"
            role="dialog"
            aria-label={t(copy.assistant.title)}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <header className="asst__head">
              <Mark busy={typing} />
              <div>
                <p className="asst__title">{t(copy.assistant.title)}</p>
                <p className="asst__sub">{t(copy.assistant.subtitle)}</p>
              </div>
              <button type="button" onClick={reset} aria-label={t(copy.assistant.restart)}>
                <IconRefresh size={18} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t(copy.assistant.close)}
              >
                <IconX size={20} />
              </button>
            </header>

            {!(done || chat.handoff) && (
              <a
                className="asst__direct"
                href={whatsappLink(chat.answers, lang)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandWhatsapp size={18} />
                {t(copy.assistant.direct)}
              </a>
            )}

            <div
              className="asst__log"
              ref={logRef}
              role="log"
              aria-live="polite"
              data-lenis-prevent
            >
              {messages.map(({ id, from, text }) => (
                <motion.p
                  key={id}
                  className={`asst__msg asst__msg--${from}`}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {text}
                </motion.p>
              ))}
              {typing && (
                <p className="asst__typing" aria-label={t(copy.assistant.typing)}>
                  <i />
                  <i />
                  <i />
                </p>
              )}
              {options && (
                <div className="asst__options">
                  {options.map(option => (
                    <button key={option.id} type="button" onClick={() => send(t(option.label))}>
                      {t(option.label)}
                    </button>
                  ))}
                </div>
              )}
              {done && !typing && <Summary answers={chat.answers} onEdit={edit} />}
              {(done || chat.handoff) && !typing && (
                <div className="asst__send">
                  <a
                    className="btn btn--primary"
                    href={whatsappLink(chat.answers, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconBrandWhatsapp size={19} />
                    <span>{t(copy.assistant.whatsapp)}</span>
                  </a>
                  <a className="btn btn--ghost" href={emailLink(chat.answers, lang)}>
                    <IconMail size={18} />
                    <span>{t(copy.assistant.email)}</span>
                  </a>
                </div>
              )}
            </div>

            <form className="asst__form" onSubmit={submit}>
              <input
                ref={inputRef}
                value={draft}
                onChange={e => setDraft(e.target.value)}
                placeholder={t(slot?.hint ?? copy.assistant.placeholder)}
                aria-label={t(copy.assistant.input)}
                maxLength={600}
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={!draft.trim() || typing}
                aria-label={t(copy.assistant.send)}
              >
                <IconArrowUp size={19} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

export default Assistant;
