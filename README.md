# YouTube Shorts → Standard Player
Automatically redirects YouTube Shorts links to the normal YouTube video page.

> This extension is not maintained. If YouTube updates with a breaking change, edit `content.js` to fix - it's less than 40 lines of code!

Instead of this:

https://www.youtube.com/shorts/dQw4w9WgXcQ

You get this:

https://www.youtube.com/watch?v=dQw4w9WgXcQ

## Features
- Works on Firefox Nightly and Chrome (and derivatives)
- Handles desktop and mobile links
- Manifest v3
- No UI, analytics, or ads

> Note:
> On Firefox-based browsers, you may briefly see the Shorts interface before being redirected. This is due to browser limitations and cannot be fully eliminated.

## Installation
### Chrome
1. Download `longs.zip` from Releases and extract
2. Open `chrome://extensions`
3. Enable **Developer Mode**
4. Click **Load unpacked**
5. Select the extracted folder

### Firefox
1. Download `longs.zip` from Releases
2. Open `about:addons`
3. Click the gear icon
4. Click `Install Add-on From File`
5. Select the downloaded file

> Firefox users:
> This extension is distributed unsigned. Firefox Nightly and some Firefox-based browsers support permanent unsigned extensions. Firefox Stable users can load it temporarily via about:debugging

## Why this exists

YouTube Shorts force a UI that is:
- Hard to seek
- Keyboard-hostile
- Bad for longer content

This restores the normal player for videos uploaded as shorts.