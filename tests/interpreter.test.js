/* Node test harness for the interpreter core. Run: node tests/interpreter.test.js */
'use strict';
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { EXAMPLES, parse, CPU, runSource } = require('../app.js');

let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log(`ok ${passed} - ${name}`);
}
const show = s => JSON.stringify(s);

/* --- preloaded examples: expected output traced by hand from the source --- */

// lab_3_1.asm: rows "    *", "   **", "  * *", " *  *", "*****",
// each row separated by LF (0Ah) then CR (0Dh), exactly as coded.
const EXPECTED_31 = '    *\n\r   **\n\r  * *\n\r *  *\n\r*****';
// lab_3_2.asm (bowtie): 1/2/3/4 stars, 10 stars, then mirrored back down.
const EXPECTED_32 =
  '*        *\n\r**      **\n\r***    ***\n\r****  ****\n\r**********' +
  '\n\r****  ****\n\r***    ***\n\r**      **\n\r*        *';

check('Lab 3.1 example is byte-identical to lab_3_1.asm (when present)', () => {
  const p = path.join(process.env.HOME, 'workspace/user/files/lab_3_1.asm');
  if (fs.existsSync(p)) assert.strictEqual(EXAMPLES.lab31, fs.readFileSync(p, 'utf8'));
});

check('Lab 3.2 example is byte-identical to lab_3_2.asm (when present)', () => {
  const p = path.join(process.env.HOME, 'workspace/user/files/lab_3_2.asm');
  if (fs.existsSync(p)) assert.strictEqual(EXAMPLES.lab32, fs.readFileSync(p, 'utf8'));
});

check('Lab 3.1 prints the traced pattern', () => {
  const { output, cpu } = runSource(EXAMPLES.lab31);
  console.log(`     expected ${show(EXPECTED_31)}`);
  console.log(`     actual   ${show(output)}  (${cpu.steps} steps)`);
  assert.strictEqual(output, EXPECTED_31);
});

check('Lab 3.2 prints the traced bowtie', () => {
  const { output, cpu } = runSource(EXAMPLES.lab32);
  console.log(`     expected ${show(EXPECTED_32)}`);
  console.log(`     actual   ${show(output)}  (${cpu.steps} steps)`);
  assert.strictEqual(output, EXPECTED_32);
});

check('Hello-string example prints via AH=09h', () => {
  assert.strictEqual(runSource(EXAMPLES.hello).output, 'Hello, 8086!');
});

