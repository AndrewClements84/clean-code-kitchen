import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Code2,
  Layers3,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { RefactorPreview } from '../RefactorPreview';
import { lessons } from '../lessons';
import type { Lesson, LessonId } from '../lessons';

export function Home({ completed, nextLesson }: { completed: LessonId[]; nextLesson: Lesson }) {
  const allDone = completed.length === lessons.length;
  return (
    <div className="home-page page-width">
      <section className="hero" aria-labelledby="welcome-title">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-copy">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>A FRESH TAKE ON CLEAN CODE</span>
            <span className="badge-divider" />
            <span className="badge-extra">SOLID, SERVED SIMPLY</span>
          </div>
          <h1 id="welcome-title">
            Less spaghetti.
            <br />
            More <em>SOLID code.</em>
          </h1>
          <p>
            Good code isn’t magic. It’s a few great principles, put into practice.
            <br className="desktop-break" /> Learn them in a kitchen where mistakes are part of the
            recipe.
          </p>
          <div className="hero-buttons">
            <a className="button primary" href={`#lesson/${nextLesson.id}`}>
              <Play size={16} fill="currentColor" />
              {allDone ? 'Cook it again' : completed.length ? 'Keep cooking' : 'Start cooking'}
            </a>
            <a
              className="button secondary"
              href="#lesson-menu"
              onClick={(event) => {
                event.preventDefault();
                document
                  .getElementById('lesson-menu')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                document.getElementById('lesson-menu')?.focus({ preventScroll: true });
              }}
            >
              Explore the lessons
              <ChevronDown size={15} />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <CheckCircle2 size={15} />
              Beginner friendly
            </span>
            <span>
              <Code2 size={15} />
              Real TypeScript
            </span>
            <span>
              <Clock3 size={15} />
              Your own pace
            </span>
          </div>
        </div>
      </section>
      <RefactorPreview />
      <div className="learning-strip">
        <span>
          <span className="strip-number">01</span>Understand the problem
        </span>
        <span className="strip-connector" aria-hidden="true" />
        <span>
          <span className="strip-number">02</span>Refactor the recipe
        </span>
        <span className="strip-connector" aria-hidden="true" />
        <span>
          <span className="strip-number">03</span>Make it your own
        </span>
      </div>
      <section
        id="lesson-menu"
        tabIndex={-1}
        className="course-section"
        aria-labelledby="course-heading"
      >
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE SOLID STARTER</div>
            <h2 id="course-heading">
              Five principles.
              <br />
              <span className="heading-muted">A stronger foundation.</span>
            </h2>
          </div>
          <div className="course-intro">
            <p>
              A pizza shop. A few design dilemmas.
              <br />
              Five small changes that make a big difference.
            </p>
            <span className="course-duration">
              <Clock3 size={14} />5 interactive lessons · about 45 min
            </span>
          </div>
        </div>
        <div className="lesson-grid">
          {lessons.map((lesson, index) => (
            <a
              key={lesson.id}
              className={`lesson-card ${lesson.color} ${nextLesson.id === lesson.id && !allDone ? 'up-next' : ''}`}
              href={`#lesson/${lesson.id}`}
            >
              <div className="lesson-card-top">
                <span className="lesson-kicker">RECIPE {String(index + 1).padStart(2, '0')}</span>
                <span>
                  <Clock3 size={12} />
                  {lesson.minutes}m
                </span>
              </div>
              <span className="lesson-letter">
                {completed.includes(lesson.id) ? <Check size={29} /> : lesson.id.toUpperCase()}
              </span>
              <h3>{lesson.title}</h3>
              <p>{lesson.short}</p>
              <div className="lesson-card-footer">
                <span>
                  {completed.includes(lesson.id)
                    ? 'Plated up'
                    : nextLesson.id === lesson.id
                      ? 'Start here'
                      : 'View lesson'}
                </span>
                {completed.includes(lesson.id) ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <ChevronRight size={17} />
                )}
              </div>
            </a>
          ))}
        </div>
        <p className="course-prerequisite">
          <Terminal size={16} />
          Know a little about functions and objects? You’re ready. No setup needed.
        </p>
      </section>
      {allDone && (
        <section className="completion-banner" aria-label="Course complete">
          <CheckCircle2 size={35} />
          <div>
            <h2>Order up, chef!</h2>
            <p>
              You’ve completed all five SOLID lessons. Put your next small refactor into practice.
            </p>
          </div>
          <a href="#notes" className="button secondary">
            Save a takeaway
          </a>
        </section>
      )}
      <section className="coming-next">
        <div className="coming-icon">
          <Layers3 size={26} />
        </div>
        <div>
          <span className="eyebrow">THIS IS JUST THE STARTER</span>
          <h3>A whole world of better code.</h3>
          <p>Design patterns, DRY, and YAGNI are next on the menu.</p>
        </div>
        <span className="soon-badge">Coming later</span>
        <BookOpen className="coming-decoration" size={75} aria-hidden="true" />
      </section>
    </div>
  );
}
