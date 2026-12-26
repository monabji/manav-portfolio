'use client';
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import { publicPath } from '@/lib/public-path';
import { windows7Icons } from '@/config/portfolio';
import { useDesktopSettings } from './desktop-settings';

export const systemTools = [
  {
    id: 'cmd',
    label: 'Command Prompt',
    icon: publicPath('/aero/prompt.svg'),
    description: 'cmd · Manav OS terminal',
  },
  {
    id: 'personalize',
    label: 'Personalization',
    icon: publicPath('/win7/theme/apps/control-center.png'),
    description: 'Change your desktop theme',
  },
  {
    id: 'badges',
    label: 'Achievements',
    icon: publicPath('/win7/selected/favorites-48.png'),
    description: 'Your discoveries in Manav OS',
  },
  {
    id: 'clip',
    label: 'Clippy',
    icon: publicPath('/aero/clip.svg'),
    description: 'Ask your desktop assistant',
  },
];
export function launch(id: string) {
  window.dispatchEvent(new CustomEvent('manav:open-utility', { detail: id }));
}
const themes = [
  {
    label: 'Windows 7',
    image: '/crystal/windows-7-wallpaper.jpg',
    tint: '#99c9ff',
  },
  { label: 'Breeze', image: '/aero/breeze.svg', tint: '#9edeb4' },
  { label: 'Bliss', image: '/wallpapers/bliss-xp.png', tint: '#8fb5fb' },
  { label: 'Midnight', image: '/work/game-map.webp', tint: '#aba4e7' },
];
const badges = {
  prompt: ['IT Department', 'Open Command Prompt.', systemTools[0].icon],
  clip: ['Office Hours', 'Ask Clippy for a tip.', systemTools[3].icon],
  theme: [
    'Interior Designer',
    'Change your desktop theme.',
    systemTools[1].icon,
  ],
  bliss: ['Back to XP', 'Try the Bliss wallpaper.', windows7Icons.home],
  explorer: [
    'Curious Explorer',
    'Open five different projects.',
    windows7Icons.projects,
  ],
  artist: [
    'Gallery Visit',
    'Open a piece from the 3D showcase.',
    windows7Icons.blender,
  ],
  crash: [
    'Back in Blue',
    'Find the blue screen in Command Prompt.',
    publicPath('/win7/selected/computer-48.png'),
  ],
};
type Badge = keyof typeof badges;
type Extras = {
  theme: number;
  setTheme: (index: number) => void;
  startup: boolean;
  setStartup: (value: boolean) => void;
  earned: Badge[];
  unlock: (id: Badge) => void;
  visit: (name: string) => void;
  crash: () => void;
  ask: () => void;
};
const Context = createContext<Extras | null>(null);
export function useExtras() {
  return useContext(Context)!;
}
function read(key: string) {
  try {
    return localStorage.getItem('manav-' + key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem('manav-' + key, value);
  } catch {
    /* Preferences stay in memory. */
  }
}
function list(key: string): string[] {
  try {
    const data = JSON.parse(read(key) || '[]');
    return Array.isArray(data) ? data.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function DesktopExtras({ children }: { children: ReactNode }) {
  const [theme, change] = useState(0);
  const [startup, setShowWelcome] = useState(true);
  const [earned, save] = useState<Badge[]>([]);
  const [queue, notify] = useState<Badge[]>([]);
  const [blue, crash] = useState(false);
  const [tip, setTip] = useState(-1);
  const visited = useRef(new Set<string>());
  const found = useRef(new Set<Badge>());
  const initialPath = useRef(usePathname());
  useEffect(() => {
    const current = Number(read('theme'));
    if (themes[current]) change(current);
    if (read('welcome') === 'off') {
      setShowWelcome(false);
      if (initialPath.current === '/')
        window.dispatchEvent(new Event('manav:minimize-route'));
    }
    visited.current = new Set(list('visited'));
    found.current = new Set(
      list('badges').filter((id): id is Badge => Object.hasOwn(badges, id)),
    );
    save([...found.current]);
  }, []);
  const unlock = useCallback((id: Badge) => {
    if (found.current.has(id)) return;
    found.current.add(id);
    const next = [...found.current];
    write('badges', JSON.stringify(next));
    save(next);
    notify((items) => [...items, id]);
  }, []);
  const visit = useCallback(
    (name: string) => {
      visited.current.add(name);
      write('visited', JSON.stringify([...visited.current]));
      if (visited.current.size >= 5) unlock('explorer');
    },
    [unlock],
  );
  const first = queue[0];
  useEffect(() => {
    if (!first || blue) return;
    const timer = setTimeout(() => notify((q) => q.slice(1)), 3600);
    return () => clearTimeout(timer);
  }, [first, blue]);
  const ask = () => {
    setTip(0);
    unlock('clip');
  };
  return (
    <Context.Provider
      value={{
        theme,
        setTheme: (index) => {
          if (index !== theme) unlock('theme');
          if (index === 2) unlock('bliss');
          change(index);
          write('theme', String(index));
        },
        startup,
        setStartup: (value) => {
          setShowWelcome(value);
          write('welcome', value ? 'on' : 'off');
        },
        earned,
        unlock,
        visit,
        crash: () => {
          crash(true);
          unlock('crash');
        },
        ask,
      }}
    >
      {children}
      {first && !blue && (
        <output className="discovery">
          <button
            onClick={() => {
              notify((q) => q.slice(1));
              launch('badges');
            }}
          >
            <img src={badges[first][2]} alt="" />
            <span>
              Achievement unlocked<strong>{badges[first][0]}</strong>
            </span>
          </button>
          <button
            aria-label="Dismiss achievement"
            onClick={() => notify((q) => q.slice(1))}
          >
            ×
          </button>
        </output>
      )}
      {tip >= 0 && (
        <aside className="clip-help">
          <button aria-label="Hide Clippy" onClick={() => setTip(-1)}>
            ×
          </button>
          <p>{tips[tip]}</p>
          <button onClick={() => setTip((i) => (i + 1) % tips.length)}>
            Next tip
          </button>
          <button
            onClick={() => {
              setTip(-1);
              launch('cmd');
            }}
          >
            Open cmd
          </button>
          <img src={systemTools[3].icon} alt="Clippy" />
        </aside>
      )}
      {blue && <BlueScreen onRecover={() => crash(false)} />}
    </Context.Provider>
  );
}
const tips = [
  'It looks like you’re exploring Manav OS. Try typing help in Command Prompt.',
  'Right-click a project and choose Properties to see what Manav built it with.',
  'Missing the old green hill? Look for Bliss in Personalization.',
  'Type bsod in Command Prompt for a harmless crash. Esc brings you right back.',
  'Try the little strip at the far right of the taskbar. Click twice to get your windows back.',
];
function BlueScreen({ onRecover }: { onRecover: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const timer = setTimeout(() => dialog.close(), 6000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <dialog
      ref={ref}
      className="blue-screen"
      aria-label="Simulated Manav OS blue screen"
      onClose={onRecover}
      onCancel={(e) => e.stopPropagation()}
    >
      <p>
        A problem has been detected and Manav OS has been shut down to prevent
        damage to your portfolio.
      </p>
      <p>TOO_MANY_SIDE_PROJECTS</p>
      <p>
        If this is the first time you’ve seen this stop error screen, close a
        few tabs. If this screen appears again, try finishing a project before
        starting another one.
      </p>
      <p>
        Technical information:
        <br />
        <br />
        *** STOP: 0x00000CAF (0xC0FFEE, 0x00000007, 0x00000000)
      </p>
      <p>
        Collecting data for crash dump …<br />
        Dumping physical memory to disk: just kidding.
      </p>
      <button onClick={() => ref.current?.close()}>
        Manav OS simulation · Press Esc or tap to return
      </button>
    </dialog>
  );
}
export function wallpaper(index: number, custom: string) {
  return index === 0 && custom ? custom : publicPath(themes[index].image);
}
export function glassTint(index: number) {
  return themes[index].tint;
}
export function Personalization() {
  const { theme, setTheme } = useExtras();
  const { settings } = useDesktopSettings();
  return (
    <div className="control-panel has-scrollbar">
      <h2>Change the visuals on your desktop</h2>
      <p>Select a theme to change your desktop background and window color.</p>
      <h3>Aero Themes ({themes.length})</h3>
      <div className="theme-list">
        {themes.map((item, i) => (
          <button
            key={item.label}
            aria-pressed={i === theme}
            onClick={() => setTheme(i)}
          >
            <img src={wallpaper(i, settings.wallpaper)} alt="" />
            <i style={{ backgroundColor: item.tint }} />
            {item.label}
          </button>
        ))}
      </div>
      <p>Current theme · {themes[theme].label}</p>
    </div>
  );
}
export function Achievements() {
  const { earned } = useExtras();
  return (
    <div className="control-panel has-scrollbar">
      <h2>Achievements</h2>
      <p>
        {earned.length} of {Object.keys(badges).length} unlocked on this device
      </p>
      <ul>
        {Object.entries(badges).map(([id, [name, hint, icon]]) => (
          <li key={id} className={earned.includes(id as Badge) ? 'earned' : ''}>
            <img src={icon} alt="" />
            <div>
              <strong>{name}</strong>
              <p>{hint}</p>
            </div>
            <small>
              {earned.includes(id as Badge) ? 'Unlocked' : 'Locked'}
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
}
