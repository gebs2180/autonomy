# Autoshed's explainer video, drawn in ink

One of four new versions of the film that explains how Autoshed works, made for Zach to choose from. This one is a
sketchbook page that draws itself: ink lines on warm paper, hatching, and one pot of red paint. Script, drawing,
voice, music and checks are all code. Nothing is filmed, drawn by an image model, traced or bought. The rendered
files stay out of git, and nothing here is published or linked from the site.

| File | What it is |
|---|---|
| `script.mjs` | The film line by line: what the voice says, what is lettered on the paper, the pauses. Start here to change words |
| `script.md`, `autoshed-sketch.vtt` | The script to read and the captions, both written by the render |
| `claims.md` | Every claim, its source, and whether it is true now or planned |
| `youtube.md` | Title and description, for if Zach wants them |
| `stage/ink.js`, `gl.js`, `letters.js` | The pen (strokes, hatching, wash, the slight wobble), the paper, and the film's own handwriting |
| `stage/place.js`, `world.js`, `cast.js` | Where things stand, the drawing itself, and the people, agents and tools |
| `stage/move.js`, `beats.js`, `film.js` | How things move, what happens when, and the drawing of one frame |
| `voice.mjs`, `narration.mjs` | The voice, and the timeline worked out from how long each line takes to say |
| `cues.mjs`, `sound.py` | The moments that make a sound, and the music and sound effects |
| `render.mjs`, `overlap.mjs`, `near.mjs`, `marks.mjs`, `check.mjs`, `sheet.mjs`, `shots.mjs` | The commands below |

## The idea, and the two it beat

- **One pot of red** (chosen): one big drawing with a tool shed at its centre. Everything is black ink except one pot
  of red paint, and only Zach has it. Agents walk into the shed and come out with the tool for the job: a spyglass to
  read with, scales to weigh with, the template to build from, a lantern to find a fault with. It won because it
  answers two questions without a word: what the shed is for (you see what comes out of it) and who decides (you see
  red). Both still work with the sound off.
- **The loan book**: the film as the pages of the shed's own ledger, one tool signed out per page. It explained the
  shed well, but it cut from page to page, so the place never became a place.
- **One letter's journey**: follow the paper tag Rosa loses through every step until it comes back as an app. Warm, but
  the shed became a stop on the way instead of the heart of the picture, and the live app's troubles came as a sequel.

## The rules of the drawing

- **Red is a decision, and only Zach's brush makes it**: the trade he picks, the tick on the idea, the pass mark, the
  three limits for the notes, the cross or tick on a tested idea, the open gate. His hat is the same red. Lettering is
  red only where the words are about what he decides. The other colours are a yellow for a light that is on and a
  grey-brown wash for shade.
- **The camera never cuts.** It travels over one page, and by the end the whole page is drawn.
- **The scheduled check is a tin watchdog.** It looks, and it barks at the shed, where an agent hears it. It carries no
  tools and touches nothing.
- **The agents are tin cans with paper hats**, so nobody takes them for people.
- **It shows the lab with every gate passed** (Zach, 2026-12-22): the scout goes out on a schedule, agents send the
  notes inside Zach's limits, put changes live and open their own fixes. What isn't running yet is marked "planned" in
  `claims.md`, with what unlocks it, and the film never says "now" about it.

## Nothing passes through anything

`overlap.mjs` follows everybody and everything that moves as boxes in the drawing's own space, and compares them with
the walls, door leaves, posts, bars, tables, trees and one another. It looks 60 times for each second of film: every
frame, and the moment half-way to the next. It also looks for anybody who jumps to another place while in the picture.
It exits with 1 when it finds a contact that isn't meant, or such a jump.

These contacts are meant:

- **A hand and the thing it picks up, puts down or carries**: hammer, box of parts, spyglass, scales, lantern, pages,
  report, letter, limits card, notes, easel, brush, pot, Rosa's shoe, and the app being built and pushed.
- **Two hands** as a thing goes from one to the other.
- **A hand on a door leaf** it pushes, and **a door leaf on the post** it hangs from.
- **The brush** in the pot, and on what it marks: stand, page, jars, limits card, gate.
- **Things resting on or in others**: a page on the scales, on another page or in the dropped box, notes in a fan, the
  app on its cart, a tag tied to a shoe.

The run lists each of them with its seconds, and counts apart the contacts that happen outside the picture, for
example someone taking their place before the camera arrives. `near.mjs` draws ten stills a second around every door,
bar, gate, pick-up and hand-over, for a person to look at.

## The paint comes off the brush

A painted mark has no clock of its own. `paintAt` in `beats.js` moves the hand, works out where the tip of the brush
has been, and draws the paint there and nowhere else. While he paints, Zach is drawn after the thing he paints, so the
brush and the hand are in front of it.

