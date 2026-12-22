# Autoshed's explainer video, in flat shapes

The source of a 2:31 film that explains how Autoshed works, drawn as flat 2D motion graphics: script, drawings, voice,
music, captions and checks. Everything is drawn and played by code; nothing is filmed, made by an image model or
bought. The rendered files stay out of git, and nothing here is published or linked from the site.

The film shows the lab as it is planned to run once every gate in `docs/plan.md` has passed. Several things in it are
not true yet. `claims.md` says which, and what unlocks each one.

| File | What it is |
|---|---|
| `script.mjs` | The film line by line: what the voice says, what stands on screen, the pauses. Start here to change words |
| `script.md`, `autoshed.vtt` | The script to read and the captions, both written by the render |
| `claims.md` | Every claim, its source, and whether it is true now or planned |
| `youtube.md` | Titles and description, for when Zach wants them |
| `stage/` | The pictures. `beats.js` says when things happen, `film.js` puts the scenes in order, `day.js`, `work.js` and `night.js` are the scenes, `shed.js`, `cast.js` and `props.js` the shed, the people and the tools, `draw.js` and `type.js` the pen and the lettering, `cover.js` the thumbnail |
| `voice.mjs`, `narration.mjs` | The voice, and the timeline worked out from how long each line takes to say |
| `sound.py` | The music and the sound effects |
| `render.mjs`, `check.mjs`, `overlap.mjs`, `sheet.mjs`, `shots.mjs` | The commands below |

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

The first render downloads the voice model (326 MB) into `.cache/`. If Python isn't on the path as `python` or
`python3`, set `PYTHON` to its full path. If other films may be rendering on the same computer, set `RENDER_LOCK` to a
folder path they all use: the render waits until that folder is gone, makes it, and removes it when it ends. The films
land in `out/`:

- `autoshed-music.mp4`: voice, music and effects. The main version.
- `autoshed-music-720p.mp4`: the same at 1280 by 720, small enough to send.
- `autoshed.mp4`: voice only.
- `autoshed-silent.mp4`: no sound at all.
- `autoshed-thumbnail.png`, `narration.wav`.

After a change to `sound.py` alone, this keeps the picture. It stops with an error if the lines, the pauses or the stage
files have changed since the picture was drawn:

```powershell
npm.cmd run render -- --reuse
```

Then check it. The first command measures length, format, loudness, how far the music sits under the voice, black or
frozen stretches, and what a speech recogniser hears against the script (the first run downloads the recogniser). It
also saves a still for every second in `out/stills/`. The second looks for anything passing through anything else. The
third makes a contact sheet:

```powershell
npm.cmd run check
```

```powershell
npm.cmd run overlap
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
longer, everything after it moves. The music and the effects are timed from the same `beats.js` as the pictures.

## Nothing goes through anything

Every solid thing writes down its outline and the depth it stands at as it is drawn. `overlap.mjs` goes through every
frame and reports any two solid things at the same depth whose outlines cover the same spot, unless the pair is one of
these, which are meant. The list is `MEANT` in that file.

- **In Zach's hand:** the punch, the tag, the scissors sign, the marking pole, and the report and the letter about
  money once he has them.
- **In an agent's hand:** the scout's lens and note 1; the critic's scales, and its hand on the first cart; the
  checker's lantern and note 2; the builder's note 3; the template crate, which two builders carry between them; the
  ops agent's wrench, spare part, report, support letter and letter about money.
- **Two hands meeting:** Zach and the ops agent, only for the moment the report changes hands and the moment the
  letter does.
- **Out of the slot:** the mailbox with each of the two letters.
- **Tied or fixed on:** the five coats and their tags, the loaf sign on the first cart, the scissors sign on the
  second.
- **Ruth's coat:** with Ruth as she hangs it up, with its own tag, and with the shed as it turns into that tag.

Lettering counts as solid only against other lettering. A picture on a screen or on paper isn't solid.

## The idea, and the two it beat

- **The tag that becomes a shed** (chosen). Ruth, who alters clothes, loses a paper job tag. Turned point up, a tag is
  a shed: the same five-sided shape, with the hole as its window. Inside, every tool hangs on its own painted outline,
  so an empty outline means a job is under way. Zach decides by punching a hole in the tag, with the one tool that no
  agent takes. It won because one shape carries the customer's problem, the place and the decisions, and all three can
  be followed with the sound off.
- **One shape's journey**: a single circle that is a button, then a lens, a coin, a wheel and a moon. It would
  have flowed best, but the shed would have been one stop out of ten, and it said nothing about who decides.
- **A day in the yard**: sunrise to sunrise outside the shed, with everyone coming and going. Good for the tools, weak
  on the order of the steps, and Zach's three decisions looked like any other errand. Its night survived: it is the
  part about looking after the app.

## Licenses

Every tool and typeface is free to use. No stock art, stock music, samples or recordings.

| Used for | What | License |
|---|---|---|
| Voice | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), a blend of its voices `af_heart` and `af_bella` | Apache-2.0 |
| Running the voice | [kokoro-js](https://github.com/hexgrad/kokoro) | Apache-2.0 |
| Pronunciation, inside kokoro-js | [phonemizer.js](https://github.com/xenova/phonemizer.js), which contains eSpeak NG | Apache-2.0; eSpeak NG is GPL-3.0 |
| Speech check | [Transformers.js](https://github.com/huggingface/transformers.js) and Whisper base.en | Apache-2.0 |
| Frames | [Playwright](https://github.com/microsoft/playwright) and Chromium | Apache-2.0; Chromium BSD-3-Clause and others |
| Video and sound mixing | FFmpeg, through [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static) | GPL-3.0-or-later |
| Type | Gabarito, through Fontsource | OFL-1.1 |
| Music and effects | Written in `sound.py` with [NumPy](https://numpy.org) and Python | BSD-3-Clause; PSF |

The GPL tools run while the film is made. None of their code is in this repo or in the video.
