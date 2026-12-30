import { EditorView } from "@codemirror/view";
import { Editor, Plugin, getLanguage, moment } from "obsidian";
import { CALLOUTS, INLINES, SNIPPETS, CalloutDef, InlineDef, SnippetDef } from "./blocks";
import { ReplacedSelection, trackReplacedSelection } from "./slash-selection";

export default class AizomeCalloutsPlugin extends Plugin {
  private replaced: (ReplacedSelection & { view: EditorView }) | null = null;

  async onload() {
    this.registerEditorExtension(
      EditorView.updateListener.of(({ view, transactions }) => {
        if (this.replaced && this.replaced.view !== view) {
          if (!view.hasFocus) return;
          this.replaced = null;
        }
        let next: ReplacedSelection | null = this.replaced;
        for (const tr of transactions) next = trackReplacedSelection(next, tr);
        const current = next ? { ...next, view } : null;
        this.replaced = current;
        // 「/指令」刪掉後指令會馬上執行；沒有用到就忘掉，以免之後誤貼
        if (current && view.state.selection.main.head === current.from) {
          window.setTimeout(() => {
            if (this.replaced === current) this.replaced = null;
          }, 0);
        }
      })
    );
    for (const def of CALLOUTS) {
      this.addCommand({
        id: def.id,
        name: def.name,
        editorCallback: (editor) => {
          this.restoreReplaced(editor);
          insertCallout(editor, def);
        },
      });
    }
    for (const def of INLINES) {
      this.addCommand({
        id: def.id,
        name: def.name,
        editorCallback: (editor) => {
          this.restoreReplaced(editor);
          toggleInline(editor, def);
        },
      });
    }
    for (const def of SNIPPETS) {
      this.addCommand({
        id: def.id,
        name: def.name,
        editorCallback: (editor) => {
          this.restoreReplaced(editor);
          insertLines(editor, linesFor(def), def.select);
        },
      });
    }
  }

  /** 選好字才打「/」時，把被蓋掉的文字放回來並重新選取。 */
  private restoreReplaced(editor: Editor) {
    const replaced = this.replaced;
    this.replaced = null;
    if (!replaced || editor.somethingSelected()) return;
    if ((editor as Editor & { cm?: EditorView }).cm !== replaced.view) return;
    const from = editor.getCursor();
    if (editor.posToOffset(from) !== replaced.from) return;
    editor.replaceRange(replaced.text, from);
    editor.setSelection(from, editor.offsetToPos(replaced.from + replaced.text.length));
  }
}

/** 有選字：把選到的每一行加上「> 」包進提示框。沒選字：插入空的提示框，游標停在內容那一行。 */
export function insertCallout(editor: Editor, def: CalloutDef) {
  const header = `> [!${def.type}]${def.title ? " " + def.title : ""}`;
  if (editor.somethingSelected()) {
    const body = editor
      .getSelection()
      .split("\n")
      .map((line) => (line.length ? `> ${line}` : ">"));
    // 提示框要從行首開始、自己佔滿整行：只選了一行的一部分時，前後先換行
    const from = editor.getCursor("from");
    const to = editor.getCursor("to");
    const before = editor.getLine(from.line).slice(0, from.ch).trim() ? "\n" : "";
    const after = editor.getLine(to.line).slice(to.ch).trim() ? "\n\n" : "";
    editor.replaceSelection(before + [header, ...body].join("\n") + after);
    return;
  }
  insertLines(editor, [header, "> "]);
}

/** 在游標處插入幾行；游標所在行有字時先換行。游標停在最後一行的結尾，有 select 就改成選取那一段。 */
export function insertLines(editor: Editor, lines: string[], select?: SnippetDef["select"]) {
  const cursor = editor.getCursor();
  const current = editor.getLine(cursor.line);
  const needsBreak = current.trim().length > 0;
  const text = (needsBreak ? "\n" : "") + lines.join("\n");
  const from = needsBreak ? { line: cursor.line, ch: current.length } : { line: cursor.line, ch: 0 };
  const to = needsBreak ? from : { line: cursor.line, ch: current.length };
  editor.replaceRange(text, from, to);
  const firstLine = from.line + (needsBreak ? 1 : 0);
  const last = select ? select.line : lines.length - 1;
  const end = { line: firstLine + last, ch: lines[last].length };
  if (select) editor.setSelection({ line: end.line, ch: select.ch }, end);
  else editor.setCursor(end);
}

/** 中文介面用中文內容，其他語言用英文。getLanguage() 要 Obsidian 1.8.7，舊版從 moment 讀。 */
export function linesFor(def: SnippetDef): string[] {
  const language = typeof getLanguage === "function" ? getLanguage() : moment.locale();
  return def.linesZh && language.toLowerCase().startsWith("zh") ? def.linesZh : def.lines;
}

/** 文字樣式：選字就包起來或拿掉；沒選字就插入一對符號，游標停在中間。 */
export function toggleInline(editor: Editor, def: InlineDef) {
  const { open, close } = def;
  if (editor.somethingSelected()) {
    const sel = editor.getSelection();
    if (sel.startsWith(open) && sel.endsWith(close) && sel.length >= open.length + close.length) {
      editor.replaceSelection(sel.slice(open.length, sel.length - close.length));
    } else {
      editor.replaceSelection(open + sel + close);
    }
    return;
  }
  const cursor = editor.getCursor();
  editor.replaceRange(open + close, cursor);
  editor.setCursor({ line: cursor.line, ch: cursor.ch + open.length });
}
