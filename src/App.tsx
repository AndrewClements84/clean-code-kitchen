import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import {
  Accessibility,
  BookOpen,
  Check,
  ChefHat,
  ChevronDown,
  Code2,
  Leaf,
  Menu,
  Monitor,
  Moon,
  RotateCcw,
  StickyNote,
  Sun,
  X,
} from 'lucide-react';
import { getLesson, lessons } from './lessons';
import type { LessonId } from './lessons';
import { keys, readNotes, readPreferences, readProgress, save } from './storage';
import type { Preferences, Theme } from './storage';
import { Home } from './pages/Home';
import { LessonView } from './pages/LessonView';
import { RecipeBook } from './pages/RecipeBook';
import { Notes } from './pages/Notes';

type Route = { page: 'home' | 'recipes' | 'notes' } | { page: 'lesson'; id: LessonId };
function readRoute(): Route {
  const path = window.location.hash.slice(1).split('/');
  const lesson = path[0] === 'lesson' ? getLesson(path[1]) : undefined;
  if (lesson) return { page: 'lesson', id: lesson.id };
  if (path[0] === 'recipes' || path[0] === 'notes') return { page: path[0] };
  return { page: 'home' };
}
const percent = (count: number) => Math.round((count / lessons.length) * 100);

export function App() {
  const [route, setRoute] = useState<Route>(readRoute);
  const [preferences, setPreferences] = useState(readPreferences);
  const [completed, setCompleted] = useState(readProgress);
  const [notes, setNotes] = useState(readNotes);
  const [storageFailed, setStorageFailed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const settingsTrigger = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const navTrigger = useRef<HTMLButtonElement>(null);
  const initialRoute = useRef(true);

  useEffect(() => {
    const handleRoute = () => {
      setRoute(readRoute());
      setMobileOpen(false);
    };
    window.addEventListener('hashchange', handleRoute);
    return () => window.removeEventListener('hashchange', handleRoute);
  }, []);

  useEffect(() => {
    if (initialRoute.current) {
      initialRoute.current = false;
      return;
    }
    mainRef.current?.focus();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      document.documentElement.dataset.theme =
        preferences.theme === 'system' ? (media.matches ? 'dark' : 'light') : preferences.theme;
      document.documentElement.dataset.largeText = String(preferences.largeText);
      document.documentElement.dataset.reduceMotion = String(preferences.reduceMotion);
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute(
          'content',
          document.documentElement.dataset.theme === 'dark' ? '#0e0c15' : '#f7f6fc',
        );
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [preferences]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (settingsOpen && dialog && !dialog.open) dialog.showModal();
    if (!settingsOpen && dialog?.open) dialog.close();
  }, [settingsOpen]);

  useEffect(() => {
    if (mobileOpen) sidebarRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
  }, [mobileOpen]);

  function closeMobileNav() {
    setMobileOpen(false);
    // Wait for React to remove inert from the main shell before restoring focus.
    requestAnimationFrame(() => navTrigger.current?.focus());
  }
  function handleNavKeys(event: KeyboardEvent<HTMLElement>) {
    if (!mobileOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMobileNav();
    }
    if (event.key === 'Tab') {
      const focusable = sidebarRef.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function updatePreferences(value: Preferences) {
    setPreferences(value);
    if (!save(keys.preferences, value)) setStorageFailed(true);
  }
  function markComplete(id: LessonId) {
    const updated = [...new Set([...completed, id])];
    setCompleted(updated);
    if (!save(keys.progress, updated)) setStorageFailed(true);
  }
  function updateNotes(value: string) {
    setNotes(value);
    if (!save(keys.notes, value)) setStorageFailed(true);
  }
  function closeSettings() {
    setSettingsOpen(false);
    settingsTrigger.current?.focus();
  }
  function resetProgress() {
    setCompleted([]);
    if (!save(keys.progress, [])) setStorageFailed(true);
    closeSettings();
  }
  const nextLesson = lessons.find((lesson) => !completed.includes(lesson.id)) ?? lessons[0];
  const currentLesson = route.page === 'lesson' ? getLesson(route.id) : undefined;

  return (
    <div className="app-shell">
      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <aside
        ref={sidebarRef}
        className={`sidebar ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Learning kitchen navigation"
        onKeyDown={handleNavKeys}
        onClick={(event) => {
          if (mobileOpen && (event.target as HTMLElement).closest('a')) {
            setMobileOpen(false);
            requestAnimationFrame(() => mainRef.current?.focus());
          }
        }}
      >
        <a href="#home" className="brand">
          <span className="brand-icon">
            <ChefHat size={27} strokeWidth={1.7} />
          </span>
          <span>
            clean code{' '}
            <span className="brand-second">
              kitchen<span className="brand-dot">.</span>
            </span>
          </span>
        </a>
        <button
          className="mobile-close icon-button"
          type="button"
          onClick={closeMobileNav}
          aria-label="Close navigation"
        >
          <X />
        </button>
        <div className="sidebar-intro">
          A little practice.
          <br />A better developer.
        </div>
        <div className="nav-label">YOUR WORKSPACE</div>
        <nav aria-label="Main navigation" className="main-nav">
          <a
            href="#home"
            className={route.page === 'home' ? 'active' : ''}
            aria-current={route.page === 'home' ? 'page' : undefined}
          >
            <BookOpen size={19} />
            The learning kitchen
          </a>
          <a
            href="#recipes"
            className={route.page === 'recipes' ? 'active' : ''}
            aria-current={route.page === 'recipes' ? 'page' : undefined}
          >
            <Code2 size={19} />
            Recipe book
          </a>
          <a
            href="#notes"
            className={route.page === 'notes' ? 'active' : ''}
            aria-current={route.page === 'notes' ? 'page' : undefined}
          >
            <StickyNote size={19} />
            My kitchen notes
          </a>
        </nav>
        <div className="nav-label course-nav-label">THE SOLID STARTER</div>
        <nav className="course-nav" aria-label="SOLID lessons">
          {lessons.map((lesson) => (
            <a
              key={lesson.id}
              href={`#lesson/${lesson.id}`}
              className={currentLesson?.id === lesson.id ? 'active' : ''}
              aria-current={currentLesson?.id === lesson.id ? 'page' : undefined}
            >
              <span className={`nav-letter ${lesson.color}`}>
                {completed.includes(lesson.id) ? <Check size={13} /> : lesson.id.toUpperCase()}
              </span>
              <span>{lesson.title}</span>
              {completed.includes(lesson.id) && <span className="sr-only">Completed</span>}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="progress-card">
            <div className="flex items-center justify-between gap-2">
              <span className="progress-title">Your kitchen journey</span>
              <span className="progress-number">{percent(completed.length)}%</span>
            </div>
            <progress max={5} value={completed.length} aria-label="SOLID course progress" />
            <span>{completed.length} of 5 lessons plated up</span>
          </div>
          <button
            ref={settingsTrigger}
            type="button"
            className="accessibility-button"
            onClick={(event) => {
              settingsTrigger.current = event.currentTarget;
              setSettingsOpen(true);
            }}
          >
            <Accessibility size={18} />
            Make yourself comfortable
          </button>
          <div className="sidebar-foot">
            <Leaf size={14} />
            Small lessons. Better code.
          </div>
        </div>
      </aside>
      {mobileOpen && (
        <button
          type="button"
          className="nav-backdrop"
          onClick={closeMobileNav}
          aria-label="Close navigation overlay"
        />
      )}
      <div className="main-shell" inert={mobileOpen || undefined}>
        <header className="topbar">
          <div className="flex items-center gap-3">
            <button
              ref={navTrigger}
              type="button"
              className="mobile-menu icon-button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
            >
              <Menu size={23} />
            </button>
            <a href="#home" className="brand header-brand">
              <span className="brand-icon">
                <ChefHat size={23} strokeWidth={1.7} />
              </span>
              <span>
                clean code{' '}
                <span className="brand-second">
                  kitchen<span className="brand-dot">.</span>
                </span>
              </span>
            </a>
          </div>
          <nav className="top-nav" aria-label="Main navigation">
            <a
              href="#home"
              className={route.page === 'home' || route.page === 'lesson' ? 'active' : ''}
              aria-current={route.page === 'home' ? 'page' : undefined}
            >
              Learn
            </a>
            <a
              href="#recipes"
              className={route.page === 'recipes' ? 'active' : ''}
              aria-current={route.page === 'recipes' ? 'page' : undefined}
            >
              Recipe book
            </a>
            <a
              href="#notes"
              className={route.page === 'notes' ? 'active' : ''}
              aria-current={route.page === 'notes' ? 'page' : undefined}
            >
              My notes
            </a>
          </nav>
          <div className="topbar-actions">
            <span
              className="header-progress"
              aria-label={completed.length + ' of 5 lessons completed'}
            >
              <span>{completed.length}</span> / 5 completed
            </span>
            <button
              type="button"
              className="desktop-settings icon-button"
              aria-label="Make yourself comfortable"
              onClick={(event) => {
                settingsTrigger.current = event.currentTarget;
                setSettingsOpen(true);
              }}
            >
              <Accessibility size={19} />
            </button>
            <label className="theme-picker">
              {preferences.theme === 'system' ? (
                <Monitor size={16} />
              ) : preferences.theme === 'dark' ? (
                <Moon size={16} />
              ) : (
                <Sun size={16} />
              )}
              <span className="sr-only">Colour theme</span>
              <select
                value={preferences.theme}
                onChange={(event) =>
                  updatePreferences({ ...preferences, theme: event.target.value as Theme })
                }
              >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
              <ChevronDown size={13} />
            </label>
          </div>
        </header>
        {currentLesson && (
          <nav className="lesson-quick-nav page-width" aria-label="Course navigation">
            {lessons.map((lesson) => (
              <a
                key={lesson.id}
                href={'#lesson/' + lesson.id}
                className={currentLesson.id === lesson.id ? 'active' : ''}
                aria-current={currentLesson.id === lesson.id ? 'page' : undefined}
              >
                <span>
                  {completed.includes(lesson.id) ? <Check size={13} /> : lesson.id.toUpperCase()}
                </span>
                <span>{lesson.title}</span>
              </a>
            ))}
          </nav>
        )}
        {storageFailed && (
          <div role="status" className="storage-notice">
            Your browser could not save this change. You can keep learning, but it may be lost when
            you close the page.
          </div>
        )}
        <main ref={mainRef} id="main-content" tabIndex={-1}>
          {route.page === 'home' && <Home completed={completed} nextLesson={nextLesson} />}
          {currentLesson && (
            <LessonView
              key={currentLesson.id}
              lesson={currentLesson}
              completed={completed.includes(currentLesson.id)}
              onComplete={() => markComplete(currentLesson.id)}
            />
          )}
          {route.page === 'recipes' && <RecipeBook />}
          {route.page === 'notes' && (
            <Notes value={notes} onChange={updateNotes} storageFailed={storageFailed} />
          )}
        </main>
        <footer className="page-footer">
          <span>
            <ChefHat size={16} />
            Made for curious minds & better code.
          </span>
          <span>Learn it. Try it. Make it yours.</span>
        </footer>
      </div>
      <dialog
        ref={dialogRef}
        className="settings-dialog"
        aria-labelledby="settings-title"
        onCancel={closeSettings}
        onClose={() => setSettingsOpen(false)}
      >
        <div className="dialog-heading">
          <span className="eyebrow">YOUR KITCHEN, YOUR WAY</span>
          <button
            type="button"
            className="icon-button"
            onClick={closeSettings}
            aria-label="Close accessibility settings"
          >
            <X size={22} />
          </button>
        </div>
        <h2 id="settings-title">Make yourself comfortable.</h2>
        <p>
          Your preferences stay in this browser. The site also respects your device’s reduced-motion
          setting.
        </p>
        <label className="setting-row">
          <span>
            <strong>Larger text</strong>
            <small>A little more room to read.</small>
          </span>
          <input
            type="checkbox"
            checked={preferences.largeText}
            onChange={(event) =>
              updatePreferences({ ...preferences, largeText: event.target.checked })
            }
          />
        </label>
        <label className="setting-row">
          <span>
            <strong>Reduce motion</strong>
            <small>Keep transitions and movement to a minimum.</small>
          </span>
          <input
            type="checkbox"
            checked={preferences.reduceMotion}
            onChange={(event) =>
              updatePreferences({ ...preferences, reduceMotion: event.target.checked })
            }
          />
        </label>
        <div className="privacy-note">
          <Leaf size={20} />
          <p>
            No account, trackers, or API keys. Progress, preferences, and notes are saved on this
            device. Anyone using the same browser profile can see them.
          </p>
        </div>
        <details className="reset-details">
          <summary>Reset my learning progress</summary>
          <p>
            This clears the five completion marks in this browser. Your notes and preferences will
            stay.
          </p>
          <button type="button" className="button danger" onClick={resetProgress}>
            <RotateCcw size={16} />
            Reset progress
          </button>
        </details>
        <button
          type="button"
          className="button primary w-full justify-center"
          onClick={closeSettings}
        >
          Back to the kitchen
        </button>
      </dialog>
    </div>
  );
}
