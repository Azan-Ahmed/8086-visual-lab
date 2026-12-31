/* 8086 Visual Lab — a small, dependency-free 8086 subset interpreter.
   The interpreter core is DOM-free (and exported for Node tests);
   the UI at the bottom only runs in a browser. */
'use strict';

/* ============================== examples ============================== */
/* Lab 3.1 / 3.2 below are the author's own CSE 2206 lab sources, verbatim. */
const EXAMPLES = {
  lab31: ".model small \r\n.stack 100h\r\n.data\r\n.code\r\nmain proc\r\n\r\nmov ah, 02h\r\n\r\n;4 space\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\n;star\r\nmov dl,2Ah \r\nint 21h \r\n\r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h\r\n;3 space\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\n;star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h    \r\n\r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h\r\n;2 space\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\n;star\r\nmov dl,2Ah \r\nint 21h  \r\n;1 space\r\nmov dl,20h \r\nint 21h\r\n;star\r\nmov dl,2Ah \r\nint 21h \r\n        \r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h\r\n;1 space\r\nmov dl,20h \r\nint 21h\r\n;star\r\nmov dl,2Ah \r\nint 21h \r\n;2 space\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\n;star\r\nmov dl,2Ah \r\nint 21h  \r\n\r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n\r\n\r\nmain endp\r\nend main                   \r\n",
  lab32: ".model small \r\n.stack 100h\r\n.data\r\n.code\r\nmain proc\r\n\r\nmov ah, 02h\r\n \r\n \r\n;1 star\r\nmov dl,2Ah \r\nint 21h\r\n;8 space\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\n;1 star\r\nmov dl,2Ah \r\nint 21h\r\n\r\n\r\n \r\n \r\n \r\n \r\n\r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h \r\n;2 star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n;6 space\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\n;2 star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n    \r\n\r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h \r\n;3star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n;4 space\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\n;3star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n\r\n        \r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h\r\n;4star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h \r\n;2 space\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\n;4star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h \r\n\r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h\r\n;10star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h \r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h       \r\n\r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h\r\n;4star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h \r\n;2 space\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\n;4star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n\r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h \r\n;3star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n;4 space\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\n;3star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n        \r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h \r\n;2 star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n;6 space\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\n;2 star\r\nmov dl,2Ah \r\nint 21h\r\nmov dl,2Ah \r\nint 21h\r\n  \r\n;new line\r\nmov dl,0Ah \r\nint 21h \r\nmov dl,0Dh \r\nint 21h\r\n;1 star\r\nmov dl,2Ah \r\nint 21h\r\n;8 space\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h \r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\nmov dl,20h \r\nint 21h\r\n;1 star\r\nmov dl,2Ah \r\nint 21h      \r\n        \r\n\r\nmain endp\r\nend main                   \r\n",
  hello: [
    '.model small',
    '.stack 100h',
    '.data',
    "msg db 'Hello, 8086!$'",
    '.code',
    'main proc',
    '    mov ax, @data',
    '    mov ds, ax',
    '    mov ah, 09h      ; print $-terminated string',
    '    lea dx, msg',
    '    int 21h',
    '    mov ah, 4Ch      ; exit to DOS',
    '    int 21h',
    'main endp',
    'end main',
    ''
  ].join('\n'),
  alphabet: [
    '; Print A-Z with LOOP: CX counts down, DL walks the alphabet.',
    '.model small',
    '.code',
    'main proc',
    '    mov cx, 26',
    "    mov dl, 'A'",
    '    mov ah, 02h',
    'next:',
    '    int 21h',
    '    inc dl',
    '    loop next',
    '    mov ah, 4Ch',
    '    int 21h',
    'main endp',
    'end main',
    ''
  ].join('\n')
};

/* ============================== parser ============================== */
const REG16 = ['ax', 'bx', 'cx', 'dx', 'si', 'di', 'sp', 'bp', 'ds', 'es', 'ss', 'cs'];
const REG8 = ['ah', 'al', 'bh', 'bl', 'ch', 'cl', 'dh', 'dl'];
const MNEMONICS = new Set((
  'mov lea xchg add sub inc dec neg cmp test and or xor not shl shr sal sar ' +
  'mul imul div idiv push pop call ret jmp je jz jne jnz jl jnge jge jnl jg jnle ' +
  'jle jng ja jnbe jae jnb jb jnae jbe jna jc jnc jo jno js jns loop loope loopz ' +
  'loopne loopnz jcxz nop hlt int cbw cwd'
).split(' '));
const JUMPS = new Set((
  'jmp je jz jne jnz jl jnge jge jnl jg jnle jle jng ja jnbe jae jnb jb jnae jbe ' +
  'jna jc jnc jo jno js jns loop loope loopz loopne loopnz jcxz call'
).split(' '));

