'use client';

import { useEffect, useState } from 'react';
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from './ui/context-menu';
import { useExtras } from './desktop-extras';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'next/navigation';
import { getOptimizedImageSrc } from '@/lib/optimized-image';
import { publicPath } from '@/lib/public-path';
import { AeroWindow } from './aero-window';
import { useAeroSound } from './desktop-shell';
import {
  ExplorerChrome,
  ExplorerSidebar,
  WindowTitlebar,
  explorerIcons,
} from './window-chrome';
import { windows7Icons, type Project } from '@/config/portfolio';
import { useDesktopSettings } from './desktop-settings';

function ProjectGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const photos = project.gallery;
  if (!photos?.length)
    return project.image ? (
      <img
        className="detail-hero"
        src={getOptimizedImageSrc(project.image)}
        decoding="async"
        alt={project.alt}
      />
    ) : null;
  const photo = photos[index];
  return (
    <div className="project-gallery" data-story={photo.src.endsWith('.gif')}>
      <div className="gallery-switcher" aria-label="Project images">
        {photos.map((item, i) => (
          <button
            key={item.src}
            className="explorer-menu-button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <a
        href={photo.src}
        target="_blank"
        rel="noreferrer"
        title="Open full size in a new tab"
      >
        <img
          key={photo.src}
          className="detail-hero"
          src={photo.src}
          alt={project.title + ' — ' + photo.label}
        />
        <span>Open full size ↗</span>
      </a>
    </div>
  );
}
function category(p: Project) {
  return p.category || p.tags[0] || 'Software';
}
export function ProjectsWindow() {
  const {
    settings: { softwareProjects, designProjects },
    ready,
  } = useDesktopSettings();
  const params = useSearchParams();
  const projectSlug = params.get('project');
  const design = params.get('view') === 'design';
  const { visit, unlock } = useExtras();
  const [view, setView] = useState('Large icons');
  const [sort, setSort] = useState('Default');
  const [preview, setPreview] = useState(false);
  const [highlight, pick] = useState<Project | null>(null);
  const [properties, inspect] = useState<Project | null>(null);
  const [tab, setTab] = useState<'software' | 'design'>('software');
  const [selected, setSelected] = useState<Project | null>(null);
  const [detailMaximized, setDetailMaximized] = useState(false);
  const [detailMinimized, setDetailMinimized] = useState(false);
  const sound = useAeroSound();

  useEffect(() => {
    if (!ready) return;
    const slug =
      new URLSearchParams(window.location.search).get('project') || projectSlug;
    const project = [...softwareProjects, ...designProjects].find(
      (item) => item.title.toLowerCase().replaceAll(' ', '-') === slug,
    );
    setSelected(project || null);
    if (project) pick(project);
    if (project)
      setTab(designProjects.includes(project) ? 'design' : 'software');
    else if (design) setTab('design');
    const openProjectFromLibrary = (event: Event) => {
      const projectTitle = (event as CustomEvent<string>).detail;
      const selectedProject = [...softwareProjects, ...designProjects].find(
        (item) => item.title === projectTitle,
      );
      if (!selectedProject) return;
      setSelected(selectedProject);
      pick(selectedProject);
      setTab(designProjects.includes(selectedProject) ? 'design' : 'software');
      setDetailMaximized(false);
      setDetailMinimized(false);
    };
    window.addEventListener('manav:open-project', openProjectFromLibrary);
    return () =>
      window.removeEventListener('manav:open-project', openProjectFromLibrary);
  }, [ready, softwareProjects, designProjects, projectSlug, design]);
  useEffect(() => {
    if (!selected) return;
    visit(selected.title);
    if (designProjects.includes(selected)) unlock('artist');
  }, [selected, designProjects, visit, unlock]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        !event.defaultPrevented &&
        !document.querySelector('.blue-screen[open]')
      ) {
        if (properties) {
          inspect(null);
          return;
        }
        if (!selected) return;
        setSelected(null);
        setDetailMinimized(false);
        history.replaceState(
          null,
          '',
          publicPath('/projects') + (tab === 'design' ? '?view=design' : ''),
        );
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [properties, selected, tab]);
  const items = [...(tab === 'software' ? softwareProjects : designProjects)];
  if (sort === 'Name') items.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'Status') items.sort((a, b) => a.status.localeCompare(b.status));
  if (sort === 'Category')
    items.sort((a, b) => category(a).localeCompare(category(b)));
  if (sort === 'Date')
    items.sort((a, b) =>
      (b.repositoryCreated || '').localeCompare(a.repositoryCreated || ''),
    );
  const current = highlight && items.includes(highlight) ? highlight : items[0];
  const switchTab = (next: 'software' | 'design') => {
    setTab(next);
    pick(null);
    setSort('Default');
    history.replaceState(
      null,
      '',
      publicPath('/projects') + (next === 'design' ? '?view=design' : ''),
    );
    sound('select');
  };
  const openProject = (project: Project) => {
    setSelected(project);
    setDetailMaximized(false);
    setDetailMinimized(false);
    sound('open');
    history.replaceState(
      null,
      '',
      `${publicPath('/projects')}?project=${encodeURIComponent(project.title.toLowerCase().replaceAll(' ', '-'))}`,
    );
  };
  const closeProject = () => {
    setSelected(null);
    setDetailMinimized(false);
    sound('close');
    history.replaceState(
      null,
      '',
      publicPath('/projects') + (tab === 'design' ? '?view=design' : ''),
    );
  };

  return (
    <AeroWindow
      title="Manav's Project Explorer"
      icon={windows7Icons.projects}
      className="content-window projects-window"
      hasSidebar
      onOpen={() => current && openProject(current)}
      commands={
        <div className="project-tools">
          <select
            aria-label="Sort by"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {[
              'Default',
              'Name',
              'Status',
              'Category',
              ...(items.some((p) => p.repositoryCreated) ? ['Date'] : []),
            ].map((key) => (
              <option key={key} value={key}>
                {key === 'Default' ? 'Sort by' : key}
              </option>
            ))}
          </select>
          <select
            aria-label="View mode"
            value={view}
            onChange={(e) => setView(e.target.value)}
          >
            {['Large icons', 'Tiles', 'Details'].map((key) => (
              <option key={key}>{key}</option>
            ))}
          </select>
          <button
            className="explorer-menu-button"
            aria-pressed={preview}
            onClick={() => setPreview(!preview)}
          >
            Preview
          </button>
        </div>
      }
      breadcrumbs={[
        { label: 'Projects' },
        { label: tab === 'software' ? 'Things I built' : '3D showcase' },
      ]}
    >
      <div className="projects-app-body">
        <ExplorerSidebar>
          <div className="sidebar-group">
            <strong>
              <img src={explorerIcons.folder} alt="" />
              My projects
            </strong>
            <button
              className={tab === 'software' ? 'is-active' : ''}
              type="button"
              onClick={() => {
                switchTab('software');
              }}
            >
              <img src={windows7Icons.code} alt="" />
              Things I built
            </button>
            <button
              className={tab === 'design' ? 'is-active' : ''}
              type="button"
              onClick={() => {
                switchTab('design');
              }}
            >
              <img src={windows7Icons.blender} alt="" />
              3D showcase
            </button>
            <a
              href="https://special-goat-5c6.notion.site/My-Portfolio-Manav-Bhavin-Soni-2e2e42723d8f802da4fdee6434d0d53c"
              target="_blank"
              rel="noreferrer"
            >
              <img src={explorerIcons.pictures} alt="" />
              Full showcase
            </a>
          </div>
        </ExplorerSidebar>
        <div className={'file-workspace' + (preview ? ' with-preview' : '')}>
          <section className="explorer-content has-scrollbar" key={tab}>
            <div className="explorer-heading">
              <h2>
                {tab === 'software' ? 'Things I’ve built' : 'Design work'}
              </h2>
              <em>{items.length} items</em>
            </div>
            <div className="file-list" data-view={view}>
              {view === 'Details' && (
                <div className="file-head">
                  <span>Name</span>
                  <span>Status</span>
                  <span>Category</span>
                  {tab === 'software' && <span>Repo created</span>}
                </div>
              )}
              {items.map((p) => (
                <ContextMenu key={p.title}>
                  <ContextMenuTrigger
                    render={<button type="button" aria-label={p.title} />}
                    className="file-entry"
                    aria-pressed={current === p}
                    onContextMenu={() => pick(p)}
                    onClick={(e) => {
                      pick(p);
                      if (
                        e.detail === 0 ||
                        e.detail === 2 ||
                        window.matchMedia('(pointer: coarse)').matches
                      )
                        openProject(p);
                    }}
                  >
                    <img
                      className="file-folder"
                      src={explorerIcons.folder}
                      alt=""
                    />
                    <strong>{p.title}</strong>
                    <small>{p.status}</small>
                    {view !== 'Large icons' && <small>{category(p)}</small>}
                    {view === 'Details' && tab === 'software' && (
                      <small>{p.repositoryCreated || '—'}</small>
                    )}
                  </ContextMenuTrigger>
                  <ContextMenuContent className="explorer-popup">
                    <ContextMenuItem
                      className="explorer-menu-item"
                      onClick={() => openProject(p)}
                    >
                      Open
                    </ContextMenuItem>
                    <ContextMenuItem
                      className="explorer-menu-item"
                      onClick={() => {
                        pick(p);
                        setPreview(true);
                      }}
                    >
                      Preview
                    </ContextMenuItem>
                    <ContextMenuItem
                      className="explorer-menu-item"
                      onClick={() => inspect(p)}
                    >
                      Properties
                    </ContextMenuItem>
                  </ContextMenuContent>
                </ContextMenu>
              ))}
            </div>
          </section>
          {preview && current && (
            <aside className="file-preview has-scrollbar">
              <button
                aria-label="Close preview"
                onClick={() => setPreview(false)}
              >
                ×
              </button>
              <img
                className="file-photo"
                src={
                  current.image
                    ? getOptimizedImageSrc(current.image)
                    : explorerIcons.folder
                }
                alt={current.alt || ''}
              />
              <h3>{current.title}</h3>
              <p>{current.description}</p>
              <button
                className="aero-button"
                onClick={() => openProject(current)}
              >
                Open project
              </button>
            </aside>
          )}
        </div>
      </div>
      <div className="window-status file-info">
        {current && (
          <>
            <img src={explorerIcons.folder} alt="" />
            <div>
              <strong>{current.title}</strong>
              <small>{current.tags.join(' · ')}</small>
              <small>{current.description}</small>
            </div>
            <button
              className="explorer-menu-button"
              onClick={() => inspect(current)}
            >
              Properties
            </button>
          </>
        )}
        {selected && detailMinimized ? (
          <button
            className="explorer-menu-button"
            type="button"
            onClick={() => setDetailMinimized(false)}
          >
            Restore {selected.title}
          </button>
        ) : (
          current && (
            <button
              className="aero-button"
              onClick={() => openProject(current)}
            >
              Open
            </button>
          )
        )}
      </div>
      {properties &&
        createPortal(
          <div
            className="detail-backdrop"
            role="presentation"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) inspect(null);
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-label="Project properties"
              className="window glass active aero-window file-properties"
            >
              <WindowTitlebar
                title={properties.title + ' Properties'}
                icon={properties.icon}
                onClose={() => inspect(null)}
              />
              <div className="window-interior">
                <h3>
                  <img src={properties.icon} alt="" />
                  {properties.title}
                </h3>
                <dl>
                  <dt>Type</dt>
                  <dd>{category(properties)}</dd>
                  <dt>Status</dt>
                  <dd>{properties.status}</dd>
                  <dt>Location</dt>
                  <dd>
                    Manav OS › Projects ›{' '}
                    {designProjects.includes(properties)
                      ? '3D showcase'
                      : 'Things I built'}
                  </dd>
                  {properties.repositoryCreated && (
                    <>
                      <dt>Repo created</dt>
                      <dd>{properties.repositoryCreated}</dd>
                    </>
                  )}
                  <dt>Tags</dt>
                  <dd>{properties.tags.join(', ')}</dd>
                </dl>
                <p>{properties.description}</p>
                <button
                  autoFocus
                  className="aero-button"
                  onClick={() => inspect(null)}
                >
                  OK
                </button>
              </div>
            </section>
          </div>,
          document.body,
        )}
      {selected &&
        !detailMinimized &&
        createPortal(
          <div
            className="detail-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeProject();
            }}
          >
            <section
              className={`window glass active is-bright aero-window detail-window ${detailMaximized ? 'is-detail-maximized' : ''}`}
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
            >
              <WindowTitlebar
                title={selected.title}
                icon={selected.icon}
                onClose={closeProject}
                onMinimize={() => setDetailMinimized(true)}
                maximized={detailMaximized}
                onMaximize={() => setDetailMaximized((value) => !value)}
                onDoubleClick={() => setDetailMaximized((value) => !value)}
              />
              <div className="window-interior">
                <ExplorerChrome
                  title={selected.title}
                  icon={selected.icon}
                  breadcrumbs={[
                    { label: 'Projects', onClick: closeProject },
                    { label: selected.title },
                  ]}
                />
                <div className="detail-scroll has-scrollbar">
                  <ProjectGallery key={selected.title} project={selected} />
                  <div className="detail-content">
                    <span className="detail-status">{selected.status}</span>
                    <h2>{selected.title}</h2>
                    <p>{selected.description}</p>
                    <ul>
                      {selected.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {selected.links.length > 0 && (
                      <div className="detail-links">
                        {selected.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <footer>
                  <button type="button" onClick={closeProject}>
                    Close
                  </button>
                </footer>
              </div>
            </section>
          </div>,
          document.body,
        )}
    </AeroWindow>
  );
}
