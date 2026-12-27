import { Editor, Plugin } from "obsidian";
import { CALLOUTS, INLINES, SNIPPETS, CalloutDef, InlineDef, SnippetDef } from "./blocks";

export default class AizomeCalloutsPlugin extends Plugin {
  async onload() {
    for (const def of CALLOUTS) {
      this.addCommand({
        id: def.id,
        name: def.name,
        editorCallback: (editor) => insertCallout(editor, def),
      });
    }
    for (const def of INLINES) {
      this.addCommand({
        id: def.id,
        name: def.name,
        editorCallback: (editor) => toggleInline(editor, def),
      });
    }
    for (const def of SNIPPETS) {
      this.addCommand({
        id: def.id,
        name: def.name,
        editorCallback: (editor) => insertLines(editor, def.lines),
      });
    }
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
    editor.replaceSelection([header, ...body].join("\n"));
    return;
  }
  insertLines(editor, [header, "> "]);
}

/** 在游標處插入幾行；游標所在行有字時先換行。游標停在最後一行的結尾。 */
export function insertLines(editor: Editor, lines: string[]) {
  const cursor = editor.getCursor();
  const current = editor.getLine(cursor.line);
  const needsBreak = current.trim().length > 0;
  const text = (needsBreak ? "\n" : "") + lines.join("\n");
  const from = needsBreak ? { line: cursor.line, ch: current.length } : { line: cursor.line, ch: 0 };
  const to = needsBreak ? from : { line: cursor.line, ch: current.length };
  editor.replaceRange(text, from, to);
  const lastLine = from.line + (needsBreak ? 1 : 0) + lines.length - 1;
  editor.setCursor({ line: lastLine, ch: lines[lines.length - 1].length });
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
