# Translate to Indonesian

A simple Google Chrome Extension that translates selected text to Indonesian using Google Translate.

## What It Does

When you highlight text on any webpage, you can right-click and choose **Translate to Indonesian**. The extension opens a new popup window with Google Translate and the selected text already filled in.

The extension uses this Google Translate URL format:

```text
https://translate.google.com/?sl=auto&tl=id&text=<ENCODED_SELECTED_TEXT>&op=translate
```

No translation API or content script is required.

## Files

- `manifest.json` - Chrome Extension Manifest V3 configuration.
- `background.js` - Creates the context menu and opens Google Translate.

## How To Load The Extension In Chrome

1. Open Google Chrome.
2. Go to `chrome://extensions`.
3. Turn on **Developer mode** in the top-right corner.
4. Click **Load unpacked**.
5. Select this extension folder.
6. The extension should now appear in your extensions list.

## How To Use

1. Open any webpage.
2. Highlight/select some text.
3. Right-click the selected text.
4. Click **Translate to Indonesian**.
5. Google Translate will open in a new popup window with the selected text translated to Indonesian.

## Updating The Extension

If you edit the extension files, go back to `chrome://extensions` and click the reload button for this extension.
