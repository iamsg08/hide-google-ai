# Hide Google AI

- Hides **AI Overviews**, **Gemini buttons and panels**, and **Upgrade buttons** in supported Google apps in Chrome.

[![Before and after in Chrome. The AI Overview gives way to regular search results, and the Gemini menu disappears from Google Docs.](docs/screenshots/overview.png)](docs/screenshots/overview.png)

## Install in Chrome

1. Sign in to GitHub with access to this private repo, then download and unzip the extension. [Download ZIP](https://github.com/iamsg08/hide-google-ai/archive/refs/heads/main.zip)
2. Open `chrome://extensions` in desktop Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
4. Refresh your open Google tabs.

- **Already installed?** Update the files in the same folder, click **Reload** on the extension card, then refresh your Google tabs.
- Keep the folder where Chrome loaded it. [Chrome’s unpacked extension guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Choose what to hide

- Open `chrome://extensions` → **Details** → **Extension options** for **Hide Google AI**.
- All 13 options start checked. Uncheck an item to show it again on open tabs. Changes save automatically.
- **Promotions → Upgrade button** controls the top-right Upgrade button in Gmail, Drive, and Sheets.

## Supported controls

- **Google Search** — AI Overviews, matching AI Mode controls, and Gemini panels and buttons on `www.google.com`, `www.google.com.au`, `www.google.co.uk`, and `www.google.ca`.
- **Google Docs** — Gemini side panel, Ask Gemini, floating prompt bar, Refine, Gemini menu entries, and Listen to this tab.
- **Google Sheets** — Gemini side panel, Ask Gemini, Upgrade, and Gemini menu items such as Fill column with Gemini.
- **Google Slides** — Gemini side panel, Ask Gemini, AI menu items, Create a slide, and the image and video generation buttons.
- **Google Drive** — Gemini side panel, Ask Gemini button and chip, Upgrade, and Gemini entries in the file context menu.
- **Gmail** — Gemini side panel, Ask Gemini, Upgrade, and Help me write in the compose toolbar.

## More before-and-after screenshots

<details>
<summary>See five live Chrome comparisons and QA notes</summary>

- **Search** — The AI Overview disappeared. The AI Mode tab stayed visible on the tested layout.

  [![Google Search with an AI Overview on the left and regular results on the right.](docs/screenshots/search-comparison.png)](docs/screenshots/search-comparison.png)

- **Docs** — The Gemini menu, Ask Gemini button, and Refine control disappeared.

  [![Google Docs menu, toolbar, and selection controls before and after hiding.](docs/screenshots/docs-comparison.png)](docs/screenshots/docs-comparison.png)

- **Sheets** — The sheet filled the space left by the Gemini side panel.

  [![Google Sheets with a Gemini side panel on the left and a full-width sheet on the right.](docs/screenshots/sheets-comparison.png)](docs/screenshots/sheets-comparison.png)

- **Slides** — The image and video generation icons disappeared from the side rail.

  [![Google Slides side rail with its generation icons visible on the left and hidden on the right.](docs/screenshots/slides-comparison.png)](docs/screenshots/slides-comparison.png)

- **Drive** — Ask Gemini disappeared from the toolbar and file context menu. The separate chip above the file list stayed visible.

  [![Google Drive toolbar and file context menu with Ask Gemini visible on the left and hidden on the right.](docs/screenshots/drive-comparison.png)](docs/screenshots/drive-comparison.png)

- Captured with version 1.4.0 on 10 December 2026. The Docs floating prompt bar, Listen to this tab, and Gmail’s Help me write were unavailable in the tested views. Gmail’s Try Gemini button stayed visible.
- Google’s layout and available controls can vary by account and region.

</details>

## Why I maintain this

- I got tired of Gemini buttons and prompts showing up in apps I use for work.
- I keep this personal copy so I can choose what to hide and update the rules when Google changes its apps.

## Credits

- **Linus Tech Tips** created the original **Hide Gemini in Google Workspace 1.4.0** extension. [Original YouTube video](https://www.youtube.com/watch?v=HM4pCw4nrFY)
- **MichaelLMG** posted the public-domain release. Thanks to the **LTT community** for sharing it. [LTT forum release and discussion](https://linustechtips.com/topic/1645121-ai-ruined-google-docs-i-removed-it/)
- The first commit preserves the downloaded extension as the baseline for this project.
