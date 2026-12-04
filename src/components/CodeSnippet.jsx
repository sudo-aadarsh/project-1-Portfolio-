const TOKEN = {
  keyword:  'var(--color-field-ink)',
  type:     'var(--color-paper-2)',
  string:   'var(--color-paper)',
  number:   'var(--color-paper-3)',
  comment:  'color-mix(in oklab, var(--color-field-ink) 62%, transparent)',
  cyan:     'var(--color-paper)',
  white:    'var(--color-field-ink)',
  operator: 'var(--color-paper-2)',
};

const SNIPPETS = [
  {
    id: 'python',
    lang: 'Python',
    filename: 'aadarsh.py',
    lines: [
      [{ t: 'comment', v: '# System Identity // v2.6' }],
      [{ t: 'keyword', v: 'class ' }, { t: 'type', v: 'Developer' }, { t: 'white', v: ':' }],
      [{ t: 'white', v: '    name = ' }, { t: 'string', v: '"Aadarsh Jha"' }],
      [{ t: 'white', v: '    role = ' }, { t: 'string', v: '"Full-Stack Dev"' }],
      [{ t: 'white', v: '    stack = [' }, { t: 'string', v: '"React"' }, { t: 'white', v: ', ' }, { t: 'string', v: '"Python"' }, { t: 'white', v: ']' }],
      [{ t: 'white', v: '    repos = ' }, { t: 'number', v: '24' }],
      [{ t: 'white', v: '    motto = ' }, { t: 'string', v: '"Undertake it."' }],
      [{ t: 'white', v: '    status = ' }, { t: 'string', v: '"Building"' }],
    ],
  },
  {
    id: 'typescript',
    lang: 'TypeScript',
    filename: 'profile.ts',
    lines: [
      [{ t: 'comment', v: '// Runtime Config // 2026' }],
      [{ t: 'keyword', v: 'export const ' }, { t: 'cyan', v: 'aadarsh' }, { t: 'white', v: ' = {' }],
      [{ t: 'type', v: '  alias' }, { t: 'white', v: ': ' }, { t: 'string', v: '"sudo-aadarsh"' }, { t: 'white', v: ',' }],
      [{ t: 'type', v: '  exp' }, { t: 'white', v: ': ' }, { t: 'string', v: '"2+ Years"' }, { t: 'white', v: ',' }],
      [{ t: 'type', v: '  projects' }, { t: 'white', v: ': ' }, { t: 'number', v: '20' }, { t: 'white', v: ',' }],
      [{ t: 'type', v: '  passions' }, { t: 'white', v: ': [' }, { t: 'string', v: '"AI"' }, { t: 'white', v: ', ' }, { t: 'string', v: '"Systems"' }, { t: 'white', v: '],' }],
      [{ t: 'type', v: '  openToWork' }, { t: 'white', v: ': ' }, { t: 'keyword', v: 'true' }, { t: 'white', v: ',' }],
      [{ t: 'white', v: '};' }],
    ],
  },
];

function TokenLine({ tokens }) {
  return (
    <div className="leading-relaxed whitespace-pre truncate">
      {tokens.map((tok, i) => (
        <span key={i} style={{ color: TOKEN[tok.t] ?? TOKEN.white }}>
          {tok.v}
        </span>
      ))}
    </div>
  );
}

function CodeCard({ snippet }) {
  return (
    <div className="field-sheet p-6 md:p-8 flex flex-col justify-between min-w-0">
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-field-ink/20">
        <span className="font-mono text-sm text-field-ink font-medium">
          {snippet.filename}
        </span>
        <span className="text-xs text-field-ink/75 font-medium">
          {snippet.lang}
        </span>
      </div>

      <div className="flex items-start gap-4 font-mono text-xs md:text-sm overflow-x-auto">
        <div className="flex flex-col text-field-ink/45 select-none text-right min-w-[2ch] leading-relaxed">
          {snippet.lines.map((_, idx) => (
            <span key={idx}>{idx + 1}</span>
          ))}
        </div>

        <div className="flex-1 min-w-0">
          {snippet.lines.map((tokens, idx) => (
            <TokenLine key={idx} tokens={tokens} />
          ))}
        </div>
      </div>
    </div>
  );
}

const CodeSnippet = () => {
  return (
    <section id="code-snippet" className="py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {SNIPPETS.map((snippet) => (
          <CodeCard key={snippet.id} snippet={snippet} />
        ))}
      </div>
    </section>
  );
};

export default CodeSnippet;
