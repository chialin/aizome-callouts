import type { Transaction } from "@codemirror/state";

/** 被「/」蓋掉的選取文字，和它原本的起點。 */
export interface ReplacedSelection {
  text: string;
  from: number;
}

/**
 * 看一次編輯，更新「被 / 蓋掉的文字」。
 * 選好字打「/」就記下來；游標離開、自己刪字或換行就忘掉。
 */
export function trackReplacedSelection(
  prev: ReplacedSelection | null,
  tr: Transaction
): ReplacedSelection | null {
  if (tr.docChanged && tr.isUserEvent("input")) {
    const { ranges, main } = tr.startState.selection;
    if (ranges.length === 1 && !main.empty) {
      let typedSlash = false;
      tr.changes.iterChanges((from, to, _fromB, _toB, inserted) => {
        typedSlash = from === main.from && to === main.to && inserted.toString() === "/";
      });
      return typedSlash
        ? { text: tr.startState.sliceDoc(main.from, main.to), from: main.from }
        : null;
    }
  }
  if (!prev || (!tr.docChanged && !tr.selection)) return prev;
  if (tr.isUserEvent("delete") || tr.isUserEvent("undo") || tr.isUserEvent("redo")) return null;

  const from = tr.changes.mapPos(prev.from, -1);
  const { main, ranges } = tr.newSelection;
  if (ranges.length !== 1 || !main.empty || main.head < from) return null;
  const typed = tr.newDoc.sliceString(from, main.head);
  // 空字串：Obsidian 執行指令前會先刪掉「/指令」
  if (typed !== "" && (!typed.startsWith("/") || typed.includes("\n"))) return null;
  return { ...prev, from };
}
