# Lit Your Brand — local redesign preview

A responsive static-site redesign for Lit Your Brand, using the approved Midnight Blue palette and the existing video files.

## Preview locally

From the workspace root, run:

```powershell
node .\work\preview-server.js .\outputs\lit-your-brand
```

Then open <http://127.0.0.1:4173/>.

## Project files

- `index.html` — page content, SEO and social metadata
- `styles.css` — palette, responsive layouts and motion
- `script.js` — intro, mobile navigation, section reveals and WhatsApp enquiry
- `assets/` — original videos, poster graphics, favicon and social-sharing preview

The video files in `assets/` are preserved byte-for-byte. Portfolio posters are graphic loading cards, not frames from the footage. The website uses click-to-play for portfolio and testimonial clips; the existing hero clip remains unchanged.

## Contact behaviour

The required name, WhatsApp number and editing type are formatted into a WhatsApp message. The form does not store submissions or send a message automatically. WhatsApp number: `+91 6377094165`.

## Editable details

The founder biography, revision policy, software details, file-transfer limits, email address, Instagram profile and YouTube channel remain placeholders until confirmed.

## Publishing

This folder is a local review preview. The existing public site and GitHub Pages deployment have not been changed for this redesign. Push or deployment should happen only after owner approval of the preview.

