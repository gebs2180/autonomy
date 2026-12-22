# Autoshed's explainer video, in pixel art

The source of a 2:40 film that explains how Autoshed works: script, pictures, voice, music, captions and checks. It
shows the lab in its final state, with every gate passed and agents opening their own fixes; [`claims.md`](claims.md)
says which parts are planned and what unlocks them. It is one of several versions for Zach to choose from; the first is
in [`video/`](../video/README.md). Everything is drawn and
played by code. Nothing is filmed, bought or drawn by an image model. The rendered files stay out of git, and nothing
here is published or linked from the site.

| File | What it is |
|---|---|
| `script.mjs` | The film line by line: what the voice says, what stands on screen, the pauses. Start here to change words |
| `script.md`, `autoshed.vtt` | The script to read and the captions, both written by the render |
| `claims.md` | Every claim, its source, and whether it is true now or planned |
| `youtube.md` | Titles and description, for when Zach wants them |
| `px.mjs` | The grid: palette, drawing, lettering, and saving a picture |
| `figures.mjs`, `tools.mjs` | The people, the agents and their walk; the tools on the board |
| `buildings.mjs`, `places.mjs`, `nature.mjs` | The shed and its doors; the shop, lane, yard and green; trees, clouds, rain |
| `light.mjs` | The time of day, and the lamps |
| `stage.mjs`, `closeups.mjs`, `film.mjs`, `frame.mjs` | Where things stand, the close-ups, what happens when, and one finished frame |
| `thumb.mjs` | The thumbnail |
| `voice.mjs`, `narration.mjs`, `heard.mjs` | The voice, the timeline worked out from how long each line takes to say, and when each sound falls |
| `sound.py` | The music and the sound effects |
| `render.mjs`, `overlap.mjs`, `doors.mjs`, `check.mjs`, `sheet.mjs`, `shots.mjs` | The commands below |

## Render it

You need Node 24 or later, and Python 3.12 or later with NumPy. FFmpeg comes with the packages. From this folder, in
PowerShell:

```powershell
npm.cmd ci
```

```powershell
python -m pip install numpy
```

```powershell
npm.cmd run render
```

The first render downloads the voice model (326 MB) into `.cache/`. After that a full render takes about a minute with
four worker threads on a 16-core computer. If Python isn't on the path as `python` or `python3`, set `PYTHON` to its
full path. The films land in `out/`:

- `autoshed-music.mp4`: voice, music and effects. The main version.
- `autoshed-music-720p.mp4`: the same at 1280 by 720.
- `autoshed.mp4`: voice only.
- `autoshed-silent.mp4`: no sound at all.

After a change to `sound.py` alone, this keeps the picture. It stops with an error if the picture's source has changed
since it was drawn:

```powershell
npm.cmd run render -- --reuse
```

The thumbnail and the contact sheet:

```powershell
npm.cmd run thumbnail
```

```powershell
npm.cmd run sheet
```

Then check it. The first command measures length, format, loudness, how far the music sits under the voice, black or
frozen stretches, and what a speech recogniser hears against the script (its first run downloads the recogniser). The
other two are described under [Nothing goes through a wall](#nothing-goes-through-a-wall):

```powershell
npm.cmd run check
```

```powershell
npm.cmd run overlap
```

```powershell
npm.cmd run doors
```

To look at single moments without rendering, give a file, the number of columns, a scale, and seconds or a range with a
step:

```powershell
node shots.mjs out/look.png 4 2 12.5 40-46/0.5
```

## How it is made

Every picture is drawn on one grid, 384 by 216, and scaled up five times, so every pixel in the film is the same size
and falls on the same lattice. There is one palette of 57 colours. Night, dusk and rain swap each colour for another
one in the palette, and lamplight swaps it back in a dithered circle, so the light changes without a single blend.
Letters are set in pixel typefaces on the same grid.

A frame depends only on its time, so every render is the same, and the frames can be shared out between threads. The
times come from the spoken lines: when a line gets longer, everything after it moves.

### Nothing goes through a wall

Every moving thing and every solid thing is put on the stage by name, with the strip of ground it stands on, front to
back. `overlap.mjs` draws each of them alone, for every frame of the film, and reports any two that share a pixel while
standing on the same strip. A person behind a door that stands open towards the camera is not a clash; a person whose
strip meets the door's is. When something moves more than three pixels in one frame, the places it skipped are tried
as well, so nothing can leap over a wall between two frames.

Some things are meant to touch, and are listed by name in `overlap.mjs`: a hand and the thing it holds (telephone, tag,
card, lamp, idea sheet, scales, page, stick, notes, template, wrench, lantern, glass, report, letter), the card while
the critic hands it to Zach, two things in the same hands, Zach's hand on the garden gate, and each door with the
one-pixel hinge it swings on. The check prints how long and how far each of them touches, so an odd one stands out.

`doors.mjs` finds every moment a door moves or something is picked up, handed over or put down, and saves close stills at
twelve a second, for a person to look at.

## The idea, and the two it beat

- **The board with painted outlines** (chosen): one idea crosses a yard from a rainy morning to the next sunrise. Each
  job begins with somebody going into the shed to fetch the right tool, and every tool has a painted outline that stays
  empty while it is out. It won because the shed does the work of the story, not the scenery: with the sound off you can
  still see who took what, what it is for, and that it comes back. Watching over a live app also falls naturally at
  night, in the rain, when nobody is at the desk and an agent has to pick the problem up by itself.
- **The seed**: ideas are seeds, grown in the garden beside the shed. Strong on dropping weak ideas early, but the shed
  becomes a backdrop, and a plant doesn't say "web app".
- **Told by the shed**: the whole film from the shelf, looking out as hands take tools and bring them back. Cosy, but it
  can't show the shops, the test or the night round, which all happen outside.

## Licenses

Every tool and typeface is free to use. No stock art, stock music, samples or recordings.

| Used for | What | License |
|---|---|---|
| Voice | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), a blend of its voices `af_heart` and `af_bella` | Apache-2.0 |
| Running the voice | [kokoro-js](https://github.com/hexgrad/kokoro) | Apache-2.0 |
| Pronunciation, inside kokoro-js | [phonemizer.js](https://github.com/xenova/phonemizer.js), which contains eSpeak NG | Apache-2.0; eSpeak NG is GPL-3.0 |
| Speech check | [Transformers.js](https://github.com/huggingface/transformers.js) and Whisper base.en | Apache-2.0 |
| Running both models | [ONNX Runtime](https://github.com/microsoft/onnxruntime) | MIT |
| Reading the typefaces | [opentype.js](https://github.com/opentypejs/opentype.js) | MIT |
| Type | Jersey 10 and Pixelify Sans, through Fontsource | OFL-1.1 |
| Video and sound mixing | FFmpeg, through [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static) | GPL-3.0-or-later |
| Music and effects | Written in `sound.py` with [NumPy](https://numpy.org) and Python | BSD-3-Clause; PSF |

The GPL tools run while the film is made. None of their code is in this repo or in the video.
