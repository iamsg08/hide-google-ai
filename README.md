# Hide Google AI

A Chrome extension that hides selected Gemini controls, AI features, and Upgrade buttons in Google apps. Google account settings and Chrome’s own Gemini controls are outside its scope.

Google keeps putting Gemini buttons and prompts in apps I use to get work done. I wanted a way to hide the ones I never reach for. I put the original extension on GitHub as a private project so I can maintain it myself and make the changes I want as Google’s apps evolve.

## Credits

Thanks to the **Linus Tech Tips team** for creating the original **Hide Gemini in Google Workspace 1.4.0** extension, to **MichaelLMG** for posting the release, and to the **LTT community** for sharing it. The LTT release post says the original extension was released into the public domain. The first commit in this repo preserves the downloaded extension as the starting point for my changes. [Original LTT YouTube video](https://www.youtube.com/watch?v=HM4pCw4nrFY) · [LTT forum release and discussion](https://linustechtips.com/topic/1645121-ai-ruined-google-docs-i-removed-it/)

## Install in Chrome

1. Sign in to GitHub with access to [the private repository](https://github.com/iamsg08/hide-google-ai), then choose **Code → Download ZIP**. [Download ZIP directly](https://github.com/iamsg08/hide-google-ai/archive/refs/heads/main.zip)
2. Extract the ZIP.
3. In desktop Chrome, open `chrome://extensions` and turn on **Developer mode**.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
5. Refresh any open Google tabs you want the extension to affect.

Keep the extracted folder at the same path while using the extension. Chrome loads it directly, with no build or dependencies to install. [Chrome’s unpacked extension guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

If your unpacked extension already points to this repository, update the files, click **Reload** on the extension’s card, and refresh any open Google tabs.

## What it targets

| Google app | Elements the extension targets |
| --- | --- |
| Search | AI Overviews, AI Mode buttons and tabs, and matching Gemini panel and button elements. Search support covers `www.google.com`, `www.google.com.au`, `www.google.co.uk`, and `www.google.ca`. |
| Docs | The Gemini side panel and **Ask Gemini** button, the floating prompt bar, **Refine** in the selection popup, Gemini menu entries such as **Help me write**, and **Listen to this tab**. |
| Sheets | The Gemini side panel, **Ask Gemini** and **Upgrade** buttons, and Gemini menu entries such as **Fill column with Gemini** and **Analyze with Gemini**. |
| Slides | The Gemini side panel and **Ask Gemini** button, AI menu items, the **Create a slide** toolbar button, and the side controls **Generate an image** and **Turn into video**. |
| Drive | The Gemini side panel, **Ask Gemini** button and chip, **Upgrade** button, and matching Gemini entries in the file context menu. |
| Gmail | The Gemini side panel, **Ask Gemini** and **Upgrade** buttons, and **Help me write** in the compose toolbar. |

All 13 hiding options start enabled. To show an item again, go to `chrome://extensions`, open **Details → Extension options** for **Hide Google AI**, and uncheck that item. Settings save automatically. The **Upgrade button** option under **Promotions** applies to Gmail, Drive, and Sheets.

## Before and after

These screenshots show the live Chrome check for version 1.4.0 on 10 December 2026. The left side shows hiding off and the right side shows hiding on. Click an image to see it at full size.

### Google Search

The AI Overview disappeared and the standard results moved up. The AI Mode tab stayed visible on this Google Search layout.

[![Google Search with an AI Overview on the left and standard results on the right. The AI Mode tab is visible on both sides.](docs/screenshots/search-comparison.png)](docs/screenshots/search-comparison.png)

### Google Docs

The Gemini menu, Ask Gemini toolbar button, and Refine control disappeared.

[![Google Docs menu, toolbar, and selected-text views with Gemini controls visible on the left and hidden on the right.](docs/screenshots/docs-comparison.png)](docs/screenshots/docs-comparison.png)

### Google Sheets

The Gemini side panel disappeared and the sheet filled the space.

[![Google Sheets with its Gemini side panel open on the left and the sheet filling the space on the right.](docs/screenshots/sheets-comparison.png)](docs/screenshots/sheets-comparison.png)

### Google Slides

The Generate an image and Turn into video icons disappeared from the side rail.

[![Two views of the Google Slides side rail with the generation icons visible on the left and hidden on the right.](docs/screenshots/slides-comparison.png)](docs/screenshots/slides-comparison.png)

### Google Drive

Ask Gemini disappeared from the top toolbar and the file context menu. The separate Ask Gemini chip above the file list stayed visible in this check.

[![Google Drive toolbar and file context menu with Ask Gemini visible on the left and hidden on the right.](docs/screenshots/drive-comparison.png)](docs/screenshots/drive-comparison.png)

The Docs floating prompt bar, **Listen to this tab**, and Gmail’s **Help me write** were unavailable in the views tested. Gmail’s **Try Gemini** button stayed visible.

## Quick check

Open a Google Doc that shows **Ask Gemini**, or open Google Search results that show an **AI Overview**. Toggle the corresponding checkbox in **Extension options** and watch the element reappear or disappear on the open tab. Google can vary the features it shows by account and region, and changes to its pages can break existing hiding rules.
