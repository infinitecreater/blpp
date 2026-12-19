# LPP Scratch

A customized Scratch 3 GUI whose toolbox keeps only flow/control blocks and the `lpp` extension. The `lpp` extension adds a unified Canvas API for drawing on the stage (current sprite costumes, shapes, text) plus the language builtins (JSON, Math, Canvas).

## Live site

GitHub Pages: <https://infinitecreater.github.io/lpp-scratch/>

## Repository layout

- Repository root: the built static site served by GitHub Pages (`index.html`, `gui.js`, `static/`, `chunks/`, `extension-worker.js`).
- `source/lpp-extension/`: lpp extension source (`D:\lpp-scratch-main`) including Canvas, try/catch fixes and the DeepSeek bug fixes.
- `source/scratch-gui/`: customized Scratch GUI source (`D:\lpp-scratch-gui`) with the trimmed toolbox and unsandboxed lpp registration.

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
