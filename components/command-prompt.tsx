'use client';
import { useEffect, useRef, useState } from 'react';
import { skills, desktopLinks } from '@/config/portfolio';
import { useDesktopSettings } from './desktop-settings';
import { launch, useExtras } from './desktop-extras';

const root = 'C:\\Users\\Manav';
const help = `DIR         List folders or projects
CD          Change folder (cd Projects, cd Pictures, cd ..)
WHOAMI      Display current user
SKILLS      Show Manav's skills
PROJECTS    List software projects
CONTACT     Show contact links
DATE TIME   Show the local date or time
VER         Show OS version
ECHO        Display text
CLS         Clear the screen
START       Open notepad, gallery, snake, music or personalize
CLIPPY      Ask for help
BADGES      View achievements
BSOD        Simulate a blue screen for six seconds
EXIT        Close Command Prompt`;
export function CommandPrompt({
  onClose,
  active,
}: {
  onClose: () => void;
  active: boolean;
}) {
  const { settings } = useDesktopSettings();
  const { unlock, crash, ask } = useExtras();
  const [folder, setFolder] = useState('');
  const [text, setText] = useState('');
  const [log, setLog] = useState(
    'Manav OS [Version 6.1.7601]\nType HELP for a list of commands.\n\n',
  );
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (active) {
      unlock('prompt');
      input.current?.focus();
    }
  }, [active, unlock]);
  useEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
  }, [log]);
  const prompt = root + (folder ? '\\' + folder : '') + '>';
  const projects = settings.softwareProjects.map((p) => p.title).join('\n');
  function execute() {
    const line = text.trim();
    const [cmd, ...args] = line.toLowerCase().split(/\s+/);
    const arg = args.join(' ');
    let result = '';
    if (line) history.current = [...history.current.slice(-79), line];
    cursor.current = history.current.length;
    setText('');
    switch (cmd) {
      case '':
        break;
      case 'help':
      case '/?':
        result = help;
        break;
      case 'cls':
        setLog('');
        return;
      case 'echo':
        result = line.slice(5);
        break;
      case 'exit':
        onClose();
        return;
      case 'whoami':
        result = 'MANAV-OS\\Manav Bhavin Soni';
        break;
      case 'winver':
      case 'ver':
        result = 'Manav OS Ultimate [Version 6.1.7601] Service Pack 1';
        break;
      case 'date':
        result = new Date().toLocaleDateString();
        break;
      case 'time':
        result = new Date().toLocaleTimeString();
        break;
      case 'contact':
      case 'hireme':
        result = desktopLinks
          .map((l) => l.label + '  ' + l.href.replace('mailto:', ''))
          .join('\n');
        break;
      case 'skills':
        result = skills.map((s) => s.label + '  ' + s.detail).join('\n');
        break;
      case 'projects':
        result = projects;
        break;
      case 'dir':
        result =
          folder === 'Projects'
            ? projects
            : folder === 'Pictures'
              ? settings.designProjects.map((p) => p.title).join('\n')
              : '<DIR>    Projects\n<DIR>    Pictures';
        break;
      case 'cd':
      case 'cd..':
        if (cmd === 'cd..' || arg === '..' || arg === '\\') setFolder('');
        else if (!arg) result = prompt.slice(0, -1);
        else if (['projects', 'pictures'].includes(arg))
          setFolder(arg[0].toUpperCase() + arg.slice(1));
        else result = 'The system cannot find the path specified.';
        break;
      case 'start':
        if (
          ['notepad', 'gallery', 'snake', 'music', 'personalize'].includes(arg)
        )
          launch(arg);
        else result = 'Type HELP to see available apps.';
        break;
      case 'badges':
        launch('badges');
        break;
      case 'clippy':
        ask();
        break;
      case 'bsod':
        crash();
        result = 'Recovered from TOO_MANY_SIDE_PROJECTS.';
        break;
      case 'sudo':
        result = 'Nice try. This is Windows.';
        break;
      default:
        result =
          "'" + cmd + "' is not recognized as an internal or external command.";
    }
    setLog((prev) =>
      (prev + prompt + text + '\n' + (result ? result + '\n\n' : '')).slice(
        -32000,
      ),
    );
  }
  return (
    <div
      className="prompt-screen has-scrollbar"
      ref={screen}
      onPointerUp={() => {
        if (!window.getSelection()?.toString()) input.current?.focus();
      }}
    >
      <div role="log">{log}</div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          execute();
        }}
      >
        <label htmlFor="command">{prompt}</label>
        <input
          id="command"
          ref={input}
          aria-label="Command"
          value={text}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
              e.preventDefault();
              cursor.current = Math.max(
                0,
                Math.min(
                  history.current.length,
                  cursor.current + (e.key === 'ArrowUp' ? -1 : 1),
                ),
              );
              setText(history.current[cursor.current] || '');
            }
          }}
        />
      </form>
    </div>
  );
}
