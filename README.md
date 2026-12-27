# Aizome Callouts

Obsidian 外掛：用 / 快速插入提示框、子彈筆記、6分鐘日記和文字樣式。搭配 [Aizome 藍染](https://github.com/chialin/obsidian-aizome) theme 顏色最完整，單獨用也可以。

## 怎麼用

1. 打開 Obsidian › 設定 › 核心外掛，開啟「斜線指令」（Slash commands）。
2. 在筆記的空白行打 `/` 加指令名稱，按 Enter。
3. 每個指令都能在「設定 › 快捷鍵」另外綁一組鍵。

### 提示框

`/note` `/tip` `/success` `/question` `/warning` `/danger` `/example` `/quote`

先選好一段文字再下指令，那段文字會被包進提示框。

### 子彈筆記、6分鐘日記

| 指令 | 插入 |
| --- | --- |
| `/bujo` | `## Quick Log` 加一行待辦 |
| `/morning` | 6分鐘日記早上（I am grateful for、What would make today great、Daily affirmation） |
| `/evening` | 6分鐘日記晚上（Making someone's day better、How could I have made today better、Wonderful things I experienced today） |

### 文字樣式

| 指令 | 效果 | 等於直接打 |
| --- | --- | --- |
| `/bold` | 粗體 | `**文字**` |
| `/italic`（`/it`） | 斜體 | `*文字*` |
| `/strike` | 刪除線 | `~~文字~~` |
| `/highlight` | 螢光標記 | `==文字==` |
| `/inline-code` | 行內程式碼 | `` `文字` `` |
| `/kbd` | 按鍵 | `<kbd>文字</kbd>` |

有選字就包起來，再下一次同樣的指令會拿掉；沒選字就插入一對符號，游標停在中間。原本的 Markdown 寫法照常有效，外掛插入的就是同樣的符號。

程式碼區塊、表格、數學、分隔線用 Obsidian 內建的 `/code`、`/table`、`/math`、`/rule`。

## 每天的日記

`templates/daily.md` 是英文版每日範本，`templates/daily-zh.md` 是中文版，選一個用就好。把它放進 vault 的範本資料夾，到「設定 › 核心外掛 › 日記」把範本指向它，開新日記時就會自動帶入快速記錄和6分鐘日記。

## 安裝（自己用）

```bash
npm install
npm run build
```

把 `manifest.json` 和 `main.js` 複製到 vault 的 `.obsidian/plugins/aizome-callouts/`，到「設定 › 第三方外掛」開啟 Aizome Callouts。

## 發佈新版本

1. 改 `manifest.json`、`package.json` 的 `version`，並在 `versions.json` 加一行。
2. 到 GitHub 的 **Actions › Release › Run workflow** 按一下（或推一個同版本號的 tag）。
3. 流程會測試、build，建好附 `main.js` 和 `manifest.json` 的發佈版本。

## 開發

```bash
npm test      # 測插入邏輯
npm run dev   # 監看檔案、自動重建
```
