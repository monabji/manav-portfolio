'use client';

import {
  memo,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  type HTMLAttributes,
} from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  windows7Icons,
  workspaceApps,
  desktopUtilities,
} from '@/config/portfolio';
import { appPath, publicPath } from '@/lib/public-path';
import { useDesktopSettings } from './desktop-settings';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from './ui/dropdown-menu';

// Keep Explorer's navigation art aligned with the Windows 7 desktop theme.
export const explorerIcons = {
  libraries: publicPath('/win7/selected/libraries-16.png'),
  documents: publicPath('/win7/theme/filesystems/folder-documents.png'),
  pictures: publicPath('/win7/theme/filesystems/folder-pictures.png'),
  music: publicPath('/win7/theme/filesystems/folder-music.png'),
  computer: publicPath('/win7/theme/filesystems/computer.png'),
  favorites: publicPath('/win7/theme/filesystems/folder_favorite.png'),
  desktop: publicPath('/win7/theme/filesystems/gnome-fs-desktop.png'),
  folder: publicPath('/win7/theme/filesystems/folder.png'),
  help: publicPath('/win7/theme/apps/gnome-help.png'),
} as const;
export type Breadcrumb = { label: string; href?: string; onClick?: () => void };

export function WindowTitlebar({
  title,
  icon,
  maximized = false,
  onMinimize,
  onMaximize,
  onClose,
  ...props
}: HTMLAttributes<HTMLElement> & {
  title: string;
  icon: string;
  maximized?: boolean;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose: () => void;
}) {
  return (
    <header
      {...props}
      className={`title-bar window-titlebar ${props.className || ''}`}
    >
      <div className="title-bar-text window-title">
        <img
          src={icon}
          alt=""
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = windows7Icons.projects;
          }}
        />
        <span>{title}</span>
      </div>
      <div
        className="title-bar-controls window-controls"
        aria-label={`${title} window controls`}
        onDoubleClick={(event) => event.stopPropagation()}
      >
        {onMinimize && (
          <button
            type="button"
            className="is-minimize"
            aria-label={`Minimize ${title}`}
            title="Minimize"
            onClick={(event) => {
              const frame =
                event.currentTarget.closest<HTMLElement>('.aero-window');
              if (
                !frame ||
                matchMedia('(prefers-reduced-motion: reduce)').matches
              ) {
                onMinimize();
                return;
              }
              const target =
                Array.from(
                  document.querySelectorAll<HTMLElement>(
                    '.taskbar-apps button',
                  ),
                ).find((button) => button.title === title) ??
                document.querySelector('.taskbar-apps a.is-active');
              if (!target) {
                onMinimize();
                return;
              }
              const from = frame.getBoundingClientRect(),
                to = target.getBoundingClientRect();
              const x = to.left + to.width / 2 - from.left - from.width / 2;
              const y = to.top + to.height / 2 - from.top - from.height / 2;
              frame.animate(
                [
                  { opacity: 1, translate: '0 0', scale: 1 },
                  { opacity: 0, translate: x + 'px ' + y + 'px', scale: 0.1 },
                ],
                { duration: 175, easing: 'ease-in' },
              ).onfinish = onMinimize;
            }}
          />
        )}
        {onMaximize && (
          <button
            type="button"
            className={maximized ? 'is-restore' : 'is-maximize'}
            aria-label={`${maximized ? 'Restore' : 'Maximize'} ${title}`}
            title={maximized ? 'Restore' : 'Maximize'}
            onClick={onMaximize}
          />
        )}
        <button
          type="button"
          className="is-close"
          aria-label={`Close ${title}`}
          title="Close"
          onClick={onClose}
        />
      </div>
    </header>
  );
}

