# Autoshed's explainer video

The source of the 2:35 film that explains how Autoshed works: script, 3D stage, voice, music, captions and checks.
Everything is drawn and played by code; nothing is filmed, drawn by an image model or bought. The rendered files stay
out of git, and nothing here is published or linked from the site.

| File | What it is |
|---|---|
| `script.mjs` | The film line by line: what the voice says, what stands on screen, the pauses. Start here to change words |
| `script.md`, `autoshed.vtt` | The script to read and the captions, both written by the render |
| `claims.md` | Every claim, its source, and whether it is true now or planned |
| `youtube.md` | Titles and description, for when Zach wants them |
| `stage/` | The toy shed. `look.js` materials and light, `parts.js` the small models, `world.js` the set, `beats.js` when things happen, `motion.js` how things drive and carry, `film.js` the movement and the camera, `overlap.js` what touches what |
| `voice.mjs`, `narration.mjs` | The voice, and the timeline worked out from how long each line takes to say |
| `sound.py` | The music and the sound effects |
| `render.mjs`, `overlap.mjs`, `check.mjs`, `sheet.mjs`, `shots.mjs` | The commands below |

## Render it

You need Node 24 or later, and Python 3.12 or later with NumPy. FFmpeg comes with the packages. From this folder, in
PowerShell:

```powershell
npm.cmd ci
```

```powershell
npx.cmd playwright install chromium
```

```powershell
python -m pip install numpy
```

```powershell
npm.cmd run render
```

The first render downloads the voice model (326 MB) into `.cache/`. After that a full render takes about
three and a half minutes on a 16-core computer with a graphics card. If Python isn't on the path as `python` or
`python3`, set `PYTHON` to its full path. The films land in `out/`:

- `autoshed-music.mp4`: voice, music and effects. The main version.
- `autoshed.mp4`: voice only.
- `autoshed-silent.mp4`: no sound at all.
- `autoshed-thumbnail.png`, `narration.wav`.

After a change to `sound.py` alone, this keeps the picture. It stops with an error if the lines or pauses have changed
since the picture was drawn:

```powershell
npm.cmd run render -- --reuse
```

Nothing in the film may pass through anything else. This reads all 4,649 frames for overlaps in about 20 seconds and
names each one; the few that are meant, such as an arm holding a tool, are listed at the top of `overlap.mjs`. A render
runs it first and stops if it fails:

```powershell
npm.cmd run overlap
```

Then check the film. This measures length, format, loudness, how far the music sits under the voice, black or frozen
stretches, the overlaps again, and what a speech recogniser hears against the script (the first run downloads the
recogniser). It also saves a still for every second in `out/stills/`:

```powershell
npm.cmd run check
```

```powershell
npm.cmd run sheet
```

To look at single moments without rendering, give seconds or a range with a step. They go to `out/shots/`:

```powershell
node shots.mjs 12.5 40:46:0.5
```

## How it is made

The stage is a web page with one function, `window.seek(t)`, that draws the film at second `t` and nothing else. The
render opens it in several headless Chromium pages, asks for each frame and hands the pictures to FFmpeg. Nothing
depends on the clock, so every render has the same movement. The times come from the spoken lines: when a line gets
longer, everything after it moves.

## The idea

A toy yard with a red garden shed in the middle, clockwork agents, three locked doors and one brass key. Two things
have to be seen with the sound off: the shed is where the tools are kept, so agents go in through its doors and come
out with the one the job needs; and a person decides, so nothing gets past a door until Zach turns the key.

The first version (gebs2180/autonomy#272) had a long shed with its front off and a railway through it. Zach liked the
style but not things going through walls, a shed that nobody fetched anything from, or how little it said about looking
after a live app (Zach, 2026-12-22). This version has a new set, the overlap check and a section on that.

It shows the lab's final state, with agents opening their own fixes (Zach, 2026-12-22), not how it runs in December
2026. `claims.md` marks what is still planned and what unlocks it.

## Licenses

Every tool and typeface is free to use. No stock art, stock music, samples or recordings.

| Used for | What | License |
|---|---|---|
| Voice | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), a blend of its voices `af_heart` and `af_bella` | Apache-2.0 |
| Running the voice | [kokoro-js](https://github.com/hexgrad/kokoro) | Apache-2.0 |
| Pronunciation, inside kokoro-js | [phonemizer.js](https://github.com/xenova/phonemizer.js), which contains eSpeak NG | Apache-2.0; eSpeak NG is GPL-3.0 |
| Speech check | [Transformers.js](https://github.com/huggingface/transformers.js) and Whisper base.en | Apache-2.0 |
| 3D | [three.js](https://github.com/mrdoob/three.js) | MIT |
| Frames | [Playwright](https://github.com/microsoft/playwright) and Chromium | Apache-2.0; Chromium BSD-3-Clause and others |
| Video and sound mixing | FFmpeg, through [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static) | GPL-3.0-or-later |
| Type | Bricolage Grotesque and Patrick Hand, through Fontsource | OFL-1.1 |
| Music and effects | Written in `sound.py` with [NumPy](https://numpy.org) and Python | BSD-3-Clause; PSF |

The GPL tools run while the film is made. None of their code is in this repo or in the video.
