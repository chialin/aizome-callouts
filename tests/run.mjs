import { build } from "esbuild";
import assert from "node:assert/strict";
import { MockEditor } from "./mock-editor.mjs";
import { createRequire } from "node:module";
import path from "node:path";
const out = path.resolve("tests/.bundle.cjs");
await build({ entryPoints: ["src/main.ts"], bundle: true, format: "cjs", platform: "node", outfile: out, alias: { obsidian: path.resolve("tests/obsidian-stub.js") }, logLevel: "silent" });
const m = createRequire(import.meta.url)(out);
const out2 = path.resolve("tests/.blocks.cjs");
await build({ entryPoints: ["src/blocks.ts"], bundle: true, format: "cjs", platform: "node", outfile: out2, logLevel: "silent" });
const { CALLOUTS, INLINES, SNIPPETS } = createRequire(import.meta.url)(out2);
let e;
// 1 空行插入提示框
e = new MockEditor("", { line: 0, ch: 0 });
m.insertCallout(e, { type: "tip" });
assert.equal(e.getValue(), "> [!tip]\n> "); assert.deepEqual(e.cursor, { line: 1, ch: 2 });
// 2 有字的行後面插入
e = new MockEditor("今天", { line: 0, ch: 2 });
m.insertCallout(e, { type: "warning" });
assert.equal(e.getValue(), "今天\n> [!warning]\n> "); assert.deepEqual(e.cursor, { line: 2, ch: 2 });
// 3 選字包住
e = new MockEditor("a\nb", { line: 1, ch: 1 }, { line: 0, ch: 0 }, { line: 1, ch: 1 });
m.insertCallout(e, { type: "note" });
assert.equal(e.getValue(), "> [!note]\n> a\n> b");
// 4 粗體：沒選字
e = new MockEditor("x", { line: 0, ch: 1 });
m.toggleInline(e, { open: "**", close: "**" });
assert.equal(e.getValue(), "x****"); assert.deepEqual(e.cursor, { line: 0, ch: 3 });
// 5 粗體：選字包住、再按拿掉
e = new MockEditor("hello", { line: 0, ch: 5 }, { line: 0, ch: 0 }, { line: 0, ch: 5 });
m.toggleInline(e, { open: "**", close: "**" });
assert.equal(e.getValue(), "**hello**");
e = new MockEditor("**hello**", { line: 0, ch: 9 }, { line: 0, ch: 0 }, { line: 0, ch: 9 });
m.toggleInline(e, { open: "**", close: "**" });
assert.equal(e.getValue(), "hello");
// 6 morning 片段
e = new MockEditor("", { line: 0, ch: 0 });
m.insertLines(e, ["## Quick Log", "- [ ] "]);
assert.equal(e.getValue(), "## Quick Log\n- [ ] "); assert.deepEqual(e.cursor, { line: 1, ch: 6 });
// 7 只選一行的一部分：提示框自成一段
e = new MockEditor("a b c", { line: 0, ch: 3 }, { line: 0, ch: 2 }, { line: 0, ch: 3 });
m.insertCallout(e, { type: "note" });
assert.equal(e.getValue(), "a \n> [!note]\n> b\n\n c");
// 8 選好字打「/」：記住被蓋掉的文字
const out3 = path.resolve("tests/.slash.cjs");
await build({ stdin: { contents: 'export * from "./src/slash-selection"; export { EditorState } from "@codemirror/state";', resolveDir: "." }, bundle: true, format: "cjs", platform: "node", outfile: out3, logLevel: "silent" });
const { EditorState, trackReplacedSelection: track } = createRequire(import.meta.url)(out3);
const run = (specs) => {
  let state = EditorState.create({ doc: "hello world", selection: { anchor: 6, head: 11 } }), r = null;
  for (const s of specs) { const tr = state.update(s); r = track(r, tr); state = tr.state; }
  return r;
};
const type = (from, to, insert) => ({ changes: { from, to, insert }, selection: { anchor: from + insert.length }, userEvent: "input.type" });
const slash = type(6, 11, "/"), kept = { text: "world", from: 6 };
assert.deepEqual(run([slash]), kept);
assert.deepEqual(run([slash, type(7, 7, "t"), { changes: { from: 6, to: 8 } }]), kept);
assert.equal(run([type(6, 11, "x")]), null); // 打別的字
assert.equal(run([slash, { changes: { from: 6, to: 7 }, userEvent: "delete.backward" }]), null); // 自己刪掉
assert.equal(run([slash, { selection: { anchor: 0 } }]), null); // 游標離開
assert.equal(run([slash, type(7, 7, "\n")]), null); // 換行
// 9 bujo：帶出常用狀態和名稱，選好第一行的名稱，直接打字就會取代
const bujo = SNIPPETS.find(d => d.id === "bujo");
const states = (v) => v.map(l => l.slice(0, 6));
assert.deepEqual(states(bujo.linesZh), states(bujo.lines)); // 中英文的符號和順序一樣
for (const [language, lines] of [["en", bujo.lines], ["ja", bujo.lines], ["zh", bujo.linesZh], ["zh-TW", bujo.linesZh]]) {
  globalThis.testLanguage = language;
  assert.equal(m.linesFor(bujo), lines);
}
e = new MockEditor("今天", { line: 0, ch: 2 });
m.insertLines(e, bujo.linesZh, bujo.select);
assert.equal(e.getValue(), "今天\n## Quick Log\n- [ ] 任務\n- [!] 重要\n- [/] 進行中\n- [>] 移到明天\n- [o] 事件\n- [i] 資訊");
assert.equal(e.getSelection(), "任務"); assert.deepEqual(e.selFrom, { line: 2, ch: 6 });
// 指令 id 不重複
const ids = [...CALLOUTS, ...INLINES, ...SNIPPETS].map(d => d.id);
assert.equal(new Set(ids).size, ids.length);
console.log("all tests passed:", ids.length, "commands");
