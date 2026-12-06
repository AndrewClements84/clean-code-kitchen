import { ChevronRight, Lightbulb } from 'lucide-react';
import { lessons } from '../lessons';

export function RecipeBook() {
  return (
    <div className="page-width reference-page">
      <span className="eyebrow">THE COUNTERTOP COMPANION</span>
      <h1>
        Your recipe book<span className="accent-dot">.</span>
      </h1>
      <p className="lesson-lede">
        A quick reference for the ideas behind the code. Come back whenever you need a reminder.
      </p>
      <div className="recipe-grid">
        {lessons.map((lesson) => (
          <article key={lesson.id} className="reference-card">
            <span className={`lesson-letter ${lesson.color}`}>{lesson.id.toUpperCase()}</span>
            <h2>{lesson.title}</h2>
            <p>{lesson.principle}</p>
            <blockquote>{lesson.takeaway}</blockquote>
            <a href={`#lesson/${lesson.id}`} className="back-link">
              Try the recipe
              <ChevronRight size={16} />
            </a>
          </article>
        ))}
      </div>
      <div className="tradeoff-note">
        <Lightbulb size={23} />
        <div>
          <h2>The secret ingredient is judgement.</h2>
          <p>
            SOLID helps you reason about change. It does not require a class for every function, an
            interface for every value, or a design pattern for every problem. Start simple. Refactor
            when the code gives you a reason.
          </p>
        </div>
      </div>
    </div>
  );
}
