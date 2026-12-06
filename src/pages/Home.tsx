import {
  BookOpen,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  ChevronRight,
  Clock3,
  Code2,
  Flame,
  Lightbulb,
  Play,
  Sparkles,
} from 'lucide-react';
import { CodeBlock } from '../CodeBlock';
import { PizzaArt } from '../PizzaArt';
import { lessons } from '../lessons';
import type { Lesson, LessonId } from '../lessons';

export function Home({ completed, nextLesson }: { completed: LessonId[]; nextLesson: Lesson }) {
  const allDone = completed.length === lessons.length;
  return (
    <div className="home-page page-width">
      <section className="hero" aria-labelledby="welcome-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="tiny-spark">
              <Sparkles size={14} />
            </span>
            WELCOME TO CLEAN CODE KITCHEN
          </div>
          <h1 id="welcome-title">
            Great code.
            <br />
            <em>Made from scratch.</em>
          </h1>
          <p>
            Turn tangled code into something you’re proud to serve. Learn SOLID with bite-sized
            lessons, hands-on challenges, and a little pizza.
          </p>
          <div className="hero-buttons">
            <a className="button primary" href={`#lesson/${nextLesson.id}`}>
              <Play size={16} fill="currentColor" />
              {allDone ? 'Cook it again' : completed.length ? 'Keep cooking' : 'Start cooking'}
            </a>
            <a
              className="button text-button"
              href="#lesson-menu"
              onClick={(event) => {
                event.preventDefault();
                document
                  .getElementById('lesson-menu')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                document.getElementById('lesson-menu')?.focus({ preventScroll: true });
              }}
            >
              Explore the menu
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
              TypeScript examples
            </span>
            <span>
              <Clock3 size={15} />
              At your pace
            </span>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-circle" />
          <PizzaArt />
          <div className="art-caption">a good foundation makes all the difference.</div>
        </div>
      </section>
      <div className="kitchen-tip">
        <span className="tip-icon">
          <Lightbulb size={20} />
        </span>
        <p>
          <strong>You don’t need to be a master chef.</strong> A little familiarity with functions
          and objects is all you need. We’ll take it one slice at a time.
        </p>
        <span className="tip-squiggle" aria-hidden="true">
          ✦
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
            <div className="eyebrow muted">YOUR FIRST COURSE</div>
            <h2 id="course-heading">
              The SOLID starter<span className="accent-dot">.</span>
            </h2>
            <p>Five principles. One happier codebase.</p>
          </div>
          <span className="course-duration">
            <Clock3 size={15} />5 lessons · about 45 min
          </span>
        </div>
        <div className="course-layout">
          <div className="lesson-list">
            {lessons.map((lesson, index) => (
              <a key={lesson.id} className="lesson-row" href={`#lesson/${lesson.id}`}>
                <span className={`lesson-letter ${lesson.color}`}>
                  {completed.includes(lesson.id) ? <Check size={24} /> : lesson.id.toUpperCase()}
                </span>
                <div className="lesson-row-copy">
                  <span className="lesson-kicker">RECIPE {String(index + 1).padStart(2, '0')}</span>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.short}</p>
                </div>
                <div className="lesson-row-end">
                  <span>
                    <Clock3 size={13} />
                    {lesson.minutes} min
                  </span>
                  <span className={`lesson-state ${completed.includes(lesson.id) ? 'done' : ''}`}>
                    {completed.includes(lesson.id)
                      ? 'Plated up'
                      : index === 0 && !completed.length
                        ? 'Start here'
                        : 'Dig in'}
                    <ChevronRight size={16} />
                  </span>
                </div>
              </a>
            ))}
          </div>
          <aside className="special-card">
            <div className="special-label">
              <Flame size={16} />
              THE HOUSE SPECIAL
            </div>
            <h3>
              Less spaghetti.
              <br />
              More clarity.
            </h3>
            <p>Same pizza shop. Five small changes that make a big difference.</p>
            <CodeBlock
              compact
              label="a-better-recipe.ts"
              code={`// The secret ingredient?
// One clear responsibility.

const order = createOrder();
const total = priceOrder(order);
const receipt = printReceipt(total);`}
            />
            <div className="special-bottom">
              <span className="special-icon">
                <ChefHat size={22} />
              </span>
              <p>
                <strong>Learn by doing.</strong>
                <br />
                Predict. Refactor. Test. Repeat.
              </p>
            </div>
          </aside>
        </div>
      </section>
      {allDone && (
        <section className="completion-banner" aria-label="Course complete">
          <CheckCircle2 size={35} />
          <div>
            <h2>Order up, chef!</h2>
            <p>
              You’ve completed all five SOLID lessons. Revisit a recipe, then try a refactor in your
              own code.
            </p>
          </div>
          <a href="#notes" className="button secondary">
            Save a takeaway
          </a>
        </section>
      )}
      <section className="coming-next">
        <div className="coming-icon">
          <BookOpen size={23} />
        </div>
        <div>
          <span className="eyebrow muted">STILL SIMMERING</span>
          <h3>A whole cookbook of better code.</h3>
          <p>Design patterns, DRY, and YAGNI are next on the menu.</p>
        </div>
        <span className="soon-badge">Coming later</span>
      </section>
    </div>
  );
}
