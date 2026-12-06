import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

function highlight(code: string) {
  // Tokenise to React text nodes. Never parse code snippets as HTML.
  const parts = code.split(
    /(\/\/[^\n]*|"[^"\n]*"|'[^'\n]*'|\b(?:class|interface|type|function|const|return|new|private|constructor|if|throw|implements|void|number|string|boolean)\b|\b\d+(?:\.\d+)?\b)/g,
  );
  return parts.map((part, i) => {
    const cls = part.startsWith('//')
      ? 'token-comment'
      : /^["']/.test(part)
        ? 'token-string'
        : /^\d/.test(part)
          ? 'token-number'
          : /^(class|interface|type|function|const|return|new|private|constructor|if|throw|implements|void|number|string|boolean)$/.test(
                part,
              )
            ? 'token-keyword'
            : undefined;
    return (
      <span key={i} className={cls}>
        {part}
      </span>
    );
  });
}

export function CodeBlock({
  code,
  label = 'kitchen.ts',
  compact = false,
}: {
  code: string;
  label?: string;
  compact?: boolean;
}) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }
  return (
    <div className={`code-block ${compact ? 'compact' : ''}`}>
      <div className="code-bar">
        <span className="code-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{label}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy code from ${label}`}
          className="copy-button"
        >
          {copyState === 'copied' ? <Check size={15} /> : <Copy size={15} />}
          <span>{copyState === 'copied' ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre tabIndex={0} aria-label={`TypeScript example: ${label}`}>
        <code>{highlight(code)}</code>
      </pre>
      <span className="sr-only" role="status">
        {copyState === 'copied'
          ? 'Code copied to clipboard.'
          : copyState === 'failed'
            ? 'Clipboard unavailable. Select the code to copy it manually.'
            : ''}
      </span>
    </div>
  );
}
