import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders inline math fractions ([[frac:a|b]]), subscripts (_{0}),
 * superscripts (^{2}), and italics (*word*) without using dangerouslySetInnerHTML.
 */
const TOKEN_REGEX = /(\[\[frac:[^|\]]+\|[^\]]+\]\]|\*[^*]+\*|_\{[^}]+\}|\^\{[^}]+\})/g;

function renderSimpleInline(input: string, keyPrefix: string): React.ReactNode[] {
  const parts = input.split(/(_\{[^}]+\}|\^\{[^}]+\})/g);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith('_{') && part.endsWith('}')) {
      return (
        <sub key={key} className="text-[0.72em] align-baseline relative top-[0.22em]">
          {part.slice(2, -1)}
        </sub>
      );
    }
    if (part.startsWith('^{') && part.endsWith('}')) {
      return (
        <sup key={key} className="text-[0.72em] align-baseline relative -top-[0.38em]">
          {part.slice(2, -1)}
        </sup>
      );
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  const tokens = text.split(TOKEN_REGEX);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (!token) return null;

        if (token.startsWith('[[frac:') && token.endsWith(']]')) {
          const inner = token.slice(7, -2);
          const sepIdx = inner.indexOf('|');
          const num = sepIdx >= 0 ? inner.slice(0, sepIdx) : inner;
          const den = sepIdx >= 0 ? inner.slice(sepIdx + 1) : '';
          return (
            <span
              key={idx}
              className="inline-flex flex-col items-center justify-center align-middle mx-1 leading-none font-serif italic"
            >
              <span className="border-b border-current px-1 pb-0.5 text-[0.92em]">
                {renderSimpleInline(num, `num-${idx}`)}
              </span>
              <span className="px-1 pt-0.5 text-[0.92em]">
                {renderSimpleInline(den, `den-${idx}`)}
              </span>
            </span>
          );
        }

        if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
          return (
            <em key={idx} className="italic">
              {token.slice(1, -1)}
            </em>
          );
        }

        if (token.startsWith('_{') && token.endsWith('}')) {
          return (
            <sub key={idx} className="text-[0.74em] font-serif">
              {token.slice(2, -1)}
            </sub>
          );
        }

        if (token.startsWith('^{') && token.endsWith('}')) {
          return (
            <sup key={idx} className="text-[0.74em] font-serif">
              {token.slice(2, -1)}
            </sup>
          );
        }

        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
};
