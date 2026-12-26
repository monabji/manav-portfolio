'use client';
import { explorerIcons, useExplorerHistory } from './window-chrome';
import Link from 'next/link';
import { AeroWindow } from './aero-window';
import { useDesktopSettings } from './desktop-settings';
import {
  windows7Icons as icons,
  desktopLinks,
  portrait,
} from '@/config/portfolio';
import { useExtras, launch } from './desktop-extras';
import { publicPath } from '@/lib/public-path';

export function Welcome() {
  useExplorerHistory();
  const {
    settings: { softwareProjects },
  } = useDesktopSettings();
  const { startup, setStartup } = useExtras();
  const picks = ['Loom', 'AI Wrapped', 'TonoClear', 'MANU']
    .map((title) => softwareProjects.find((p) => p.title === title))
    .filter((p) => !!p);
  return (
    <AeroWindow
      title="Welcome Center"
      className="home-window"
      icon={icons.home}
      welcome
    >
      <div className="welcome-scroll has-scrollbar">
        <header
          className="welcome-sky"
          style={{
            backgroundImage:
              'linear-gradient(90deg,rgba(241,250,255,.93),rgba(240,249,255,.76) 42%,transparent 79%),url("' +
              publicPath('/wallpapers/bliss-xp.png') +
              '")',
          }}
        >
          <div className="account-tile">
            <img src={portrait} alt="Manav Bhavin Soni" />
          </div>
          <div>
            <h1>Manav Bhavin Soni</h1>
            <p>I build software, games and 3D worlds.</p>
            <small>Computer Science &amp; Engineering · VIT Vellore</small>
          </div>
        </header>
        <div className="welcome-main">
          <h2>Get started</h2>
          <nav aria-label="Explore my portfolio">
            <Link href="/about">
              <img src={icons.profile} alt="" />
              <span>
                About me<small>Education, skills and experience</small>
              </span>
            </Link>
            <Link href="/projects">
              <img src={icons.projects} alt="" />
              <span>
                My projects<small>Software, games and hardware</small>
              </span>
            </Link>
            <Link href="/projects?view=design">
              <img src={icons.gallery} alt="" />
              <span>
                3D showcase<small>Scenes and models made in Blender</small>
              </span>
            </Link>
            <a href={desktopLinks[2].href}>
              <img src={icons.email} alt="" />
              <span>
                Get in touch<small>Send me an email</small>
              </span>
            </a>
          </nav>
          {picks.length > 0 && (
            <>
              <h2>Featured work</h2>
              <div className="picks">
                {picks.map((p) => (
                  <Link
                    key={p.title}
                    href={
                      '/projects?project=' +
                      encodeURIComponent(
                        p.title.toLowerCase().replaceAll(' ', '-'),
                      )
                    }
                  >
                    <img src={explorerIcons.folder} alt="" />
                    <span>
                      {p.title}
                      <small>{p.featuredNote || p.status}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="window-status welcome-foot">
        <label>
          <input
            type="checkbox"
            checked={startup}
            onChange={(e) => setStartup(e.target.checked)}
          />{' '}
          Show at startup
        </label>
        <button onClick={() => launch('personalize')}>
          Personalize your desktop
        </button>
      </div>
    </AeroWindow>
  );
}
