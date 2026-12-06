import { useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronLeft,
  Code2,
  HelpCircle,
  Leaf,
  Lightbulb,
  Play,
  StickyNote,
  X,
} from 'lucide-react';
import { CodeBlock } from '../CodeBlock';
import { lessons } from '../lessons';
import type { Lesson } from '../lessons';
import { allPassed, runRecipeChecks } from '../workshop';
import type { CheckResult } from '../workshop';

export function LessonView({
  lesson,
  completed,
  onComplete,
}: {
  lesson: Lesson;
  completed: boolean;
  onComplete: () => void;
}) {
  const [step, setStep] = useState(0);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [choice, setChoice] = useState<number | null>(null);
  const [checks, setChecks] = useState<CheckResult[]>([]);
  const [quiz, setQuiz] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const stepRef = useRef<HTMLDivElement>(null);
  const workshopPassed = allPassed(checks);
  const number = lessons.indexOf(lesson) + 1;
  const next = lessons[number];
  const stages = ['Taste the problem', 'Refactor the recipe', 'Plate it up'];
  function changeStep(value: number) {
    setStep(value);
    requestAnimationFrame(() => {
      stepRef.current?.focus();
      stepRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }
  function submitQuiz() {
    setQuizSubmitted(true);
    if (quiz === lesson.quizAnswer && workshopPassed) {
      onComplete();
      setJustCompleted(true);
    }
  }
  return (
    <div className="lesson-page page-width">
      <a href="#home" className="back-link">
        <ChevronLeft size={16} />
        Back to the menu
      </a>
      <div className="lesson-page-title">
        <span className={`lesson-letter ${lesson.color}`}>{lesson.id.toUpperCase()}</span>
        <div>
          <div className="eyebrow muted">
            RECIPE {String(number).padStart(2, '0')} · {lesson.minutes} MINUTES
          </div>
          <h1>
            {lesson.title}
            <span className="accent-dot">.</span>
          </h1>
        </div>
        {completed && (
          <span className="completed-badge">
            <CheckCircle2 size={16} />
            Plated up
          </span>
        )}
      </div>
      <p className="lesson-lede">{lesson.summary}</p>
      <nav className="stage-nav" aria-label="Lesson stages">
        {stages.map((stage, index) => (
          <button
            key={stage}
            type="button"
            aria-current={step === index ? 'step' : undefined}
            className={step === index ? 'current' : ''}
            onClick={() => changeStep(index)}
          >
            <span>{index < step ? <Check size={14} /> : index + 1}</span>
            {stage}
          </button>
        ))}
      </nav>
      <div ref={stepRef} tabIndex={-1} className="lesson-content">
        {step === 0 && (
          <>
            <div className="story-heading">
              <span className="eyebrow">TODAY’S KITCHEN DILEMMA</span>
              <h2>{lesson.recipe}</h2>
              <p>{lesson.story}</p>
            </div>
            <div className="lesson-two-col">
              <CodeBlock code={lesson.before} label="before.ts" />
              <div className="concept-card">
                <span className="eyebrow">
                  <Lightbulb size={16} />
                  THE PRINCIPLE
                </span>
                <p className="principle-text">{lesson.principle}</p>
                <div className="small-divider" />
                <h3>What’s the problem?</h3>
                <p>{lesson.problem}</p>
              </div>
            </div>
            <div className="question-card">
              <span className="eyebrow muted">BEFORE WE CHANGE ANYTHING</span>
              <h3>{lesson.prediction}</h3>
              <div className="answer-options">
                {lesson.predictionOptions.map((option, index) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={prediction === index}
                    className={`answer-option ${prediction === index ? (index === lesson.predictionAnswer ? 'correct' : 'incorrect') : ''}`}
                    onClick={() => setPrediction(index)}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                    {option}
                    {prediction === index &&
                      (index === lesson.predictionAnswer ? (
                        <CheckCircle2 size={19} />
                      ) : (
                        <HelpCircle size={19} />
                      ))}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {prediction !== null && (
                  <p
                    className={`feedback ${prediction === lesson.predictionAnswer ? 'positive' : ''}`}
                  >
                    <strong>
                      {prediction === lesson.predictionAnswer
                        ? 'Exactly. '
                        : 'Try thinking about the caller. '}
                    </strong>
                    {prediction === lesson.predictionAnswer
                      ? lesson.predictionExplanation
                      : 'Look at what the code actually does and try another answer. Getting it wrong is part of the recipe.'}
                  </p>
                )}
              </div>
            </div>
            <div className="step-actions">
              <span className="muted-text">No rush. Understanding beats memorising.</span>
              <button type="button" className="button primary" onClick={() => changeStep(1)}>
                Let’s refactor
                <Code2 size={17} />
              </button>
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <div className="story-heading">
              <span className="eyebrow">ROLL UP YOUR SLEEVES</span>
              <h2>A small change. A better recipe.</h2>
              <p>{lesson.task}</p>
            </div>
            <div className="workshop-layout">
              <div>
                <fieldset className="refactor-options">
                  <legend>Choose a refactor</legend>
                  {lesson.choices.map((option, index) => (
                    <label
                      className={`refactor-option ${choice === index ? 'selected' : ''}`}
                      key={option.title}
                    >
                      <input
                        type="radio"
                        name={`refactor-${lesson.id}`}
                        checked={choice === index}
                        onChange={() => {
                          setChoice(index);
                          setChecks([]);
                          setQuizSubmitted(false);
                        }}
                      />
                      <span>
                        <strong>{option.title}</strong>
                        <small>{option.description}</small>
                      </span>
                    </label>
                  ))}
                </fieldset>
                <details className="hint">
                  <summary>
                    <Lightbulb size={16} />A little help from the chef
                  </summary>
                  <p>{lesson.hint}</p>
                </details>
              </div>
              <div>
                <CodeBlock
                  code={choice === null ? lesson.before : lesson.choices[choice].code}
                  label={choice === null ? 'choose-a-refactor.ts' : 'your-recipe.ts'}
                />
                <div className="run-bar">
                  <span>Guided simulation · not a free-form editor</span>
                  <button
                    type="button"
                    className="button primary"
                    disabled={choice === null}
                    onClick={() => setChecks(runRecipeChecks(lesson.id, choice!))}
                  >
                    <Play size={15} fill="currentColor" />
                    Run recipe checks
                  </button>
                </div>
              </div>
            </div>
            <div aria-live="polite" aria-atomic="true">
              {checks.length > 0 && (
                <section
                  className={`check-panel ${workshopPassed ? 'passed' : ''}`}
                  aria-label="Recipe check results"
                >
                  <h3>
                    {workshopPassed ? <CheckCircle2 size={21} /> : <HelpCircle size={21} />}{' '}
                    {workshopPassed
                      ? 'That’s a well-balanced recipe.'
                      : 'Something needs another pinch.'}
                  </h3>
                  <p>
                    {checks.filter((check) => check.passed).length} of {checks.length} checks
                    passed. These include scenario checks and explicit design reviews.
                  </p>
                  <ul>
                    {checks.map((check) => (
                      <li key={check.name}>
                        {check.passed ? <CheckCircle2 size={17} /> : <X size={17} />}
                        <div>
                          <strong>{check.name}</strong>
                          <p>{check.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
            <div className="step-actions">
              <button className="button text-button" type="button" onClick={() => changeStep(0)}>
                <ChevronLeft size={16} />
                Revisit the problem
              </button>
              <button
                className="button primary"
                type="button"
                disabled={!workshopPassed}
                onClick={() => changeStep(2)}
              >
                Ready to plate up
                <Check size={17} />
              </button>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div className="story-heading">
              <span className="eyebrow">MAKE IT STICK</span>
              <h2>Take it beyond the kitchen.</h2>
              <p>{lesson.takeaway}</p>
            </div>
            <div className="tradeoff-note">
              <Leaf size={22} />
              <div>
                <h3>A principle, not a rule to follow blindly.</h3>
                <p>{lesson.tradeoff}</p>
              </div>
            </div>
            <div className="question-card">
              <span className="eyebrow muted">A FRESH SCENARIO</span>
              <h3>{lesson.quiz}</h3>
              <fieldset className="quiz-fieldset">
                <legend className="sr-only">Choose your answer</legend>
                <div className="answer-options">
                  {lesson.quizOptions.map((option, index) => (
                    <label
                      key={option}
                      className={`answer-option quiz-option ${quiz === index ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name={`quiz-${lesson.id}`}
                        checked={quiz === index}
                        onChange={() => {
                          setQuiz(index);
                          setQuizSubmitted(false);
                        }}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <button
                type="button"
                className="button primary"
                disabled={quiz === null || !workshopPassed}
                onClick={submitQuiz}
              >
                Check my understanding
                <Check size={16} />
              </button>
              {!workshopPassed && (
                <p className="prerequisite">
                  <Lightbulb size={16} />
                  Run and pass the recipe checks in step 2 before completing this lesson.
                </p>
              )}
              <div aria-live="polite">
                {quizSubmitted && (
                  <p className={`feedback ${quiz === lesson.quizAnswer ? 'positive' : ''}`}>
                    <strong>
                      {quiz === lesson.quizAnswer ? 'Beautifully served. ' : 'Not quite yet. '}
                    </strong>
                    {quiz === lesson.quizAnswer
                      ? lesson.quizExplanation
                      : 'Think about the promise or dependency in this new scenario. Revisit the principle, then choose another answer.'}
                  </p>
                )}
              </div>
            </div>
            <div className="transfer-card">
              <StickyNote size={22} />
              <div>
                <h3>Your next small refactor</h3>
                <p>{lesson.transfer}</p>
                <a href="#notes">Take a kitchen note</a>
              </div>
            </div>
            {justCompleted && (
              <div className="completion-banner" role="status">
                <span className="completion-chef">
                  <ChefHat size={28} />
                </span>
                <div>
                  <h3>Recipe {number} is plated up!</h3>
                  <p>
                    {next
                      ? 'Your progress is saved. Ready for the next slice?'
                      : 'You’ve completed the SOLID starter. Time to put it into practice.'}
                  </p>
                </div>
                <a className="button primary" href={next ? `#lesson/${next.id}` : '#home'}>
                  {next ? 'Next recipe' : 'Back to the kitchen'}
                </a>
              </div>
            )}
            <div className="step-actions">
              <button className="button text-button" type="button" onClick={() => changeStep(1)}>
                <ChevronLeft size={16} />
                Back to the workshop
              </button>
              <a href="#recipes" className="back-link">
                Keep the recipe handy
                <BookOpen size={16} />
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
