# 8086 Visual Lab

[![CI](https://github.com/Azan-Ahmed/8086-visual-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/Azan-Ahmed/8086-visual-lab/actions/workflows/ci.yml)

![8086 Visual Lab stepping through the Lab 3.1 program, with registers, flags and console output](docs/screenshot.png)

A step-through bench for 8086 assembly, built for CSE 2206 (Microprocessors
and Assembly Language) labs at RUET. Write assembly in the browser, step
through it one instruction at a time, and watch every register, flag and
printed character change live — no DOSBox, no EMU8086 install, no build step.

**Live demo:** https://azan-ahmed.github.io/8086-visual-lab/

## Features

- **Editor with line numbers** and a highlight that follows the instruction
  about to execute; errors are reported with their line number as you type.
- **Step / Run / Reset** — run at an adjustable speed (1–60 steps/sec) and
  watch the console build character by character. Keyboard: `S` step, `R` run/pause.
- **Live CPU state** — AX, BX, CX, DX (with H/L byte halves), SI, DI, SP, BP
  in hex and decimal, plus ZF / SF / CF / OF flags. Registers that just
  changed are flashed.
- **DOS console** — `INT 21h` with `AH=02h` (print character in DL),
  `AH=09h` (print `$`-terminated string at DX) and `AH=4Ch` (exit).
- **Preloaded examples** — my own CSE 2206 Lab 3.1 and Lab 3.2 pattern
  programs, verbatim, plus a hello-string program and a `LOOP` A–Z demo.
- **Clear errors** — unsupported instructions, unknown labels, division by
  zero and unsupported `INT 21h` functions all fail with a line number and
  a plain-language message. Infinite loops are bounded, never hang the page.

### Supported assembly subset

`MOV LEA XCHG` · `ADD SUB INC DEC NEG CMP TEST` · `AND OR XOR NOT SHL SHR SAR` ·
`MUL IMUL DIV IDIV` · `PUSH POP CALL RET` ·
`JMP JE JNE JL JLE JG JGE JA JB JAE JBE JC JNC JO JNO JS JNS JCXZ` ·
`LOOP LOOPE LOOPNE` · `NOP HLT CBW CWD` · `INT 21h` (AH = 02h / 09h / 4Ch)

Labels, `DB`/`DW` data (including strings and `dup`), `offset`, `@data`,
character literals (`'A'`), hex (`2Ah`), binary (`1010b`), memory operands
(`[bx]`, `[si+2]`, `byte ptr [di]`) and `;` comments all work.
`.model` / `.stack` / `.data` / `.code` / `proc` / `endp` / `end` directives
are accepted and ignored, so lab code pastes in as-is.

## How to run

Open `index.html` in any browser — that's it. It works fully offline and
from `file://`, and deploys to GitHub Pages as-is (no build, no dependencies,
no CDNs, no webfonts).

To run the interpreter tests (Node, no packages needed):

```sh
node tests/interpreter.test.js
```

The tests prove the preloaded Lab 3.1 / 3.2 examples print exactly the
patterns traced from the source, and cover flags, jumps, `LOOP`, stack,
`CALL`/`RET`, data strings and error reporting.

## Tech

Plain HTML, CSS and vanilla JavaScript in three files (`index.html`,
`style.css`, `app.js`). The interpreter core in `app.js` is DOM-free, so the
same code that runs in the browser is exercised directly by the Node tests.

## Author

**Tafsirul Ahmed Azan** — Computer Science & Engineering, RUET.
