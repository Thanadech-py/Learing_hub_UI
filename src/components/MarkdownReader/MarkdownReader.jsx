import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import {
  AlertOctagonIcon,
  AlertTriangleIcon,
  CheckIcon,
  CopyIcon,
  InfoIcon,
  LightbulbIcon,
  PlayIcon,
  ZapIcon,
} from '../Icons/UiIcons.jsx';
import './MarkdownReader.css';

const ALERT_TYPES = {
  '[!NOTE]': { label: 'Note', Icon: InfoIcon, className: 'md-alert--note' },
  '[!TIP]': { label: 'Engineering tip', Icon: LightbulbIcon, className: 'md-alert--tip' },
  '[!IMPORTANT]': { label: 'Key principle', Icon: ZapIcon, className: 'md-alert--important' },
  '[!WARNING]': { label: 'Common pitfall', Icon: AlertTriangleIcon, className: 'md-alert--warning' },
  '[!CAUTION]': { label: 'Critical caution', Icon: AlertOctagonIcon, className: 'md-alert--caution' },
};

export default function MarkdownReader({ content, sourceFile, onTryCodeInIDE }) {
  const [copiedSnippet, setCopiedSnippet] = useState(null);

  if (!content) return null;

  const handleCopy = (codeText) => {
    navigator.clipboard?.writeText(codeText);
    setCopiedSnippet(codeText);
    setTimeout(() => setCopiedSnippet(null), 1800);
  };

  return (
    <article className="md-reader">
      <div className="md-reader__body">
        <ReactMarkdown
          remarkPlugins={[remarkMath, remarkGfm]}
          rehypePlugins={[rehypeKatex]}
          components={{
            blockquote({ children }) {
              // Detect GitHub-style alert syntax: > [!NOTE] ...
              const childArray = Array.isArray(children) ? children : [children];
              let rawFirstText = '';
              try {
                const firstP = childArray.find((c) => c?.props?.children);
                if (firstP) {
                  const pChildren = Array.isArray(firstP.props.children)
                    ? firstP.props.children
                    : [firstP.props.children];
                  if (typeof pChildren[0] === 'string') {
                    rawFirstText = pChildren[0].trim();
                  }
                }
              } catch {
                // fallback to standard blockquote
              }

              const matchedKey = Object.keys(ALERT_TYPES).find((k) =>
                rawFirstText.startsWith(k)
              );

              if (matchedKey) {
                const alertMeta = ALERT_TYPES[matchedKey];
                const AlertIcon = alertMeta.Icon;
                const cleanedChildren = childArray.map((c) => {
                  if (c?.props?.children) {
                    const pc = Array.isArray(c.props.children) ? [...c.props.children] : [c.props.children];
                    if (typeof pc[0] === 'string' && pc[0].trimStart().startsWith(matchedKey)) {
                      const idx = pc[0].indexOf(matchedKey);
                      pc[0] = (pc[0].slice(0, idx) + pc[0].slice(idx + matchedKey.length)).trimStart();
                      return { ...c, props: { ...c.props, children: pc } };
                    }
                  }
                  return c;
                });
                return (
                  <div className={`md-alert ${alertMeta.className}`}>
                    <div className="md-alert__header">
                      <AlertIcon size={15} />
                      <strong>{alertMeta.label}</strong>
                    </div>
                    <div className="md-alert__content">{cleanedChildren}</div>
                  </div>
                );
              }

              return <blockquote className="md-blockquote">{children}</blockquote>;
            },

            code({ inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || '');
              const codeString = String(children).replace(/\n$/, '');
              const isMultiLine = codeString.includes('\n') || Boolean(match);

              if (!inline && isMultiLine) {
                const lang = match ? match[1] : 'text';
                const isCopied = copiedSnippet === codeString;

                return (
                  <div className="md-codeblock">
                    <div className="md-codeblock__header">
                      <span className="md-codeblock__lang">{lang.toUpperCase()}</span>
                      <div className="md-codeblock__actions">
                        <button
                          type="button"
                          className="md-codeblock__btn"
                          onClick={() => handleCopy(codeString)}
                        >
                          {isCopied ? (
                            <>
                              <CheckIcon size={13} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <CopyIcon size={13} />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        {onTryCodeInIDE && (lang === 'c' || lang === 'python' || lang === 'py') && (
                          <button
                            type="button"
                            className="md-codeblock__btn md-codeblock__btn--try"
                            onClick={() => onTryCodeInIDE(codeString)}
                          >
                            <PlayIcon size={13} />
                            <span>Open in IDE</span>
                          </button>
                        )}
                      </div>
                    </div>
                    <pre className="md-codeblock__pre">
                      <code className={className} {...props}>
                        {children}
                      </code>
                    </pre>
                  </div>
                );
              }

              return (
                <code className="md-inline-code" {...props}>
                  {children}
                </code>
              );
            },

            table({ children }) {
              return (
                <div className="md-table-wrapper">
                  <table className="md-table">{children}</table>
                </div>
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      {sourceFile && (
        <footer className="md-reader__footer">
          <span className="md-reader__db-dot" aria-hidden="true" />
          <span className="md-reader__db-label">Source:</span>
          <code className="md-reader__db-path">{sourceFile}</code>
        </footer>
      )}
    </article>
  );
}
