import { useState } from 'react';
import { StickyNote } from 'lucide-react';

export function Notes({
  value,
  onChange,
  storageFailed,
}: {
  value: string;
  onChange: (value: string) => void;
  storageFailed: boolean;
}) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [exportError, setExportError] = useState('');
  function downloadNotes() {
    try {
      const blob = new Blob([`Clean Code Kitchen — My kitchen notes\n\n${value}`], {
        type: 'text/plain;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'clean-code-kitchen-notes.txt';
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setExportError('');
    } catch {
      setExportError('The download could not start. You can select and copy your notes instead.');
    }
  }
  return (
    <div className="page-width notes-page">
      <span className="eyebrow">A LITTLE SPACE TO THINK</span>
      <h1>
        My kitchen notes<span className="accent-dot">.</span>
      </h1>
      <p className="lesson-lede">
        The best takeaway is an idea you can use. Capture a question, a lightbulb moment, or your
        next refactor.
      </p>
      <div className="notes-layout">
        <div className="notebook">
          <label htmlFor="notes">What’s cooking in your code?</label>
          <textarea
            id="notes"
            maxLength={10000}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={
              'Today I learned…\n\nA place I could use this…\n\nOne thing I’m still wondering…'
            }
            rows={17}
          />
          <div className="notes-status">
            <span>
              {storageFailed
                ? 'Storage unavailable — export to keep a copy'
                : 'Automatically saved in this browser'}
            </span>
            <span>{value.length.toLocaleString()} / 10,000</span>
          </div>
          <div className="notes-actions">
            <button
              type="button"
              className="button secondary"
              disabled={!value.length}
              onClick={downloadNotes}
            >
              Export notes
            </button>
            <button
              type="button"
              className="button text-button"
              disabled={!value.length}
              onClick={() => setConfirmClear(!confirmClear)}
            >
              Clear notes
            </button>
          </div>
          {confirmClear && (
            <div className="clear-confirm">
              <p>
                Clear all your notes from this browser? Export a copy first if you want to keep
                them.
              </p>
              <button
                type="button"
                className="button danger"
                onClick={() => {
                  onChange('');
                  setConfirmClear(false);
                }}
              >
                Yes, clear notes
              </button>
              <button
                type="button"
                className="button text-button"
                onClick={() => setConfirmClear(false)}
              >
                Keep my notes
              </button>
            </div>
          )}
          <p role="status">{exportError}</p>
        </div>
        <aside className="notes-prompt">
          <span className="tip-icon">
            <StickyNote size={22} />
          </span>
          <h2>A few prompts to get you started.</h2>
          <ul>
            <li>What would make this code change?</li>
            <li>What behaviour does the caller expect?</li>
            <li>Which dependency could I replace?</li>
            <li>Would this abstraction help today?</li>
          </ul>
          <div className="small-divider" />
          <p>
            Notes stay on this device. Don’t put passwords, API keys, or private customer
            information here.
          </p>
        </aside>
      </div>
    </div>
  );
}