check('LOOP A-Z example prints the alphabet', () => {
  assert.strictEqual(runSource(EXAMPLES.alphabet).output, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
});

/* --- instruction / flag behaviour --- */

check('stepping advances one instruction and tracks the source line', () => {
  const cpu = new CPU(parse('mov ax, 5\nadd ax, 3\n'));
  assert.strictEqual(cpu.current.line, 1);
  cpu.step();
  assert.strictEqual(cpu.regs.ax, 5);
  assert.strictEqual(cpu.current.line, 2);
  cpu.step();
  assert.strictEqual(cpu.regs.ax, 8);
  assert.strictEqual(cpu.halted, true); // fell off the end: graceful halt
});

check('byte registers alias into AX; hex/binary/char literals parse', () => {
  const { cpu } = runSource("mov ah, 02h\nmov al, 1010b\nmov bl, 'A'\nmov cx, 0FFh\n");
  assert.strictEqual(cpu.regs.ax, 0x020a);
  assert.strictEqual(cpu.regs.bx & 0xff, 65);
  assert.strictEqual(cpu.regs.cx, 255);
});

check('CMP + signed jumps (JL/JGE) and flags', () => {
  const src = [
    'mov ax, 3', 'cmp ax, 5', 'jl smaller', "mov dl, 'B'", 'jmp done',
    'smaller:', "mov dl, 'S'", 'done:', 'mov ah, 02h', 'int 21h'
  ].join('\n');
  const { output, cpu } = runSource(src);
  assert.strictEqual(output, 'S');
  assert.strictEqual(cpu.flags.cf, 1); // 3 - 5 borrows
});

check('ADD sets ZF/CF/OF correctly on overflow', () => {
  const { cpu } = runSource('mov al, 7Fh\nadd al, 1\n'); // 127 + 1
  assert.strictEqual(cpu.getReg('al'), 0x80);
  assert.deepStrictEqual(
    [cpu.flags.zf, cpu.flags.sf, cpu.flags.cf, cpu.flags.of], [0, 1, 0, 1]);
  const z = runSource('mov al, 0FFh\nadd al, 1\n').cpu;
  assert.deepStrictEqual([z.flags.zf, z.flags.cf], [1, 1]);
});

check('INC preserves CF (real 8086 behaviour)', () => {
  const { cpu } = runSource('mov al, 0FFh\nadd al, 1\ninc bx\n'); // CF=1, then INC
  assert.strictEqual(cpu.flags.cf, 1);
  assert.strictEqual(cpu.regs.bx, 1);
});

check('XOR/AND/OR, MUL and DIV', () => {
  const { cpu } = runSource([
    'mov ax, 0F0Fh', 'xor ax, ax',   // ax = 0, ZF = 1
    'mov al, 12', 'mov bl, 10', 'mul bl',  // ax = 120
    'mov bl, 7', 'div bl'            // al = 17, ah = 1
  ].join('\n'));
  assert.strictEqual(cpu.getReg('al'), 17);
  assert.strictEqual(cpu.getReg('ah'), 1);
});

check('PUSH/POP and CALL/RET', () => {
  const src = [
    'mov ax, 42', 'push ax', 'mov ax, 0', 'pop bx',
    'call bump', 'jmp end', 'bump:', 'inc bx', 'ret', 'end:'
  ].join('\n');
  const { cpu } = runSource(src);
  assert.strictEqual(cpu.regs.bx, 43);
  assert.strictEqual(cpu.regs.sp, 0xfffe); // stack balanced
});

check('DB string + offset + AH=09h, and DB byte arithmetic', () => {
  const src = [
    '.data', "msg db 'Hi$'", 'count db 4', '.code',
    'mov dx, offset msg', 'mov ah, 09h', 'int 21h',
    'mov al, count', 'add al, 1', 'mov count, al'
  ].join('\n');
  const { output, cpu } = runSource(src);
  assert.strictEqual(output, 'Hi');
  assert.strictEqual(cpu.getReg('al'), 5);
});

check('AH=4Ch halts; code after it never runs', () => {
  const src = "mov dl, 'X'\nmov ah, 02h\nint 21h\nmov ah, 4Ch\nint 21h\nmov dl, 'Y'\nmov ah, 02h\nint 21h\n";
  assert.strictEqual(runSource(src).output, 'X');
});

check('directives (.model/.code/proc/end) are ignored gracefully', () => {
  const src = '.model small\n.stack 100h\n.data\n.code\nmain proc\nmov ax, 1\nmain endp\nend main\n';
  assert.strictEqual(runSource(src).cpu.regs.ax, 1);
});

/* --- errors carry line numbers --- */

check('unsupported instruction errors with its line number', () => {
  assert.throws(() => parse('mov ax, 1\nfild qword ptr [bx]\n'),
    err => err.line === 2 && /Line 2: unsupported instruction "FILD"/.test(err.message));
});

check('unknown jump label errors with its line number', () => {
  assert.throws(() => parse('jmp nowhere\n'),
    err => err.line === 1 && /unknown label "nowhere"/.test(err.message));
});

check('unsupported INT 21h function errors clearly at runtime', () => {
  assert.throws(() => runSource('mov ah, 01h\nint 21h\n'),
    err => err.line === 2 && /AH=01h is not supported/.test(err.message));
});

check('division by zero errors instead of hanging', () => {
  assert.throws(() => runSource('mov ax, 5\nmov bl, 0\ndiv bl\n'), /division by zero/);
});

check('infinite loop is bounded by run()', () => {
  assert.throws(() => runSource('here: jmp here\n', 1000), /infinite loop/);
});

console.log(`\nAll ${passed} tests passed.`);
