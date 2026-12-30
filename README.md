# Aizome Callouts

English | [繁體中文](#繁體中文)

An Obsidian plugin that inserts callouts, bullet journal logs, six-minute journal blocks and text styles with slash commands. It looks best with the [Aizome](https://github.com/chialin/obsidian-aizome) theme, and works on its own too.

![The / menu listing Aizome Callouts commands in light and dark mode](docs/images/slash-menu.png)

## Features

- **17 commands in Obsidian's own `/` menu:** 8 callouts, 3 journal blocks and 6 text styles.
- **Wraps selected text:** select text, then run a command to put it in a callout or a text style.
- **Ready for a daily journal:** a Quick Log and six-minute journal prompts, plus daily note templates in English and Chinese.
- **Plain Markdown:** your notes stay readable without the plugin.
- **No settings, no network:** turn it on and it works. It sends nothing to the internet.

Needs Obsidian 1.5.0 or later. Works on desktop and mobile.

## Install

The plugin is not in Obsidian's community plugin list yet, so install it by hand:

1. Download `main.js` and `manifest.json` from the latest [release](https://github.com/chialin/aizome-callouts/releases/latest).
2. Put them in your vault's `.obsidian/plugins/aizome-callouts/` folder. Create the folder if it is not there.
3. Restart Obsidian, then turn on Aizome Callouts in Settings › Community plugins.

To update, replace the two files with the ones from the new release.

## Usage

There are three ways to run a command:

| Way | How | Wraps selected text |
| --- | --- | --- |
| `/` menu | Turn on **Slash commands** in Settings › Core plugins. Then type `/` and the command name in a note, and choose the "Aizome Callouts" entry. | Yes, from version 0.2.0 |
| Command palette | Open it and search for `aizome` | Yes |
| Hotkey | Set one for each command in Settings › Hotkeys | Yes |

For `/note`, `/bold`, `/italic`, `/strike` and `/highlight`, the menu can list one of Obsidian's own commands first, so check the entry before you press Enter. Type `/aizome` to list only this plugin's commands.

### Callouts

`/note` `/tip` `/success` `/question` `/warning` `/danger` `/example` `/quote`

`/tip` inserts this, with the cursor on the second line:

```markdown
> [!tip]
> 
```

To put existing text in a callout, select it and run the command. Obsidian opens the `/` menu only at the start of a line or after a space; anywhere else, use a hotkey or the command palette.

The colors come from your theme. This is how they look in Aizome:

![The eight callouts in the Aizome theme, in light and dark mode](docs/images/callouts.png)

### Bullet journal and six-minute journal

| Command | Inserts |
| --- | --- |
| `/bujo` | A `## Quick Log` heading and one line for each common state, with its name: task, important, in progress, moved to tomorrow, event and info. The first name is selected, so you can type over it. Names are in Chinese when Obsidian is, and in English otherwise. Delete the lines you don't need. The symbols need a theme that supports them, such as Aizome |
| `/morning` | Six-minute journal, morning (I am grateful for, What would make today great, Daily affirmation) |
| `/evening` | Six-minute journal, evening (Making someone's day better, How could I have made today better, Wonderful things I experienced today) |

![Morning and evening journal blocks in the Aizome theme, in light and dark mode](docs/images/six-minute-journal.png)

The journal blocks are callouts named `morning` and `evening`. Aizome gives them the look above; other themes show them as ordinary callouts.

### Text styles

| Command | Style | Same as typing |
| --- | --- | --- |
| `/bold` | Bold | `**text**` |
| `/italic` | Italic | `*text*` |
| `/strike` | Strikethrough | `~~text~~` |
| `/highlight` | Highlight | `==text==` |
| `/inline-code` | Inline code | `` `text` `` |
| `/kbd` | Key | `<kbd>text</kbd>` |

With nothing selected, the command inserts a pair of markers and puts the cursor between them. With text selected, the command wraps it. To remove the markers, select the text together with its markers and run the same command again. Plain Markdown still works as usual; the plugin inserts the same markers.

For code blocks, tables, math and horizontal rules, use Obsidian's built-in `/code`, `/table`, `/math` and `/rule`.

## Daily note template

`templates/daily.md` is the English daily template and `templates/daily-zh.md` is the Chinese one; pick either. Put it in your vault's templates folder, then point Settings › Core plugins › Daily notes to it. New daily notes will start with the Quick Log and the six-minute journal.

## Related projects

- [Aizome](https://github.com/chialin/obsidian-aizome): the theme these callouts are designed for.
- [Aizome Tags](https://github.com/chialin/aizome-tags): colors tags by rules you set.

## Publishing a new version

1. Update `version` in `manifest.json` and `package.json`, and add a line to `versions.json`.
2. On GitHub, open **Actions › Release › Run workflow** (or push a tag with the same version number).
3. The workflow tests, builds and publishes a release with `main.js` and `manifest.json`.

## Development

```bash
npm install
npm run build # check types and build main.js
npm test      # test the insert logic
npm run dev   # watch files and rebuild
```

## Feedback and license

Report bugs and ideas in [Issues](https://github.com/chialin/aizome-callouts/issues). Released under the [MIT License](LICENSE).

---

## 繁體中文

[English](#aizome-callouts) | 繁體中文

Obsidian 外掛：用 / 快速插入提示框、子彈筆記、6分鐘日記和文字樣式。搭配 [Aizome 藍染](https://github.com/chialin/obsidian-aizome) theme 顏色最完整，單獨用也可以。

![/ 選單列出 Aizome Callouts 的指令，亮色與暗色模式](docs/images/slash-menu.png)

### 特色

- **17 個指令，直接用 Obsidian 內建的 `/` 選單：** 8 種提示框、3 種日記區塊、6 種文字樣式。
- **可以包住選取的文字：** 先選字再下指令，選到的文字會放進提示框或套上文字樣式。
- **適合每天寫日記：** 有 Quick Log 和6分鐘日記的問題，另附中文和英文的每日筆記範本。
- **都是一般的 Markdown：** 沒有這個外掛，筆記一樣能讀。
- **不用設定、不連網路：** 開啟就能用，不會傳送任何資料。

需要 Obsidian 1.5.0 以上，桌面和手機都能用。

### 安裝

這個外掛還沒上架 Obsidian 的第三方外掛列表，要手動安裝：

1. 到[最新的 release](https://github.com/chialin/aizome-callouts/releases/latest) 下載 `main.js` 和 `manifest.json`。
2. 放到 vault 的 `.obsidian/plugins/aizome-callouts/` 資料夾，沒有這個資料夾就新增一個。
3. 重新啟動 Obsidian，到「設定 › 第三方外掛」開啟 Aizome Callouts。

要更新時，用新版的兩個檔案蓋掉舊的。

### 怎麼用

下指令有三種方式：

| 方式 | 做法 | 能包住選取的文字嗎 |
| --- | --- | --- |
| `/` 選單 | 先到「設定 › 核心外掛」開啟「斜線指令」（Slash commands），在筆記裡打 `/` 加指令名稱，選「Aizome Callouts」開頭的那一項 | 可以（0.2.0 版起） |
| 命令面板 | 打開後搜尋 `aizome` | 可以 |
| 快捷鍵 | 到「設定 › 快捷鍵」幫每個指令設定 | 可以 |

`/note`、`/bold`、`/italic`、`/strike`、`/highlight` 這幾個，選單可能會把 Obsidian 自己的指令排在最前面，按 Enter 前先看一下選到哪一項。打 `/aizome` 就只會列出這個外掛的指令。

#### 提示框

`/note` `/tip` `/success` `/question` `/warning` `/danger` `/example` `/quote`

`/tip` 會插入下面這段，游標停在第二行：

```markdown
> [!tip]
> 
```

想把寫好的文字放進提示框，先選起來再下指令。Obsidian 只在行首或空格後面才會跳出 `/` 選單，其他位置請用快捷鍵或命令面板。

顏色由 theme 決定，在 Aizome 裡是這樣：

![八種提示框在 Aizome theme 的亮色與暗色模式](docs/images/callouts.png)

#### 子彈筆記、6分鐘日記

| 指令 | 插入 |
| --- | --- |
| `/bujo` | `## Quick Log` 加上常用狀態各一行，附上名稱：任務、重要、進行中、移到明天、事件、資訊。第一行的名稱會先選好，直接打字就會取代。Obsidian 是中文介面時用中文名稱，其他語言用英文。用不到的行刪掉就好。符號要有支援的 theme 才會顯示，例如 Aizome |
| `/morning` | 6分鐘日記早上（I am grateful for、What would make today great、Daily affirmation） |
| `/evening` | 6分鐘日記晚上（Making someone's day better、How could I have made today better、Wonderful things I experienced today） |

![6分鐘日記的早上和晚上區塊在 Aizome theme 的亮色與暗色模式](docs/images/six-minute-journal.png)

這兩個日記區塊是名叫 `morning` 和 `evening` 的提示框。Aizome 有上圖的專屬樣式，其他 theme 會顯示成一般的提示框。

#### 文字樣式

| 指令 | 效果 | 等於直接打 |
| --- | --- | --- |
| `/bold` | 粗體 | `**文字**` |
| `/italic` | 斜體 | `*文字*` |
| `/strike` | 刪除線 | `~~文字~~` |
| `/highlight` | 螢光標記 | `==文字==` |
| `/inline-code` | 行內程式碼 | `` `文字` `` |
| `/kbd` | 按鍵 | `<kbd>文字</kbd>` |

沒選字時，會插入一對符號，游標停在中間。有選字時，指令會把文字包起來。要拿掉符號，把文字連同符號一起選起來，再下一次同樣的指令。原本的 Markdown 寫法照常有效，外掛插入的就是同樣的符號。

程式碼區塊、表格、數學、分隔線用 Obsidian 內建的 `/code`、`/table`、`/math`、`/rule`。

### 每天的日記

`templates/daily.md` 是英文版每日範本，`templates/daily-zh.md` 是中文版，選一個用就好。把它放進 vault 的範本資料夾，到「設定 › 核心外掛 › 日記」把範本指向它，開新日記時就會自動帶入快速記錄和6分鐘日記。

### 相關專案

- [Aizome 藍染](https://github.com/chialin/obsidian-aizome)：這些提示框搭配的 theme。
- [Aizome Tags](https://github.com/chialin/aizome-tags)：照自己定的規則幫標籤上色。

### 發佈新版本

1. 改 `manifest.json`、`package.json` 的 `version`，並在 `versions.json` 加一行。
2. 到 GitHub 的 **Actions › Release › Run workflow** 按一下（或推一個同版本號的 tag）。
3. 流程會測試、build，建好附 `main.js` 和 `manifest.json` 的發佈版本。

### 開發

```bash
npm install
npm run build # 檢查型別並建出 main.js
npm test      # 測插入邏輯
npm run dev   # 監看檔案、自動重建
```

### 回報問題與授權

問題和建議請開 [Issue](https://github.com/chialin/aizome-callouts/issues)。採用 [MIT 授權](LICENSE)。
