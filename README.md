<p align="center">
  <img src="icons/icon-128.png" alt="Hide Google AI" width="72">
</p>

<h1 align="center">Hide Google AI</h1>

<p align="center">
  A Chrome extension to hide Gemini, AI Mode, AI Overviews, Ask YouTube and Upgrade buttons in supported Google apps.
</p>

<p align="center">
  <strong><a href="https://github.com/iamsg08/hide-google-ai/archive/refs/heads/main.zip">Download ZIP</a></strong>
  · <a href="#what-it-removes">What it removes</a>
  · <a href="#install-in-chrome">Install in Chrome</a>
  · <a href="#extension-options">Extension options</a>
</p>

## What it removes

### Google Workspace

<p align="center">
  <a href="docs/screenshots/workspace-preview.png"><img src="docs/screenshots/workspace-preview.png" alt="Gmail, Drive and Sheets toolbars before and after hiding Gemini and Upgrade" width="908"></a>
</p>

- **Gmail** — Ask Gemini, Try Gemini, Gemini side panel, Upgrade and Help me write.
- **Google Drive** — Ask Gemini toolbar button and chip, Gemini side panel, Gemini file-menu entries and Upgrade.
- **Google Sheets** — Gemini toolbar and side panel, Upgrade and Gemini menu items such as Fill column with Gemini.
- **Google Docs** — Gemini toolbar, side panel and menu, floating prompt bar, Refine and Listen to this tab.
- **Google Slides** — Gemini toolbar, side panel and menus, Create a slide, Generate an image and Turn into video.
- **Google Calendar** — Upgrade button in the calendar toolbar.

### Google Search

<p align="center">
  <a href="docs/screenshots/search-preview.png"><img src="docs/screenshots/search-preview.png" alt="Google homepage and results with AI Mode, AI shortcuts and AI Overviews hidden" width="908"></a>
</p>

- **AI Mode** — button in the search bar and tab in the search results.
- **AI shortcuts** — Create images, Ask about files and Brainstorm below the search bar.
- **AI Overviews** — the AI answer block above regular search results.
- **Gemini** — matching panels and buttons.

Supported on `www.google.com`, `www.google.com.au`, `www.google.co.uk` and `www.google.ca`. Chrome manages the separate AI Mode button on its built-in New Tab page (`chrome://newtab`). [Chrome’s New Tab AI Mode guide](https://support.google.com/chrome/answer/17025061?hl=en)

### YouTube

<p align="center">
  <a href="docs/screenshots/youtube-preview.png"><img src="docs/screenshots/youtube-preview.png" alt="Ask YouTube button and AI question suggestions before and after hiding, in idle and focused search bars" width="908"></a>
</p>

- **Ask YouTube** — hides the button in the search bar, both when idle and when focused.
- **AI question suggestions** — hides the Ask YouTube section in the search dropdown.
- Regular search, search suggestions and voice search stay available.

Version 1.8.1 was verified on YouTube's live homepage in Chrome.

*The comparisons above are Chrome test pages showing the behaviour of the extension against inspected controls. [Live app screenshots](#live-app-screenshots)*

## Install in Chrome

1. [Download ZIP](https://github.com/iamsg08/hide-google-ai/archive/refs/heads/main.zip) and extract it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Refresh your open Google and YouTube tabs.

- **Already installed?** Update the files in the same folder, click **Reload** on the extension card, then refresh your tabs.
- Chrome may ask you to allow access to YouTube when upgrading from a version before 1.8.0.
- Keep the folder where Chrome loaded it. [Chrome’s unpacked extension guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Extension options

<p align="center">
  <a href="docs/screenshots/extension-options.png"><img src="docs/screenshots/extension-options.png" alt="All 14 extension options, including Ask YouTube, grouped by app and feature" width="908"></a>
</p>

- Open `chrome://extensions` → **Details** → **Extension options** for **Hide Google AI**.
- All 14 options start checked. Uncheck any item to show it again.
- Changes save automatically and apply to open tabs.

## Live app screenshots

<details>
<summary>Five Chrome comparisons from the original 1.4.0 check</summary>

- **Search** — The AI Overview disappears. Version 1.6.0 also targets the AI Mode tab visible here.

<p align="center">
  <a href="docs/screenshots/search-comparison.png"><img src="docs/screenshots/search-comparison.png" alt="Google Search before and after hiding AI Overview" width="908"></a>
</p>

- **Docs** — The Gemini menu, Ask Gemini button and Refine control disappeared.

<p align="center">
  <a href="docs/screenshots/docs-comparison.png"><img src="docs/screenshots/docs-comparison.png" alt="Google Docs menu, toolbar and selection controls before and after hiding" width="908"></a>
</p>

- **Sheets** — The sheet filled the space left by the Gemini side panel.

<p align="center">
  <a href="docs/screenshots/sheets-comparison.png"><img src="docs/screenshots/sheets-comparison.png" alt="Google Sheets with a Gemini side panel and a full-width sheet after hiding" width="862"></a>
</p>

- **Slides** — The image and video generation icons disappeared from the side rail.

<p align="center">
  <a href="docs/screenshots/slides-comparison.png"><img src="docs/screenshots/slides-comparison.png" alt="Google Slides side rail before and after hiding generation icons" width="486"></a>
</p>

- **Drive** — Ask Gemini disappeared from the toolbar and file context menu. The separate chip above the file list stayed visible.

<p align="center">
  <a href="docs/screenshots/drive-comparison.png"><img src="docs/screenshots/drive-comparison.png" alt="Google Drive toolbar and file context menu before and after hiding Ask Gemini" width="680"></a>
</p>

- The Docs floating prompt bar, Listen to this tab, and Gmail's Help me write were unavailable in those views.
- Google’s layout and available controls can vary by account and region.

</details>

## Why I maintain this

- I got tired of Gemini buttons and prompts showing up in apps I use for work.
- I keep this personal copy so I can choose what to hide and update the rules when Google changes its apps.

## Credits

- **Linus Tech Tips** created the original **Hide Gemini in Google Workspace 1.4.0** extension. [Original YouTube video](https://www.youtube.com/watch?v=HM4pCw4nrFY)
- **MichaelLMG** posted the public-domain release. Thanks to the **LTT community** for sharing it. [LTT forum release and discussion](https://linustechtips.com/topic/1645121-ai-ruined-google-docs-i-removed-it/)
- The first commit preserves the downloaded extension as the baseline for this project.