class AsmError extends Error {
  constructor(message, line) {
    super(line ? `Line ${line}: ${message}` : message);
    this.line = line || null;
  }
}

/* Remove a ; comment, respecting '...' and "..." literals. */
function stripComment(line) {
  let quote = null;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) { if (c === quote) quote = null; }
    else if (c === "'" || c === '"') quote = c;
    else if (c === ';') return line.slice(0, i);
  }
  return line;
}

/* Split on top-level commas (not inside quotes / brackets / parens). */
function splitOperands(text) {
  const parts = [];
  let cur = '', quote = null, depth = 0;
  for (const c of text) {
    if (quote) { cur += c; if (c === quote) quote = null; continue; }
    if (c === "'" || c === '"') { quote = c; cur += c; continue; }
    if (c === '[' || c === '(') depth++;
    if (c === ']' || c === ')') depth--;
    if (c === ',' && depth === 0) { parts.push(cur.trim()); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim() !== '') parts.push(cur.trim());
  return parts;
}

/* Parse an immediate: decimal, 2Ah / 0FFh hex, 1010b binary, 0x1F, 'A', -5. */
function parseNumber(token) {
  const t = token.trim();
  if (/^'(.)'$/.test(t) || /^"(.)"$/.test(t)) return t.charCodeAt(1);
  let sign = 1, s = t;
  if (s.startsWith('-')) { sign = -1; s = s.slice(1); }
  else if (s.startsWith('+')) s = s.slice(1);
  let v = null;
  if (/^0x[0-9a-f]+$/i.test(s)) v = parseInt(s, 16);
  else if (/^[0-9][0-9a-f]*h$/i.test(s)) v = parseInt(s.slice(0, -1), 16);
  else if (/^[01]+b$/i.test(s)) v = parseInt(s.slice(0, -1), 2);
  else if (/^[0-7]+[oq]$/i.test(s)) v = parseInt(s.slice(0, -1), 8);
  else if (/^[0-9]+d?$/i.test(s)) v = parseInt(s, 10);
  return v === null ? null : sign * v;
}

/**
 * Parse assembly source into { instructions, labels, dataLabels, memory }.
 * Throws AsmError (with line number) on anything unsupported.
 */
function parse(source) {
  const memory = new Uint8Array(65536);
  const dataLabels = {};   // name -> { offset, size }  size 1 = DB, 2 = DW
  const labels = {};       // name -> instruction index
  const instructions = []; // { line, text, mnemonic, operands }
  let dataPtr = 0;

  const lines = String(source).replace(/\r\n?/g, '\n').split('\n');

  function emitData(size, items, lineNo) {
    for (const raw of items) {
      const item = raw.trim();
      const dup = item.match(/^(\d+)\s+dup\s*\((.*)\)$/i);
      if (dup) {
        const inner = splitOperands(dup[2]);
        for (let i = 0; i < Number(dup[1]); i++) emitData(size, inner, lineNo);
        continue;
      }
      if (/^'.*'$/.test(item) || /^".*"$/.test(item)) {
        const str = item.slice(1, -1);
        if (size === 2 && str.length > 2)
          throw new AsmError(`string "${str}" does not fit in a DW`, lineNo);
        for (const ch of str) { memory[dataPtr++] = ch.charCodeAt(0) & 0xff; }
        if (size === 2 && str.length === 1) memory[dataPtr++] = 0;
        continue;
      }
      if (item === '?') { dataPtr += size; continue; }
      const v = parseNumber(item);
      if (v === null) throw new AsmError(`cannot understand data value "${item}"`, lineNo);
      memory[dataPtr++] = v & 0xff;
      if (size === 2) memory[dataPtr++] = (v >> 8) & 0xff;
    }
  }

  lines.forEach((rawLine, idx) => {
    const lineNo = idx + 1;
    let text = stripComment(rawLine).trim();
    if (!text) return;

    // Assembler directives we accept and ignore.
    if (/^\.(model|stack|data|code|486|586|386|8086|radix)\b/i.test(text)) return;
    if (/^(assume|public|extrn|org)\b/i.test(text)) return;
    if (/^end(\s+\w+)?$/i.test(text)) return; // but "end:" is a label, not the directive
    if (/^\w+\s+(proc|endp)\b/i.test(text)) return;

    // Data definition:  name db ...   /   name: dw ...
    let m = text.match(/^(?:(\w+)\s*:?\s+)?(db|dw)\b\s*(.*)$/i);
    if (m && m[3] !== undefined && (m[1] || /^(db|dw)\b/i.test(text))) {
      const size = m[2].toLowerCase() === 'db' ? 1 : 2;
      if (m[1]) {
        const name = m[1].toLowerCase();
        if (dataLabels[name]) throw new AsmError(`duplicate data label "${m[1]}"`, lineNo);
        dataLabels[name] = { offset: dataPtr, size };
      }
      if (!m[3]) throw new AsmError(`${m[2].toUpperCase()} needs at least one value`, lineNo);
      emitData(size, splitOperands(m[3]), lineNo);
      return;
    }

    // Code label(s):  name:  [instruction]
    while ((m = text.match(/^([A-Za-z_]\w*)\s*:\s*(.*)$/))) {
      const name = m[1].toLowerCase();
      if (name in labels) throw new AsmError(`duplicate label "${m[1]}"`, lineNo);
      labels[name] = instructions.length;
      text = m[2].trim();
      if (!text) return;
    }

    const sp = text.search(/\s/);
    const mnemonic = (sp === -1 ? text : text.slice(0, sp)).toLowerCase();
    const operandText = sp === -1 ? '' : text.slice(sp).trim();
    if (!MNEMONICS.has(mnemonic))
      throw new AsmError(
        `unsupported instruction "${mnemonic.toUpperCase()}". ` +
        'This lab covers the CSE 2206 subset (MOV, ADD, CMP, jumps, LOOP, INT 21h, …).',
        lineNo);
    instructions.push({
      line: lineNo, text: rawLine.trim(), mnemonic,
      operands: operandText ? splitOperands(operandText) : []
    });
  });

  // Every jump/call target must exist — catch typos before running.
  for (const ins of instructions) {
    if (JUMPS.has(ins.mnemonic)) {
      const target = (ins.operands[0] || '').toLowerCase();
      if (!(target in labels))
        throw new AsmError(`jump to unknown label "${ins.operands[0] || ''}"`, ins.line);
    }
  }
  return { instructions, labels, dataLabels, memory };
}

/* ============================== CPU ============================== */
const mask = bits => (bits === 8 ? 0xff : 0xffff);

class CPU {
  constructor(program) {
    this.program = program;
    this.memory = program.memory.slice(); // fresh copy: reset restores data
    this.regs = { ax: 0, bx: 0, cx: 0, dx: 0, si: 0, di: 0, sp: 0xfffe, bp: 0, ds: 0, es: 0, ss: 0, cs: 0 };
    this.flags = { zf: 0, sf: 0, cf: 0, of: 0 };
    this.ip = 0;            // index into instructions
    this.output = '';
    this.halted = program.instructions.length === 0;
    this.steps = 0;
    this.lastLine = null;   // source line most recently executed
  }

  get current() { return this.halted ? null : this.program.instructions[this.ip] || null; }

  getReg(name) {
    name = name.toLowerCase();
    if (REG16.includes(name)) return this.regs[name];
    const parent = this.regs[name[0] + 'x'];
    return name[1] === 'h' ? (parent >> 8) & 0xff : parent & 0xff;
  }
  setReg(name, value) {
    name = name.toLowerCase();
    if (REG16.includes(name)) { this.regs[name] = value & 0xffff; return; }
    const p = name[0] + 'x';
    this.regs[p] = name[1] === 'h'
      ? (this.regs[p] & 0x00ff) | ((value & 0xff) << 8)
      : (this.regs[p] & 0xff00) | (value & 0xff);
  }

  readMem(addr, bits) {
    addr &= 0xffff;
    return bits === 8 ? this.memory[addr]
      : this.memory[addr] | (this.memory[(addr + 1) & 0xffff] << 8);
  }
  writeMem(addr, value, bits) {
    addr &= 0xffff;
    this.memory[addr] = value & 0xff;
    if (bits === 16) this.memory[(addr + 1) & 0xffff] = (value >> 8) & 0xff;
  }

  /* Classify an operand token. */
  operand(token, line) {
    let t = token.trim();
    let sizeHint = null;
    const ptr = t.match(/^(byte|word)\s+ptr\s+(.*)$/i);
    if (ptr) { sizeHint = ptr[1].toLowerCase() === 'byte' ? 8 : 16; t = ptr[2].trim(); }
    const low = t.toLowerCase();
    if (REG16.includes(low)) return { kind: 'reg', name: low, bits: 16 };
    if (REG8.includes(low)) return { kind: 'reg', name: low, bits: 8 };
    if (/^offset\s+\w+$/i.test(t)) {
      const name = t.split(/\s+/)[1].toLowerCase();
      const d = this.program.dataLabels[name];
      if (!d) throw new AsmError(`offset of unknown data label "${name}"`, line);
      return { kind: 'imm', value: d.offset, bits: 16 };
    }
    if (low === '@data') return { kind: 'imm', value: 0, bits: 16 };
    if (t.startsWith('[') && t.endsWith(']'))
      return { kind: 'mem', addr: this.address(t.slice(1, -1), line), bits: sizeHint };
    if (this.program.dataLabels[low]) {
      const d = this.program.dataLabels[low];
      return { kind: 'mem', addr: d.offset, bits: sizeHint || d.size * 8 };
    }
    const num = parseNumber(t);
    if (num !== null) return { kind: 'imm', value: num, bits: sizeHint };
    throw new AsmError(`cannot understand operand "${token}"`, line);
  }

  /* Effective address inside [ ... ]: regs, numbers and labels, +/- joined. */
  address(expr, line) {
    const terms = expr.replace(/-/g, '+-').split('+').map(s => s.trim()).filter(Boolean);
    let addr = 0;
    for (const term of terms) {
      const low = term.toLowerCase();
      if (REG16.includes(low)) addr += this.regs[low];
      else if (this.program.dataLabels[low]) addr += this.program.dataLabels[low].offset;
      else {
        const n = parseNumber(term);
        if (n === null) throw new AsmError(`cannot understand address "[${expr}]"`, line);
        addr += n;
      }
    }
    return addr & 0xffff;
  }

  read(op, bits) {
    if (op.kind === 'reg') return this.getReg(op.name);
    if (op.kind === 'imm') return op.value & mask(bits);
    return this.readMem(op.addr, bits);
  }
  write(op, value, bits, line) {
    if (op.kind === 'reg') this.setReg(op.name, value);
    else if (op.kind === 'mem') this.writeMem(op.addr, value, bits);
    else throw new AsmError('destination cannot be an immediate value', line);
  }

  setSZ(result, bits) {
    result &= mask(bits);
    this.flags.zf = result === 0 ? 1 : 0;
    this.flags.sf = (result >> (bits - 1)) & 1;
    return result;
  }
  flagsAdd(a, b, bits, carryIn = 0) {
    const full = a + b + carryIn;
    const result = full & mask(bits);
    this.flags.cf = full > mask(bits) ? 1 : 0;
    const sign = 1 << (bits - 1);
    this.flags.of = ((a ^ result) & (b ^ result) & sign) ? 1 : 0;
    return this.setSZ(result, bits);
  }
  flagsSub(a, b, bits) {
    const result = (a - b) & mask(bits);
    this.flags.cf = a < b ? 1 : 0;
    const sign = 1 << (bits - 1);
    this.flags.of = ((a ^ b) & (a ^ result) & sign) ? 1 : 0;
    return this.setSZ(result, bits);
  }
  flagsLogic(result, bits) {
    this.flags.cf = 0; this.flags.of = 0;
    return this.setSZ(result, bits);
  }

  push(value) {
    this.regs.sp = (this.regs.sp - 2) & 0xffff;
    this.writeMem(this.regs.sp, value, 16);
  }
  pop() {
    const v = this.readMem(this.regs.sp, 16);
    this.regs.sp = (this.regs.sp + 2) & 0xffff;
    return v;
  }

  condition(mnemonic) {
    const { zf, sf, cf, of } = this.flags;
    switch (mnemonic) {
      case 'jmp': return true;
      case 'je': case 'jz': return zf === 1;
      case 'jne': case 'jnz': return zf === 0;
      case 'jl': case 'jnge': return sf !== of;
      case 'jge': case 'jnl': return sf === of;
      case 'jg': case 'jnle': return zf === 0 && sf === of;
      case 'jle': case 'jng': return zf === 1 || sf !== of;
      case 'ja': case 'jnbe': return cf === 0 && zf === 0;
      case 'jae': case 'jnb': case 'jnc': return cf === 0;
      case 'jb': case 'jnae': case 'jc': return cf === 1;
      case 'jbe': case 'jna': return cf === 1 || zf === 1;
      case 'jo': return of === 1;
      case 'jno': return of === 0;
      case 'js': return sf === 1;
      case 'jns': return sf === 0;
      case 'jcxz': return this.regs.cx === 0;
      default: return false;
    }
  }

  interrupt(num, line) {
    if (num === 0x20) { this.halted = true; return; }
    if (num !== 0x21)
      throw new AsmError(`INT ${num.toString(16)}h is not supported — only INT 21h (and INT 20h to exit)`, line);
    const ah = this.getReg('ah');
    if (ah === 0x02) {
      this.output += String.fromCharCode(this.getReg('dl'));
    } else if (ah === 0x09) {
      let addr = this.regs.dx & 0xffff, guard = 0;
      while (guard++ < 65536) {
        const byte = this.memory[addr];
        if (byte === 0x24 /* $ */ || byte === 0) break;
        this.output += String.fromCharCode(byte);
        addr = (addr + 1) & 0xffff;
      }
    } else if (ah === 0x4c) {
      this.halted = true;
    } else {
      throw new AsmError(
        `INT 21h with AH=${ah.toString(16).toUpperCase().padStart(2, '0')}h is not supported. ` +
        'Supported: AH=02h (print char), AH=09h (print string), AH=4Ch (exit).', line);
    }
  }

  /** Execute one instruction. Returns false when already halted. */
  step() {
    if (this.halted) return false;
    const ins = this.program.instructions[this.ip];
    if (!ins) { this.halted = true; return false; }
    const line = ins.line;
    // Jump/call/loop operands are code labels, not values — don't parse them.
    const ops = JUMPS.has(ins.mnemonic)
      ? ins.operands.map(() => ({ kind: 'label', bits: null }))
      : ins.operands.map(t => this.operand(t, line));
    const bits = (ops.find(o => o.bits) || {}).bits || 16;
    const need = n => {
      if (ops.length !== n)
        throw new AsmError(`${ins.mnemonic.toUpperCase()} expects ${n} operand${n === 1 ? '' : 's'}, got ${ops.length}`, line);
    };
    let nextIp = this.ip + 1;
    const jumpTarget = () => this.program.labels[ins.operands[0].toLowerCase()];

    switch (ins.mnemonic) {
      case 'nop': break;
      case 'hlt': this.halted = true; break;
      case 'mov': need(2); this.write(ops[0], this.read(ops[1], bits), bits, line); break;
      case 'lea': {
        need(2);
        const src = ins.operands[1].trim();
        let addr;
        if (src.startsWith('[')) addr = this.address(src.slice(1, -1), line);
        else if (this.program.dataLabels[src.toLowerCase()]) addr = this.program.dataLabels[src.toLowerCase()].offset;
        else throw new AsmError(`LEA needs a memory label, got "${src}"`, line);
        this.write(ops[0], addr, 16, line);
        break;
      }
      case 'xchg': {
        need(2);
        const a = this.read(ops[0], bits), b = this.read(ops[1], bits);
        this.write(ops[0], b, bits, line); this.write(ops[1], a, bits, line);
        break;
      }
      case 'add': need(2); this.write(ops[0], this.flagsAdd(this.read(ops[0], bits), this.read(ops[1], bits), bits), bits, line); break;
      case 'sub': need(2); this.write(ops[0], this.flagsSub(this.read(ops[0], bits), this.read(ops[1], bits), bits), bits, line); break;
      case 'cmp': need(2); this.flagsSub(this.read(ops[0], bits), this.read(ops[1], bits), bits); break;
      case 'test': need(2); this.flagsLogic(this.read(ops[0], bits) & this.read(ops[1], bits), bits); break;
      case 'and': need(2); this.write(ops[0], this.flagsLogic(this.read(ops[0], bits) & this.read(ops[1], bits), bits), bits, line); break;
      case 'or':  need(2); this.write(ops[0], this.flagsLogic(this.read(ops[0], bits) | this.read(ops[1], bits), bits), bits, line); break;
      case 'xor': need(2); this.write(ops[0], this.flagsLogic(this.read(ops[0], bits) ^ this.read(ops[1], bits), bits), bits, line); break;
      case 'inc': case 'dec': {
        need(1);
        const cf = this.flags.cf;
        const v = this.read(ops[0], bits);
        const r = ins.mnemonic === 'inc' ? this.flagsAdd(v, 1, bits) : this.flagsSub(v, 1, bits);
        this.flags.cf = cf; // INC/DEC leave CF alone on real hardware
        this.write(ops[0], r, bits, line);
        break;
      }
      case 'neg': need(1); this.write(ops[0], this.flagsSub(0, this.read(ops[0], bits), bits), bits, line); break;
      case 'not': need(1); this.write(ops[0], ~this.read(ops[0], bits) & mask(bits), bits, line); break;
      case 'shl': case 'sal': case 'shr': case 'sar': {
        need(2);
        const count = this.read(ops[1], 8) & 31;
        let v = this.read(ops[0], bits);
        for (let i = 0; i < count; i++) {
          if (ins.mnemonic === 'shr') { this.flags.cf = v & 1; v = (v >> 1) & mask(bits); }
          else if (ins.mnemonic === 'sar') {
            this.flags.cf = v & 1;
            v = ((v >> 1) | (v & (1 << (bits - 1)))) & mask(bits);
          } else { this.flags.cf = (v >> (bits - 1)) & 1; v = (v << 1) & mask(bits); }
        }
        if (count) this.setSZ(v, bits);
        this.write(ops[0], v, bits, line);
        break;
      }
      case 'mul': case 'imul': {
        need(1);
        const signed = ins.mnemonic === 'imul';
        const toSigned = (v, b) => (v & (1 << (b - 1))) ? v - (1 << b) : v;
        if (bits === 8) {
          const a = signed ? toSigned(this.getReg('al'), 8) : this.getReg('al');
          const b = signed ? toSigned(this.read(ops[0], 8), 8) : this.read(ops[0], 8);
          const r = a * b;
          this.regs.ax = r & 0xffff;
          this.flags.cf = this.flags.of = (r !== (signed ? toSigned(r & 0xff, 8) : r & 0xff)) ? 1 : 0;
        } else {
          const a = signed ? toSigned(this.regs.ax, 16) : this.regs.ax;
          const b = signed ? toSigned(this.read(ops[0], 16), 16) : this.read(ops[0], 16);
          const r = a * b;
          this.regs.ax = r & 0xffff;
          this.regs.dx = Math.floor(r / 65536) & 0xffff;
          this.flags.cf = this.flags.of =
            (r !== (signed ? toSigned(r & 0xffff, 16) : r & 0xffff)) ? 1 : 0;
        }
        break;
      }
      case 'div': case 'idiv': {
        need(1);
        const signed = ins.mnemonic === 'idiv';
        const divisorRaw = this.read(ops[0], bits);
        if (divisorRaw === 0) throw new AsmError('division by zero', line);
        const toSigned = (v, b) => (v & (1 << (b - 1))) ? v - (1 << b) : v;
        if (bits === 8) {
          const dividend = signed ? toSigned(this.regs.ax, 16) : this.regs.ax;
          const divisor = signed ? toSigned(divisorRaw, 8) : divisorRaw;
          const q = Math.trunc(dividend / divisor), r = dividend % divisor;
          if (signed ? (q < -128 || q > 127) : q > 0xff)
            throw new AsmError('divide overflow: quotient does not fit in AL', line);
          this.setReg('al', q); this.setReg('ah', r);
        } else {
          const raw = this.regs.dx * 65536 + this.regs.ax;
          const dividend = signed ? (raw >= 2 ** 31 ? raw - 2 ** 32 : raw) : raw;
          const divisor = signed ? toSigned(divisorRaw, 16) : divisorRaw;
          const q = Math.trunc(dividend / divisor), r = dividend % divisor;
          if (signed ? (q < -32768 || q > 32767) : q > 0xffff)
            throw new AsmError('divide overflow: quotient does not fit in AX', line);
          this.regs.ax = q & 0xffff; this.regs.dx = r & 0xffff;
        }
        break;
      }
      case 'push': need(1); this.push(this.read(ops[0], 16)); break;
      case 'pop': need(1); this.write(ops[0], this.pop(), 16, line); break;
      case 'call': need(1); this.push(nextIp); nextIp = jumpTarget(); break;
      case 'ret': nextIp = this.pop(); break;
      case 'loop': case 'loope': case 'loopz': case 'loopne': case 'loopnz': {
        need(1);
        this.regs.cx = (this.regs.cx - 1) & 0xffff;
        const zfOk = ins.mnemonic === 'loop' ? true
          : (ins.mnemonic === 'loope' || ins.mnemonic === 'loopz') ? this.flags.zf === 1
          : this.flags.zf === 0;
        if (this.regs.cx !== 0 && zfOk) nextIp = jumpTarget();
        break;
      }
      case 'cbw': this.setReg('ah', this.getReg('al') & 0x80 ? 0xff : 0); break;
      case 'cwd': this.regs.dx = this.regs.ax & 0x8000 ? 0xffff : 0; break;
      case 'int': need(1); this.interrupt(this.read(ops[0], 8), line); break;
      default:
        if (JUMPS.has(ins.mnemonic)) { need(1); if (this.condition(ins.mnemonic)) nextIp = jumpTarget(); }
        else throw new AsmError(`unsupported instruction "${ins.mnemonic.toUpperCase()}"`, line);
    }

    this.lastLine = line;
    this.steps++;
    this.ip = nextIp;
    if (this.ip >= this.program.instructions.length) this.halted = true;
    return true;
  }

  /** Run to completion (bounded, so an infinite loop cannot hang the page). */
  run(maxSteps = 1000000) {
    let n = 0;
    while (!this.halted) {
      if (++n > maxSteps)
        throw new AsmError(`stopped after ${maxSteps.toLocaleString()} steps — infinite loop?`, this.current?.line);
      this.step();
    }
    return this.output;
  }
}

/** Convenience: parse + run, return { cpu, output }. */
function runSource(source, maxSteps) {
  const cpu = new CPU(parse(source));
  cpu.run(maxSteps);
  return { cpu, output: cpu.output };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { EXAMPLES, parse, CPU, runSource, AsmError, parseNumber };
}

/* ============================== UI (browser only) ============================== */
if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  const sourceEl = $('source'), gutterEl = $('gutter'), backdropEl = $('backdrop');
  const consoleEl = $('console'), statusEl = $('status'), errorEl = $('error');
  const regsEl = $('regs'), flagsEl = $('flags');
  const btnStep = $('btnStep'), btnRun = $('btnRun'), btnReset = $('btnReset');
  const speedEl = $('speed'), speedVal = $('speedVal');

  const DISPLAY_REGS = ['ax', 'bx', 'cx', 'dx', 'si', 'di', 'sp', 'bp'];
  const FLAG_INFO = [['zf', 'zero'], ['sf', 'sign'], ['cf', 'carry'], ['of', 'overflow']];
  let cpu = null, timer = null, prevRegs = {};

  const hex = (v, w) => v.toString(16).toUpperCase().padStart(w, '0');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function buildPanels() {
    regsEl.innerHTML = DISPLAY_REGS.map(r => {
      const bytes = 'abcd'.includes(r[0]) && r[1] === 'x'
        ? `<span class="reg-bytes">${r[0].toUpperCase()}H <b data-h="${r}">00</b> · ${r[0].toUpperCase()}L <b data-l="${r}">00</b></span>` : '';
      return `<div class="reg" data-reg="${r}"><span class="reg-name">${r.toUpperCase()}</span>` +
        `<span class="reg-val" data-val="${r}">0000</span>${bytes}` +
        `<span class="reg-dec" data-dec="${r}">0</span></div>`;
    }).join('');
    flagsEl.innerHTML = FLAG_INFO.map(([f, label]) =>
      `<span class="flag" data-flag="${f}">${f.toUpperCase()}<small>${label} 0</small></span>`).join('');
  }

  function renderEditor() {
    const lines = sourceEl.value.split('\n');
    const nowLine = cpu && !cpu.halted && cpu.current ? cpu.current.line
      : (cpu && cpu.lastLine ? cpu.lastLine : null);
    gutterEl.innerHTML = lines.map((_, i) =>
      `<div class="${i + 1 === nowLine ? 'now' : ''}">${i + 1}</div>`).join('');
    backdropEl.innerHTML = lines.map((l, i) =>
      `<span class="line ${i + 1 === nowLine ? 'now' : ''}">${esc(l) || ' '}</span>`).join('');
    syncScroll();
    // Keep the executing line in view while running long programs.
    if (timer && nowLine) {
      const lh = parseFloat(getComputedStyle(sourceEl).lineHeight) || 21;
      const top = (nowLine - 1) * lh;
      if (top < sourceEl.scrollTop || top > sourceEl.scrollTop + sourceEl.clientHeight - lh * 2)
        sourceEl.scrollTop = Math.max(0, top - lh * 3);
      syncScroll();
    }
  }
  function syncScroll() {
    gutterEl.scrollTop = sourceEl.scrollTop;
    backdropEl.scrollTop = sourceEl.scrollTop;
    backdropEl.scrollLeft = sourceEl.scrollLeft;
    gutterEl.firstChild && (gutterEl.style.transform = '');
    // gutter is overflow:hidden; shift its content instead
    gutterEl.scrollTop = sourceEl.scrollTop;
  }

  function renderState() {
    if (!cpu) return;
    for (const r of DISPLAY_REGS) {
      const v = cpu.regs[r];
      regsEl.querySelector(`[data-val="${r}"]`).textContent = hex(v, 4);
      regsEl.querySelector(`[data-dec="${r}"]`).textContent = v;
      const h = regsEl.querySelector(`[data-h="${r}"]`);
      if (h) { h.textContent = hex(v >> 8, 2); regsEl.querySelector(`[data-l="${r}"]`).textContent = hex(v & 0xff, 2); }
      regsEl.querySelector(`[data-reg="${r}"]`).classList.toggle('changed', prevRegs[r] !== undefined && prevRegs[r] !== v);
    }
    prevRegs = { ...cpu.regs };
    for (const [f, label] of FLAG_INFO) {
      const el = flagsEl.querySelector(`[data-flag="${f}"]`);
      el.classList.toggle('on', cpu.flags[f] === 1);
      el.innerHTML = `${f.toUpperCase()}<small>${label} ${cpu.flags[f]}</small>`;
    }
    // DOS treats CR/LF as a pair; normalise for display (core output stays exact).
    const shown = cpu.output.replace(/\r\n|\n\r|\r/g, '\n');
    consoleEl.innerHTML = shown
      ? esc(shown) + (cpu.halted ? '' : '<span class="cursor"></span>')
      : '<span class="console-empty">— output appears here, character by character —</span>';
    consoleEl.scrollTop = consoleEl.scrollHeight;

    const done = cpu.halted;
    btnStep.disabled = done;
    btnRun.disabled = done && !timer;
    btnRun.textContent = timer ? 'Pause' : 'Run';
    statusEl.textContent = done
      ? `Halted after ${cpu.steps} step${cpu.steps === 1 ? '' : 's'}. Press Reset to run it again.`
      : cpu.current
        ? `Step ${cpu.steps} · next: line ${cpu.current.line} — ${cpu.current.text}`
        : '';
    renderEditor();
  }

  function showError(err) {
    errorEl.hidden = false;
    errorEl.textContent = err.message;
  }
  function clearError() { errorEl.hidden = true; errorEl.textContent = ''; }

  function reset() {
    stopRun();
    clearError();
    prevRegs = {};
    try {
      cpu = new CPU(parse(sourceEl.value));
    } catch (err) {
      cpu = null;
      showError(err);
      statusEl.textContent = 'Fix the error above, then Reset.';
      btnStep.disabled = btnRun.disabled = true;
      renderEditor();
      return;
    }
    renderState();
  }

  function doStep() {
    if (!cpu || cpu.halted) return;
    clearError();
    try { cpu.step(); } catch (err) { stopRun(); showError(err); }
    renderState();
  }

  function stopRun() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  function toggleRun() {
    if (timer) { stopRun(); renderState(); return; }
    if (!cpu || cpu.halted) return;
    clearError();
    let guard = 0;
    timer = setInterval(() => {
      try {
        cpu.step();
        if (++guard > 200000) throw new AsmError('stopped after 200,000 steps — infinite loop?', cpu.current?.line);
      } catch (err) { stopRun(); showError(err); }
      if (cpu.halted) stopRun();
      renderState();
    }, 1000 / Number(speedEl.value));
    renderState();
  }

  function loadExample(name) {
    sourceEl.value = EXAMPLES[name];
    document.querySelectorAll('[data-example]').forEach(b =>
      b.classList.toggle('active', b.dataset.example === name));
    reset();
  }

  document.querySelectorAll('[data-example]').forEach(b =>
    b.addEventListener('click', () => loadExample(b.dataset.example)));
  btnStep.addEventListener('click', doStep);
  btnRun.addEventListener('click', toggleRun);
  btnReset.addEventListener('click', reset);
  speedEl.addEventListener('input', () => {
    speedVal.textContent = `${speedEl.value}/s`;
    if (timer) { stopRun(); toggleRun(); }
  });
  sourceEl.addEventListener('input', () => {
    document.querySelectorAll('[data-example]').forEach(b => b.classList.remove('active'));
    reset(); // re-parse on every edit so errors surface immediately
  });
  sourceEl.addEventListener('scroll', syncScroll);
  sourceEl.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart: s, selectionEnd: en } = sourceEl;
      sourceEl.setRangeText('    ', s, en, 'end');
      sourceEl.dispatchEvent(new Event('input'));
    }
  });
  document.addEventListener('keydown', e => {
    if (e.target === sourceEl || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 's' || e.key === 'S') doStep();
    if (e.key === 'r' || e.key === 'R') toggleRun();
  });

  buildPanels();
  loadExample('lab31');
}
