import {ExternalTokenizer} from "@lezer/lr"
import {BlockComment, Code, unknownDirective} from "./asp.grammar.terms"
import {directives} from "./keywords"

const percent = 37, star = 42, hash = 35, space = 32, tab = 9, cr = 13

// Nesting block comments `%* ... *%`, as consume_blockcomment in spec/clingo/scanner.c
// reads them. An unterminated one is no token.
export const blockComment = new ExternalTokenizer(input => {
  if (input.next != percent || input.peek(1) != star) return
  input.advance(2)
  for (let depth = 1; depth > 0;) {
    if (input.next < 0) return
    const char = input.next
    input.advance()
    if (char == percent && input.next == star) {
      input.advance()
      depth++
    } else if (char == star && input.next == percent) {
      input.advance()
      depth--
    }
  }
  input.acceptToken(BlockComment)
})

function isEnd(input, offset) {
  return input.peek(offset) == hash && input.peek(offset + 1) == 101 &&
    input.peek(offset + 2) == 110 && input.peek(offset + 3) == 100
}

// The body of `#script (lang) ... #end.`: everything up to the first `#end`, less the
// blanks right before it, as clingo's <script_body> rule (nongroundlexer.xch) takes it.
export const code = new ExternalTokenizer((input, stack) => {
  if (!stack.canShift(Code)) return
  let end = 0
  while (input.peek(end) >= 0 && !isEnd(input, end)) end++
  if (input.peek(end) >= 0)
    while (end > 0 && [space, tab, cr].includes(input.peek(end - 1))) end--
  if (end > 0) input.acceptToken(Code, end)
}, {contextual: true})

function isWordChar(char) {
  return char >= 48 && char <= 57 || char >= 65 && char <= 90 || char >= 97 && char <= 122 ||
    char == 95
}

// A `#` word that is no directive, as tree-sitter-clingo's _unknown_keyword. Never
// emits `never`.
export const directive = new ExternalTokenizer((input, stack) => {
  if (input.next != hash || !stack.canShift(unknownDirective)) return
  let end = 1
  while (isWordChar(input.peek(end))) end++
  if (end == 1) return
  let word = "#"
  for (let i = 1; i < end; i++) word += String.fromCharCode(input.peek(i))
  if (!directives.includes(word)) input.acceptToken(unknownDirective, end)
}, {contextual: true})
