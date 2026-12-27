/** 每個 / 指令插入的內容。name 是在 / 選單裡看到的名字。 */

export interface CalloutDef {
  id: string;
  name: string;
  type: string;
  title?: string;
}

export const CALLOUTS: CalloutDef[] = [
  { id: "callout-note", name: "note", type: "note" },
  { id: "callout-tip", name: "tip", type: "tip" },
  { id: "callout-success", name: "success", type: "success" },
  { id: "callout-question", name: "question", type: "question" },
  { id: "callout-warning", name: "warning", type: "warning" },
  { id: "callout-danger", name: "danger", type: "danger" },
  { id: "callout-example", name: "example", type: "example" },
  { id: "callout-quote", name: "quote", type: "quote" },
];

export interface InlineDef {
  id: string;
  name: string;
  open: string;
  close: string;
}

/** 文字樣式：有選字就包起來（再按一次拿掉），沒選字就插入一對符號、游標停中間。 */
export const INLINES: InlineDef[] = [
  { id: "bold", name: "bold 粗體", open: "**", close: "**" },
  { id: "italic", name: "italic 斜體", open: "*", close: "*" },
  { id: "strikethrough", name: "strike 刪除線", open: "~~", close: "~~" },
  { id: "highlight", name: "highlight 螢光標記", open: "==", close: "==" },
  { id: "inline-code", name: "inline-code 行內程式碼", open: "`", close: "`" },
  { id: "kbd", name: "kbd 按鍵", open: "<kbd>", close: "</kbd>" },
];

export interface SnippetDef {
  id: string;
  name: string;
  lines: string[];
}

export const SNIPPETS: SnippetDef[] = [
  {
    id: "bujo",
    name: "bujo 子彈筆記",
    lines: ["## 快速記錄", "- [ ] "],
  },
  {
    id: "morning",
    name: "morning 6分鐘日記（早上）",
    lines: [
      "> [!morning] Morning",
      "> - **感恩：**",
      ">\t1. ",
      ">\t2. ",
      ">\t3. ",
      "> - **讓今天很棒的方法：**",
      "> - **肯定句：**",
    ],
  },
  {
    id: "evening",
    name: "evening 6分鐘日記（晚上）",
    lines: [
      "> [!evening] Evening",
      "> - **為別人做的好事：**",
      "> - **今天可以更好的地方：**",
      "> - **美好的事：**",
      ">\t1. ",
      ">\t2. ",
      ">\t3. ",
    ],
  },
];
