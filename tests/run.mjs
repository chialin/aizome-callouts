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
// 指令 id 不重複
const ids = [...CALLOUTS, ...INLINES, ...SNIPPETS].map(d => d.id);
assert.equal(new Set(ids).size, ids.length);
console.log("all tests passed:", ids.length, "commands");
