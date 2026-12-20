# blpp

A block-based programming IDE built on the lpp language extension. The toolbox keeps only the `blpp` extension (flow control + language builtins); the stage is retained for rendering and Canvas drawing, sprites are removed, and costumes/audio are managed together in a unified folder tree.

## Live site

GitHub Pages: <https://infinitecreater.github.io/blpp/>

## Repository layout

- Repository root: the built static site served by GitHub Pages (`index.html`, `gui.js`, `static/`, `chunks/`, `extension-worker.js`).
- `source/lpp-extension/`: blpp/lpp extension source (`D:\blpp-main`).
- `source/scratch-gui/`: customized GUI source (`D:\blpp-gui`) with the trimmed toolbox and unsandboxed blpp registration.

## Rebuild

Extension bundle:

```bash
cd source/lpp-extension
npm install
npm run build
# copy dist/withL10n.global.js into source/scratch-gui/src/lpp/
```

GUI static site:

```bash
cd source/scratch-gui
npm install --ignore-scripts
npm run build
# copy build/ output to the repository root
```

## Notes

- The GUI registers the lpp extension unsandboxed at startup and runs in a flow-editor style layout.
- The Canvas overlay maps Scratch coordinates `[-240,240] × [-180,180]` to the stage and supports HiDPI.
