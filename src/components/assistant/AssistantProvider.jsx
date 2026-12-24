import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AssistantContext } from './assistantContext';
import { SLOTS, respond, start } from '@/lib/assistant';
import { pick, useLang } from '@/i18n/LanguageContext';

const EMPTY = { answers: {}, step: null, handoff: false };
const TYPING_MS = 620;

/** Guarda a conversa acima das rotas, para ela sobreviver à navegação. */
export default function AssistantProvider({ children }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [chat, setChat] = useState(EMPTY);
  const chatRef = useRef(EMPTY);
  const timer = useRef(null);
  const nextId = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const message = useCallback((from, text) => ({ id: nextId.current++, from, text }), []);

  const apply = useCallback(
    (result, userText) => {
      const { replies, answers, step, handoff = false } = result;
      chatRef.current = { answers, step, handoff };
      clearTimeout(timer.current);
      if (userText) setMessages(list => [...list, message('user', userText)]);
      setTyping(true);
      timer.current = setTimeout(() => {
        setMessages(list => [...list, ...replies.map(text => message('bot', text))]);
        setChat(chatRef.current);
        setTyping(false);
      }, TYPING_MS);
    },
    [message]
  );

  const send = useCallback(
    text => {
      if (!text.trim()) return;
      const current = chatRef.current.step ? chatRef.current : start({}, lang);
      apply(respond(current, text, lang), text.trim());
    },
    [apply, lang]
  );

  const reset = useCallback(() => {
    setMessages([]);
    apply(start({}, lang));
  }, [apply, lang]);

  /** `text` já entra como mensagem; `preset` responde perguntas de antemão. */
  const openAssistant = useCallback(
    ({ text, preset } = {}) => {
      setOpen(true);
      if (text) {
        send(text);
      } else if (!chatRef.current.step) {
        apply(start(preset, lang));
      } else if (preset) {
        // Nova escolha na página: mantém nome e afins, troca o que foi escolhido.
        const { type, business, need, ...rest } = chatRef.current.answers;
        const kept = chatRef.current.step === 'done' ? rest : { type, business, need, ...rest };
        const merged = Object.fromEntries(
          Object.entries({ ...kept, ...preset }).filter(([, value]) => value)
        );
        apply(start(merged, lang));
      }
    },
    [apply, lang, send]
  );

  const edit = useCallback(
    slot => {
      const answers = { ...chatRef.current.answers };
      delete answers[slot];
      apply({ answers, step: slot, replies: [pick(lang, SLOTS[slot].ask)] });
    },
    [apply, lang]
  );

  const value = useMemo(
    () => ({ open, setOpen, messages, typing, chat, send, reset, edit, openAssistant }),
    [open, messages, typing, chat, send, reset, edit, openAssistant]
  );

  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>;
}
