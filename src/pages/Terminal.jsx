import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/components/game/gameContext';
import { useGetProjects } from '@/hooks/useGetProjects';
import { SKILLS } from '@/data/skills';
import { BIO, PERSON, ROLE, STATS } from '@/data/profile';
import { useLang } from '@/i18n/LanguageContext';
import { copy } from '@/i18n/copy';

const BANNER = [
  ' ██████╗██████╗ ',
  '██╔════╝██╔══██╗',
  '██║     ██████╔╝',
  '██║     ██╔══██╗',
  '╚██████╗██████╔╝',
  ' ╚═════╝╚═════╝ ',
];

const Terminal = () => {
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histPos, setHistPos] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const navigate = useNavigate();
  const { start: startGame } = useGame();
  const { projects } = useGetProjects();
  const { lang } = useLang();
  const tr = copy.terminal;

  const print = (rows, cls) =>
    setLines(l => [...l, ...rows.map(text => ({ text, cls, id: Math.random() }))]);

  useEffect(() => {
    setLines([
      ...BANNER.map(text => ({ text, cls: 'banner', id: Math.random() })),
      ...['', tr.welcome[lang]].map(text => ({
        text,
        cls: '',
        id: Math.random(),
      })),
      ...[tr.hint[lang], ''].map(text => ({
        text,
        cls: 'dim',
        id: Math.random(),
      })),
    ]);
  }, [lang, tr.welcome, tr.hint]);

  // Keep scrolled to the latest output.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const commands = {
    help: () => print(tr.help.map(([c, d]) => `  ${c.padEnd(12)} ${d[lang]}`), ''),
    about: () =>
      print(
        [
          `${PERSON.shortName} — ${ROLE[lang]}.`,
          BIO[lang][0],
          `${STATS[0].value} · ${STATS[1].value} · ${STATS[2].value}.`,
        ],
        ''
      ),
    whoami: () => print([tr.whoami[lang]], ''),
    projects: () => {
      const featured = projects.filter(p => p.featured);
      print([tr.featured[lang], ''], '');
      print(
        featured.map(p => `  ${p.id.padEnd(24)} ${p.title}`),
        'cyan'
      );
      print(['', `… ${projects.length - featured.length} ${tr.more[lang]}`], 'dim');
    },
    skills: () =>
      print(
        SKILLS.map(s => `  ${s.name.padEnd(22)} ${'█'.repeat(Math.round(s.level / 10))} ${s.level}%`),
        'cyan'
      ),
    contact: () =>
      print(
        [
          `  email     ${PERSON.email}`,
          `  whatsapp  ${PERSON.whatsappUrl}`,
          `  github    ${PERSON.github}`,
          `  linkedin  ${PERSON.linkedin}`,
        ],
        ''
      ),
    resume: () => {
      const a = document.createElement('a');
      a.href = PERSON.cvPath;
      a.download = PERSON.cvFile;
      a.click();
      print([tr.downloading[lang]], 'amber');
    },
    play: () => {
      print([tr.fueling[lang]], 'amber');
      startGame();
    },
    neofetch: () =>
      print(
        [
          `  host      ${tr.host[lang]}`,
          '  stack     React · Vite · Three.js · GSAP',
          `  who       ${PERSON.shortName}`,
          '  focus     React Native · React · Next.js',
        ],
        'cyan'
      ),
    clear: () => setLines([]),
  };

  const run = raw => {
    const cmd = raw.trim();
    if (!cmd) return;
    print([`$ ${cmd}`], 'prompt');
    const [name, ...args] = cmd.toLowerCase().split(/\s+/);

    if (name === 'sudo' && args.join(' ') === 'hire-me') {
      print([tr.granted[lang], tr.openingContact[lang]], 'amber');
      setTimeout(() => navigate('/contact'), 900);
    } else if (name === 'open' && args[0]) {
      const p = projects.find(x => x.id === args[0]);
      if (p) {
        print([`${tr.opening[lang]} ${p.title} …`], 'amber');
        setTimeout(() => navigate(`/projects?project=${p.id}`), 500);
      } else {
        print([`open: '${args[0]}' — ${tr.notFound[lang]}`], 'err');
      }
    } else if (name === 'exit') {
      print([tr.leaving[lang]], 'dim');
      setTimeout(() => navigate('/'), 700);
    } else if (commands[name]) {
      commands[name]();
    } else {
      print([`${tr.unknown[lang]}: ${name}`], 'err');
    }
  };

  const onKeyDown = e => {
    if (e.key === 'Enter') {
      run(input);
      if (input.trim()) {
        setHistory(h => [input, ...h]);
        setHistPos(-1);
      }
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(histPos + 1, history.length - 1);
      if (history[next]) {
        setHistPos(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = histPos - 1;
      setHistPos(next);
      setInput(next < 0 ? '' : history[next]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const names = [...Object.keys(commands), 'sudo', 'open', 'exit'];
      const match = names.find(n => n.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <section className="termpage">
      <div className="container">
        <div className="termpage__win glass" onClick={() => inputRef.current?.focus()}>
          <div className="termpage__bar">
            <span className="termpage__dot termpage__dot--r" />
            <span className="termpage__dot termpage__dot--y" />
            <span className="termpage__dot termpage__dot--g" />
            <span className="termpage__title">{tr.title[lang]}</span>
          </div>
          <div className="termpage__body" ref={bodyRef}>
            {lines.map(l => (
              <pre key={l.id} className={`termpage__line is-${l.cls || 'plain'}`}>
                {l.text || ' '}
              </pre>
            ))}
            <div className="termpage__inputrow">
              <span className="termpage__prompt">$</span>
              <input
                ref={inputRef}
                className="termpage__input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                autoFocus
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                aria-label="Terminal input"
              />
            </div>
          </div>
        </div>
        <p className="termpage__hint" data-reveal>
          Tab autocompletes · ↑↓ history · try <code>sudo hire-me</code>
        </p>
      </div>

      <style>{`
        .termpage {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-block: 8rem 4rem;
        }
        .termpage__win {
          border-radius: 16px;
          overflow: hidden;
          font-family: var(--font-mono);
          box-shadow: 0 40px 110px -40px rgba(0, 0, 0, 0.9), 0 0 70px rgba(255, 138, 61, 0.05);
          cursor: text;
        }
        .termpage__bar {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.7rem 1rem;
          border-bottom: 1px solid var(--line);
          background: rgba(255, 255, 255, 0.02);
        }
        .termpage__dot { width: 12px; height: 12px; border-radius: 50%; }
        .termpage__dot--r { background: #ff5f57; }
        .termpage__dot--y { background: #febc2e; }
        .termpage__dot--g { background: #28c840; }
        .termpage__title {
          margin-left: 0.6rem;
          font-size: 0.74rem;
          color: var(--ink-mute);
          letter-spacing: 0.04em;
        }
        .termpage__body {
          height: min(58vh, 560px);
          overflow-y: auto;
          padding: 1.2rem 1.3rem;
          font-size: 0.86rem;
          line-height: 1.75;
          overscroll-behavior: contain;
        }
        .termpage__line {
          margin: 0;
          white-space: pre-wrap;
          word-break: break-word;
          color: var(--ink-dim);
          font-family: inherit;
        }
        .termpage__line.is-banner { color: var(--cyan); line-height: 1.25; font-size: 0.72rem; }
        .termpage__line.is-prompt { color: var(--ink); }
        .termpage__line.is-cyan { color: var(--cyan); }
        .termpage__line.is-amber { color: var(--amber); }
        .termpage__line.is-dim { color: var(--ink-mute); }
        .termpage__line.is-err { color: #ff7b72; }
        .termpage__inputrow {
          display: flex;
          align-items: center;
          gap: 0.55rem;
        }
        .termpage__prompt { color: var(--amber); }
        .termpage__input {
          flex: 1;
          background: none;
          border: none;
          outline: none;
          color: var(--ink);
          font-family: inherit;
          font-size: inherit;
          caret-color: var(--cyan);
        }
        .termpage__hint {
          margin-top: 1rem;
          text-align: center;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--ink-mute);
        }
        .termpage__hint code { color: var(--amber); }
        @media (max-width: 640px) {
          .termpage__line.is-banner { font-size: 0.5rem; }
        }
      `}</style>
    </section>
  );
};

export default Terminal;
