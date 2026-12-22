# Autoshed's explainer video

The source of the 2:14 film that explains how Autoshed works: script, 3D stage, voice, music, captions and checks.
Everything is drawn and played by code; nothing is filmed, drawn by an image model or bought. The rendered files stay
out of git, and nothing here is published or linked from the site.

| File | What it is |
|---|---|
| `script.mjs` | The film line by line: what the voice says, what stands on screen, the pauses. Start here to change words |
| `script.md`, `autoshed.vtt` | The script to read and the captions, both written by the render |
| `claims.md` | Every claim, its source, and whether it is true now or planned |
| `youtube.md` | Titles and description, for when Zach wants them |
| `stage/` | The toy shed. `look.js` materials and light, `world.js` the models, `beats.js` when things happen, `film.js` the movement and the camera |
| `voice.mjs`, `narration.mjs` | The voice, and the timeline worked out from how long each line takes to say |
| `sound.py` | The music and the sound effects |
| `render.mjs`, `check.mjs`, `sheet.mjs`, `shots.mjs` | The commands below |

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

The first render downloads the voice model (326 MB) into `.cache/`. After that a full render takes about three minutes
on a 16-core computer with a graphics card. If Python isn't on the path as `python` or `python3`, set `PYTHON` to its
full path. The films land in `out/`:

- `autoshed-music.mp4`: voice, music and effects. The main version.
- `autoshed.mp4`: voice only.
- `autoshed-silent.mp4`: no sound at all.
- `autoshed-thumbnail.png`, `narration.wav`.

After a change to `sound.py` alone, this keeps the picture. It stops with an error if the lines or pauses have changed
since the picture was drawn:

```powershell
npm.cmd run render -- --reuse
```

Then check it. This measures length, format, loudness, how far the music sits under the voice, black or frozen
stretches, and what a speech recogniser hears against the script (the first run downloads the recogniser). It also
saves a still for every second in `out/stills/`:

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

## The idea, and the two it beat

- **The shed with one key** (chosen): a toy town on a workbench, a long shed with its front off, a railway through it,
  clockwork agents, three locked doors and one brass key. The camera never cuts. It won because the thing people most
  need to understand, that agents work but a person decides, is an object that can be seen in every scene with the
  sound off.
- **One card's journey**: follow a single idea card from desk to desk. Clear, but it shows the steps and not who
  decides. The card survived: it is Nell's, and it rides through the shed.
- **The sieve**: hundreds of ideas falling through finer and finer mesh. Strong on "most are dropped", weak on
  everything after, and it needs numbers that go stale.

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
