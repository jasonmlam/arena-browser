# Arena Browser

Browse your vault with Are.na inspired channels and blocks - a visual interface to reference and organize files.

## Preview

<p align="center">
  <img src="src/assets/demo.png" alt="Arena Browser desktop interface showing channels and blocks" width="720"><br>
  <em>Desktop View</em>
</p>

<p align="center">
  <img src="src/assets/demo-phone.jpg" alt="Arena Browser on Obsidian mobile: channel list with thumbnails and navigation" width="300"><br>
  <em>Mobile View</em>
</p>

## Features

- Subfolders become **channels**, files inside them become **blocks**
- Images render as thumbnails, markdown files show text previews, everything else shows a filetype badge
- Drag files from Finder or your desktop directly into a channel
- Drag blocks between channels to reorganize
- Right-click channels and blocks for additional actions

## Installation

You can install the plugin via the Community Plugins tab within Obsidian. Search for "Arena Browser."

To install manually, copy `main.js`, `styles.css`, and `manifest.json` into your vault at `.obsidian/plugins/arena-browser/`, then enable the plugin in Settings → Community Plugins.

## Usage

After enabling the plugin, click the grid icon in the ribbon or use the Command Palette → **Open Arena browser**.

- **Create a channel**: Click **+ New channel** or use Command Palette → _Create new channel_
- **Add blocks**: Drag files from Finder or your desktop into a channel
- **Move blocks**: Drag blocks between channels in the browser
- **Open a file**: Click any block to open it in the editor

## Folder structure

Arena Browser maps directly to your vault's folder structure. By default it looks for a folder named `arena` at your vault root:

```
vault/
└── arena/
    ├── design-resources/
    │   ├── screenshot.png
    │   └── notes.md
    └── mood-board/
        └── reference.pdf
```

## Settings

- **Root folder**: The vault folder Arena Browser treats as its top level (default: `arena`)

## Network usage

Arena Browser makes outbound network requests in the following situations:

- **Are.na imports and cover refreshes** — the plugin requests channel or block data from `api.are.na` and downloads media from URLs supplied by Are.na. If you enter an Are.na access token in settings, it is sent to the Are.na API to authenticate requests. Access to private channels requires a token with permission to view them.
- **URL bookmarks** — when you paste or drop an HTTP/HTTPS URL into a channel, the plugin fetches the page to read its `<title>` and Open Graph metadata (`og:title`, `og:description`, `og:image`) and downloads any thumbnail it uses.
- **Spotify & SoundCloud cover art** — for links from `open.spotify.com` and `soundcloud.com`, the plugin calls the platform's public oEmbed endpoint to retrieve the cover thumbnail URL, then downloads that image.
- **Screenshot previews (optional)** — if you add an [Apify](https://apify.com) API token under **Settings → Arena Browser → Apify API token**, the plugin sends the bookmark URL and your token to Apify to generate a screenshot.

The plugin reads clipboard contents when you paste into a channel's block input. Pasted images are saved to the vault, and pasted URLs use the bookmark workflow described above.

No analytics, telemetry, or tracking of any kind are collected or transmitted.

## License

MIT — see [LICENSE](LICENSE).
