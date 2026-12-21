# Hide Google AI

- Hide **Gemini** and **Upgrade** buttons in Google apps, **AI Mode** and **AI Overviews** on Google Search, and **Ask YouTube** in YouTube search.

## Workspace buttons

[![Gmail, Drive, and Sheets toolbars before and after hiding Gemini and Upgrade. Settings and the Google apps menu remain visible.](docs/screenshots/workspace-preview.png)](docs/screenshots/workspace-preview.png)

- **Gemini toolbar button** hides **Ask Gemini** and **Try Gemini** in Gmail, Drive, Docs, Sheets, and Slides.
- **Upgrade button** hides the top-right Upgrade button in Gmail, Drive, Sheets, and Calendar.

## Google Search

[![Google Search before and after hiding AI controls. The AI Mode button, AI shortcuts, AI Mode results tab, and AI Overview disappear.](docs/screenshots/search-preview.png)](docs/screenshots/search-preview.png)

- **AI Mode button, tab and shortcuts** hides the homepage button, the **Create images**, **Ask about files**, and **Brainstorm** shortcuts, and the results tab.
- **AI Overview** has its own toggle. Regular results and **I’m Feeling Lucky** stay available.
- Open the Google homepage directly to try the homepage example. [Google.com](https://www.google.com/)
- Chrome manages the separate AI Mode button on its built-in New Tab page (`chrome://newtab`). [Chrome’s New Tab AI Mode guide](https://support.google.com/chrome/answer/17025061?hl=en)
- The previews above use Chrome test pages built from inspected Google controls. [Live app screenshots](#live-app-screenshots)

## YouTube

- **Ask YouTube** hides the AI button in the search bar and the AI question suggestions in the dropdown. Ordinary search and search suggestions stay available.

## Extension options

[![Extension options for Workspace editors, Drive, Gmail, Google Search, and Promotions.](docs/screenshots/extension-options.png)](docs/screenshots/extension-options.png)

- Open `chrome://extensions` → **Details** → **Extension options** for **Hide Google AI**.
- All 14 options start checked, including the new **YouTube → Ask YouTube** option. Uncheck an item to show it again on open tabs. Changes save automatically.

## Supported controls

- **Google Search** — AI Overviews, AI Mode controls, and matching Gemini panels and buttons on `www.google.com`, `www.google.com.au`, `www.google.co.uk`, and `www.google.ca`.
- **Google Docs** — Gemini side panel, Ask Gemini, floating prompt bar, Refine, Gemini menu entries, and Listen to this tab.
- **Google Sheets** — Gemini side panel, Ask Gemini, Upgrade, and Gemini menu items such as Fill column with Gemini.
- **Google Slides** — Gemini side panel, Ask Gemini, AI menu items, Create a slide, and the image and video generation buttons.
- **Google Drive** — Gemini side panel, Ask Gemini button and chip, Upgrade, and Gemini entries in the file context menu.
- **Gmail** — Gemini side panel, Ask Gemini or Try Gemini, Upgrade, and Help me write in the compose toolbar.
- **Google Calendar** — Upgrade in the calendar toolbar.
- **YouTube** — Ask YouTube search button and AI question suggestions.

## Live app screenshots

<details>
<summary>See five Chrome comparisons from the original 1.4.0 check</summary>

- **Search** — This capture shows the AI Overview toggle. Version 1.6.0 also targets the AI Mode tab visible here.

  [![Google Search with an AI Overview on the left and regular results on the right.](docs/screenshots/search-comparison.png)](docs/screenshots/search-comparison.png)

- **Docs** — The Gemini menu, Ask Gemini button, and Refine control disappeared.

  [![Google Docs menu, toolbar, and selection controls before and after hiding.](docs/screenshots/docs-comparison.png)](docs/screenshots/docs-comparison.png)

- **Sheets** — The sheet filled the space left by the Gemini side panel.

  [![Google Sheets with a Gemini side panel on the left and a full-width sheet on the right.](docs/screenshots/sheets-comparison.png)](docs/screenshots/sheets-comparison.png)

- **Slides** — The image and video generation icons disappeared from the side rail.

  [![Google Slides side rail with its generation icons visible on the left and hidden on the right.](docs/screenshots/slides-comparison.png)](docs/screenshots/slides-comparison.png)

- **Drive** — Ask Gemini disappeared from the toolbar and file context menu. The separate chip above the file list stayed visible.

  [![Google Drive toolbar and file context menu with Ask Gemini visible on the left and hidden on the right.](docs/screenshots/drive-comparison.png)](docs/screenshots/drive-comparison.png)

- The Docs floating prompt bar, Listen to this tab, and Gmail’s Help me write were unavailable in those views.
- Google’s layout and available controls can vary by account and region.

</details>

## Why I maintain this

- I got tired of Gemini buttons and prompts showing up in apps I use for work.
- I keep this personal copy so I can choose what to hide and update the rules when Google changes its apps.

## Install in Chrome

1. Download the extension and unzip it. [Download ZIP](https://github.com/iamsg08/hide-google-ai/archive/refs/heads/main.zip)
2. Open `chrome://extensions` in desktop Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Refresh your open Google tabs.

- **Already installed?** Update the files in the same folder, click **Reload** on the extension card, then refresh your Google tabs.
- Keep the folder where Chrome loaded it. [Chrome’s unpacked extension guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Credits

- **Linus Tech Tips** created the original **Hide Gemini in Google Workspace 1.4.0** extension. [Original YouTube video](https://www.youtube.com/watch?v=HM4pCw4nrFY)
- **MichaelLMG** posted the public-domain release. Thanks to the **LTT community** for sharing it. [LTT forum release and discussion](https://linustechtips.com/topic/1645121-ai-ruined-google-docs-i-removed-it/)
- The first commit preserves the downloaded extension as the baseline for this project.
