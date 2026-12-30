export class MockEditor {
  constructor(text, cursor, selFrom, selTo) {
    this.lines = text.split("\n");
    this.cursor = cursor;
    this.selFrom = selFrom; this.selTo = selTo;
  }
  getValue() { return this.lines.join("\n"); }
  idx(p) { let n = 0; for (let i = 0; i < p.line; i++) n += this.lines[i].length + 1; return n + p.ch; }
  pos(i) { let line = 0; while (i > this.lines[line].length) { i -= this.lines[line].length + 1; line++; } return { line, ch: i }; }
  getLine(n) { return this.lines[n]; }
  getCursor(which) { return (which === "from" && this.selFrom) || (which === "to" && this.selTo) || this.cursor; }
  setCursor(p) { this.cursor = p; }
  setSelection(from, to) { this.selFrom = from; this.selTo = to; this.cursor = to; }
  somethingSelected() { return !!this.selFrom; }
  getSelection() { const v = this.getValue(); return v.slice(this.idx(this.selFrom), this.idx(this.selTo)); }
  replaceRange(text, from, to = from) { const v = this.getValue(); const a = this.idx(from), b = this.idx(to); this.lines = (v.slice(0, a) + text + v.slice(b)).split("\n"); this.cursor = this.pos(a + text.length); }
  replaceSelection(text) { this.replaceRange(text, this.selFrom, this.selTo); this.selFrom = this.selTo = null; }
}