`overlap.mjs` measures this too, for every mark: no paint before the brush touches, the wet end at the tip, no paint
that goes away again, the brush in front from the reach until it is away, and the hand at the pot whenever the brush
leaves it or goes back. It also holds the ticks on the job slip, the good page, the limits card and the gate's sign at
least three pixels inside their paper or board for as long as they are seen. The crosses and ticks at the jars are
free. `marks.mjs` draws the same moments close up, at the film's own thirty stills a second.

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
`python3`, set `PYTHON` to its full path. When several renders share a computer, set `RENDER_LOCK` to a folder name
they all use, and they take turns. The films land in `out/`:

- `autoshed-sketch-music-d-phone.mp4`, `-music-e-phone.mp4` and `-music-f-phone.mp4`: the whole film with each of the
  three pieces of music, 1280x720 and under 28 MB, to send to a phone.
- `autoshed-sketch-voice.mp4`: voice only, full size.
- `autoshed-sketch-silent.mp4`: no sound at all, full size.
- `autoshed-sketch-thumbnail.png`, `narration.wav`.

## The three pieces of music

`sound.py` makes them. Each is a steady background with a short hook that comes and goes. The music thins out when the
app goes quiet, fills up again when it answers, and ends on a chord after the voice.

| | Feel | Tempo | Key | Instruments | Hook plays |
|---|---|---|---|---|---|
| d | The Bowerkeep video's track, fitted to this film | 100 | D major | Bouncing synth plucks, soft synth hook, pad, bass, light percussion | 37% of the film |
| e | Lightly upbeat groove | 104 | F major | Short looping synth hook, warm electric chords, pad, round bass, soft drum machine | 56% |
| f | Dreamier, slower groove | 84 | E flat major | Softer synth hook with a long echo, wide pad, deep bass, sparser drum machine | 49% |

e and f are made by one function from the settings in `GROOVES`, in `sound.py`: `tempo`, `bright`, `hook_on` and
`hook_off` (how many bars the hook stays and rests) and `drums` (how loud the drum machine is). The chords, the hook's
notes and the drum patterns are there too.

This makes the full-size film with one of them, `autoshed-sketch.mp4`, and a smaller copy, `autoshed-sketch-720p.mp4`.
It keeps the picture already drawn:

```powershell
npm.cmd run render -- --reuse --music d
```

After a change to `sound.py` or `cues.mjs` alone, `--reuse` without a letter redoes the sound. It stops with an error if the lines or pauses
have changed since the picture was drawn:

```powershell
npm.cmd run render -- --reuse
```

Then check it. `overlap` needs no render. `check` measures length, format, loudness, how far the music sits under the
voice, black or frozen stretches, and what a speech recogniser hears against the script (the first run downloads the
recogniser). It also saves a still for every second in `out/stills/`. `sheet` makes the contact sheet:

```powershell
npm.cmd run overlap
```

```powershell
npm.cmd run near
```

```powershell
npm.cmd run marks
```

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

The stage is a web page with one function, `window.seek(t)`, that draws the film at second `t` and nothing else. Every
line in the picture is a list of points with a moment when the pen starts and one when it stops, so a drawing can be
shown half made. The render opens the page in four headless Chromium pages, asks for each frame and hands the pictures
to FFmpeg. Nothing depends on the clock, so every render has the same movement. The times come from the spoken lines:
when a line gets longer, everything after it moves, and `overlap` should be run again.

## Licenses

Every tool is free to use. No stock art, stock music, samples, recordings or typefaces: the lettering is drawn by
`letters.js`.

| Used for | What | License |
|---|---|---|
| Voice | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), a blend of its voices `af_heart` and `af_bella` | Apache-2.0 |
| Running the voice | [kokoro-js](https://github.com/hexgrad/kokoro) | Apache-2.0 |
| Pronunciation, inside kokoro-js | [phonemizer.js](https://github.com/xenova/phonemizer.js), which contains eSpeak NG | Apache-2.0; eSpeak NG is GPL-3.0 |
| Speech check | [Transformers.js](https://github.com/huggingface/transformers.js) and Whisper base.en | Apache-2.0 |
| Frames | [Playwright](https://github.com/microsoft/playwright) and Chromium | Apache-2.0; Chromium BSD-3-Clause and others |
| Video and sound mixing | FFmpeg, through [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static) | GPL-3.0-or-later |
| Drawing, lettering, paper | Written in `stage/` | This repo's own |
| Music and effects | Written in `sound.py` with [NumPy](https://numpy.org) and Python | BSD-3-Clause; PSF |

The GPL tools run while the film is made. None of their code is in this repo or in the video.