type Command = { label: string; action: () => void; icon?: string };
const Menu = memo(function Menu({
  label,
  items,
  arrow = false,
  icon,
}: {
  label: string;
  items: Command[];
  arrow?: boolean;
  icon?: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="explorer-menu-button">
        {icon && <img src={icon} alt="" />}
        {label}
        {arrow && <i className="menu-arrow" />}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="explorer-popup" sideOffset={0}>
        {items.map((item, index) => (
          <DropdownMenuItem
            key={`${item.label}-${index}`}
            className="explorer-menu-item"
            onClick={item.action}
          >
            {item.icon && <img src={item.icon} alt="" />}
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
});

function openUtility(id: string) {
  window.dispatchEvent(new CustomEvent('manav:open-utility', { detail: id }));
}

export function useExplorerHistory() {
  const pathname = usePathname();
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  // Navigation entries survive full page loads. The destination detects whether
  // it was reached by back/forward and moves the cursor instead of adding a duplicate.
  useEffect(() => {
    try {
      const current = window.location.pathname;
      const saved = JSON.parse(
        sessionStorage.getItem('manav-navigation') || '{"paths":[],"index":-1}',
      ) as { paths: string[]; index: number; pending?: number };
      if (saved.pending !== undefined && saved.paths[saved.pending] === current)
        saved.index = saved.pending;
      else if (saved.paths[saved.index] !== current) {
        saved.paths = saved.paths.slice(0, saved.index + 1);
        saved.paths.push(current);
        saved.index = saved.paths.length - 1;
      }
      delete saved.pending;
      sessionStorage.setItem('manav-navigation', JSON.stringify(saved));
      setCanGoBack(saved.index > 0);
      setCanGoForward(saved.index < saved.paths.length - 1);
    } catch {
      setCanGoBack(history.length > 1);
    }
  }, [pathname]);
  return { canGoBack, canGoForward };
}

export function ExplorerChrome({
  title,
  icon,
  breadcrumbs,
  onToggleSidebar,
  commands,
  onOpen,
}: {
  title: string;
  icon?: string;
  breadcrumbs?: Breadcrumb[];
  onToggleSidebar?: () => void;
  commands?: React.ReactNode;
  onOpen?: () => void;
}) {
  const router = useRouter();
  const go = useCallback(
    (href: string) => {
      if (href.startsWith('/') && !href.startsWith('//'))
        router.push(appPath(href));
      else window.location.assign(href);
    },
    [router],
  );
  const {
    settings: { softwareProjects, designProjects, shortcuts },
  } = useDesktopSettings();
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const { canGoBack, canGoForward } = useExplorerHistory();
  const [help, setHelp] = useState(false);
  const searchId = useId();
  const navigateHistory = (direction: number) => {
    try {
      const saved = JSON.parse(
        sessionStorage.getItem('manav-navigation') || '{}',
      );
      const next = saved.index + direction;
      if (saved.paths?.[next]) {
        saved.pending = next;
        sessionStorage.setItem('manav-navigation', JSON.stringify(saved));
        go(saved.paths[next]);
      }
    } catch {
      direction < 0 ? history.back() : history.forward();
    }
  };
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setNotice('Link copied');
    } catch {
      setNotice('Copy the link from your browser address bar.');
    }
    window.setTimeout(() => setNotice(''), 4000);
  };
  const workspaceCommands = useMemo<Command[]>(
    () =>
      workspaceApps.map((app) => ({
        label: app.label,
        action: () => go(app.href),
      })),
    [go],
  );
  const appCommands = useMemo<Command[]>(
    () => [
      ...workspaceApps.map((app) => ({
        label: app.label,
        icon: app.icon,
        action: () => go(app.href),
      })),
      ...desktopUtilities.map((app) => ({
        label: app.label,
        icon: app.icon,
        action: () => openUtility(app.id),
      })),
      ...shortcuts.map((app) => ({
        label: app.label,
        icon: app.icon,
        action: () =>
          app.mode === 'window' ? openUtility(app.id) : go(app.href),
      })),
    ],
    [go, shortcuts],
  );
  const catalog = useMemo(
    () => [
      ...appCommands,
      ...[...softwareProjects, ...designProjects].map((project) => ({
        label: project.title,
        icon: project.icon,
        action: () =>
          go(
            `/projects?project=${encodeURIComponent(project.title.toLowerCase().replaceAll(' ', '-'))}`,
          ),
      })),
    ],
    [appCommands, softwareProjects, designProjects, go],
  );
  const results = query.trim()
    ? catalog
        .filter((item) =>
          item.label.toLowerCase().includes(query.trim().toLowerCase()),
        )
        .slice(0, 7)
    : [];
  const trail = breadcrumbs || [{ label: title }];
  return (
    <div className="explorer-chrome">
      <div className="explorer-navigation">
        <div className="explorer-history">
          <button
            className="navigation-circle"
            type="button"
            aria-label="Back"
            title="Back"
            disabled={!canGoBack}
            onClick={() => navigateHistory(-1)}
          >
            <span>←</span>
          </button>
          <button
            className="navigation-circle"
            type="button"
            aria-label="Forward"
            title="Forward"
            disabled={!canGoForward}
            onClick={() => navigateHistory(1)}
          >
            <span>→</span>
          </button>
          <Menu label="" arrow items={workspaceCommands} />
        </div>
        <nav className="explorer-address" aria-label="Breadcrumb">
          <img src={icon || explorerIcons.libraries} alt="" />
          <Link prefetch={true} href="/">
            Manav OS
          </Link>
          {trail.map((part, index) => (
            <span className="breadcrumb-part" key={`${part.label}-${index}`}>
              <b>›</b>
              {part.href ? (
                <Link href={part.href}>{part.label}</Link>
              ) : part.onClick ? (
                <button type="button" onClick={part.onClick}>
                  {part.label}
                </button>
              ) : (
                <span>{part.label}</span>
              )}
            </span>
          ))}
          <span className="address-spacer" />
          <Menu label="" arrow items={appCommands} />
          <button
            className="explorer-refresh"
            type="button"
            aria-label="Refresh window"
            title="Refresh"
            onClick={() => window.location.reload()}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              width="16"
              height="16"
              fill="none"
            >
              <path
                d="M13.5 5.5A5.75 5.75 0 0 0 3.4 4L2 5.5m0 0V2.75m0 2.75h2.75M2.5 10.5A5.75 5.75 0 0 0 12.6 12L14 10.5m0 0v2.75m0-2.75h-2.75"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </nav>
        <div className="explorer-search">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (results[0]) results[0].action();
            }}
          >
            <input
              id={searchId}
              aria-label={`Search ${title}`}
              type="search"
              placeholder={`Search ${title}`}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setQuery('');
              }}
            />
            <button type="submit" aria-label="Search">
              <span className="search-symbol" />
            </button>
          </form>
          {query && (
            <div className="explorer-search-results">
              {results.length ? (
                results.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setQuery('');
                      item.action();
                    }}
                  >
                    <img src={item.icon} alt="" />
                    {item.label}
                  </button>
                ))
              ) : (
                <p>No matching items</p>
              )}
            </div>
          )}
        </div>
      </div>
      <nav className="explorer-menubar" aria-label={`${title} menu`}>
        <Menu label="File" items={appCommands} />
        <Menu
          label="Edit"
          items={[
            { label: 'Copy page link', action: () => void copyLink() },
            { label: 'Open Notepad', action: () => openUtility('notepad') },
          ]}
        />
        <Menu
          label="View"
          items={[
            ...(onToggleSidebar
              ? [
                  {
                    label: 'Show / hide navigation pane',
                    action: onToggleSidebar,
                  },
                ]
              : []),
            { label: 'Refresh', action: () => window.location.reload() },
            { label: 'Pictures library', action: () => openUtility('gallery') },
          ]}
        />
        <Menu
          label="Tools"
          items={[
            { label: 'Music player', action: () => openUtility('music') },
          ]}
        />
        <Menu
          label="Help"
          items={[
            {
              label: 'Using Manav OS',
              action: () => setHelp((value) => !value),
            },
          ]}
        />
      </nav>
      <div className="explorer-library-band">
        <span>
          <img src={icon || explorerIcons.libraries} alt="" />
          {title}
        </span>
      </div>
      <nav className="explorer-commandbar" aria-label={`${title} commands`}>
        <Menu
          label="Organize"
          arrow
          items={[
            { label: 'Copy page link', action: () => void copyLink() },
            ...(onToggleSidebar
              ? [{ label: 'Navigation pane', action: onToggleSidebar }]
              : []),
          ]}
        />
        {onOpen ? (
          <button className="explorer-menu-button" onClick={onOpen}>
            <img src={explorerIcons.folder} alt="" />
            Open
          </button>
        ) : (
          <Menu label="Open" icon={explorerIcons.folder} items={appCommands} />
        )}
        <Menu
          label="Share with"
          arrow
          items={[
            { label: 'Copy link', action: () => void copyLink() },
            {
              label: 'Email link',
              action: () =>
                go(
                  `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(window.location.href)}`,
                ),
            },
          ]}
        />
        <span className="command-spacer" />
        {commands}
        {onToggleSidebar && (
          <button
            className="explorer-menu-button pane-toggle"
            type="button"
            aria-label="Toggle navigation pane"
            title="Navigation pane"
            onClick={onToggleSidebar}
          >
            <span />
          </button>
        )}
        <button
          className="explorer-menu-button"
          type="button"
          aria-label="Window help"
          title="Help"
          onClick={() => setHelp((value) => !value)}
        >
          <img src={explorerIcons.help} alt="" />
        </button>
      </nav>
      {help && (
        <div className="explorer-help">
          <strong>Welcome to Manav OS</strong>
          <p>
            Open a desktop shortcut, or use File and Open to choose an app.
            Search finds pages, apps, and projects. Drag app title bars to move
            them; use the top-right controls to minimize, maximize, or close.
          </p>
          <button type="button" onClick={() => setHelp(false)}>
            Got it
          </button>
        </div>
      )}
      {notice && (
        <div className="explorer-notice" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}

export const ExplorerSidebar = memo(function ExplorerSidebar({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <aside
      className="native-sidebar has-scrollbar"
      aria-label="Navigation pane"
    >
      <strong>
        <img src={explorerIcons.favorites} alt="" />
        Favorites
      </strong>
      <Link prefetch={true} href="/">
        <img src={explorerIcons.desktop} alt="" />
        Desktop
      </Link>
      <Link prefetch={true} href="/about">
        <img src={explorerIcons.documents} alt="" />
        About me
      </Link>
      <Link prefetch={true} href="/projects">
        <img src={explorerIcons.folder} alt="" />
        Projects
      </Link>
      <strong>
        <img src={explorerIcons.libraries} alt="" />
        Libraries
      </strong>
      <button type="button" onClick={() => openUtility('gallery')}>
        <img src={explorerIcons.pictures} alt="" />
        Pictures
      </button>
      <button type="button" onClick={() => openUtility('music')}>
        <img src={explorerIcons.music} alt="" />
        Music
      </button>
      {children}
    </aside>
  );
});
