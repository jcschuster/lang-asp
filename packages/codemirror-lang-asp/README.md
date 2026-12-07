# codemirror-lang-asp

Answer Set Programming support for [CodeMirror 6](https://codemirror.net/), for the input
language of [clingo](https://potassco.org/clingo/): a Lezer parser with highlighting,
folding, indentation, completion of `#` directives, and Python or Lua highlighting
inside `#script` blocks.

```js
import {EditorView, basicSetup} from "codemirror"
import {asp} from "codemirror-lang-asp"

new EditorView({extensions: [basicSetup, asp()], parent: document.body})
```

## What it parses

The grammar parses what
[tree-sitter-clingo](https://github.com/potassco/tree-sitter-clingo) v1.0.8 parses, with
its operator precedence; where that grammar and clingo differ, it follows
tree-sitter-clingo. That includes syntax clingo 5.8 rejects (f-strings, `#sort`
aggregates, `#parts`, the projection `*`, `#show p/1. [true]`, digit grouping in numbers,
the escapes `\t`, `\r` and `\u{...}`, `_` and `(,)` in theory terms, theory guards
without braces) and programs clingo accepts that it rejects (a term definition after an
atom definition in `#theory`, variables in `#const`, an unterminated block comment). The
version is recorded in `package.json` under `clingo`, and a new release is followed when
it comes out.

What the tests check, and nothing more: every fixture in the repository's
`fixtures/valid/` parses without error nodes; every input of tree-sitter-clingo's test
corpus at v1.0.8 parses without error nodes, except those the corpus marks `:error`,
which produce one; and the trees in `test/*.txt` are as written. No comparison with clingo's syntax trees is made, and no other invalid
programs are checked to be rejected.

`%*! ... *%` doc comments are parsed as block comments.

## Files

Generated in the [lang-asp](https://github.com/jcschuster/lang-asp) repository by
`pnpm generate`:

- `src/keywords.ts`, the directives offered by completion, from tree-sitter-clingo's
  grammar.

Written by hand:

- `src/asp.grammar`, the Lezer grammar;
- `src/tokens.js`, the tokenizers for nesting block comments and `#script` bodies;
- `src/highlight.ts`, the highlighting tags;
- `src/index.ts`, the language, folding, indentation, completion and nested parsing.

In the repository, `spec/clingo/` holds the vendored tree-sitter-clingo files and what
`pnpm generate` derives from them, and `gen/out/asp.imported.grammar` that grammar as
lezer-import-tree-sitter converts it, kept for reference; the scripts in `gen/`,
`gen/rule-map.json`, the fixtures and the tests are written by hand.
