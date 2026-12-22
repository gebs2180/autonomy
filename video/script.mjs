/**
 * The film, line by line: what the voice says, what stands on screen, and what the picture does. Everything else
 * (the length, the captions, script.md, when things move) is worked out from this file and the spoken lines.
 *
 * `say` is spelled for the voice, `caption` for the reader when the two differ, `screen` is the text in the picture
 * (*stars* mark the words set in the accent colour).
 */
export const ADDRESS = "autoshed.app";

export const SCENES = [
  {
    id: "nell",
    title: "Nell's shoebox",
    show: "A paper town on a workbench, late afternoon. Nell, a wooden peg figure, stands on a roof by a chimney, then beside her shoebox. Slips of paper burst out of it and hang in the air. A big grey software box lands beside her and dwarfs her.",
    lines: [
      { key: "meet", say: "This is Nell, and she sweeps chimneys.", screen: "Nell sweeps *chimneys*." },
      { key: "box", say: "Who's due for a visit this year? That's in a shoebox.", screen: "Who's due this year? It's in a *shoebox*." },
      { key: "big", say: "The software she's found is built, and priced, for bigger firms.", screen: "The software she found is for *bigger firms*." },
    ],
  },
  {
    id: "shed",
    title: "The shed with one key",
    show: "One slip blows out of town and the camera follows it along a toy railway to a long shed with its front wall off, like a doll's house. Zach, a peg figure in a blue apron, holds up a brass key. Three locked doors stand along the track behind him.",
    lines: [
      { key: "look", say: "Auto shed looks for small trades with problems like hers, and tests whether a small web app would help.", caption: "Autoshed looks for small trades with problems like hers, and tests whether a small web app would help.", screen: "*Autoshed* looks for small trades like hers." },
      { key: "who", say: "It's one developer, Zack Gheb-hart, in Columbus, Ohio, with software agents to help.", caption: "It's one developer, Zach Gebhardt, in Columbus, Ohio, with software agents to help.", screen: "One developer, *Zach Gebhardt*, and software agents" },
      { key: "key", say: "Agents do a lot of the work. But big decisions are locked doors, and there's one key.", screen: "Big decisions are locked doors. There is *one key*." },
    ],
  },
  {
    id: "scout",
    title: "The scout",
    show: "The key winds up the scout, a teal clockwork beetle with a headlamp. It drives between tall stacks of paper, its lamp picking out sentences, and an idea card rolls out on a wagon as links and dates snap onto it. The next wagon comes back with a flag: zero ideas, and that's fine.",
    lines: [
      { key: "wind", say: "First he picks a small trade. Then he winds up an agent: the scout.", screen: "He picks a trade and winds up the *scout*." },
      { key: "read", say: "It reads forums, reviews and trade articles, and writes up problems, with links and dates.", screen: "Problems come *with links and dates*." },
      { key: "none", say: "Coming back with nothing is fine. A weak idea isn't.", screen: "The scout finds nothing? *That's fine.*" },
    ],
  },
  {
    id: "critic",
    title: "The critic",
    show: "Cards roll up to the critic, a plum beetle with round glasses. It goes over the sources, then beads climb four rods for each card. Where the evidence bead stays low, Zach looks over and pulls a lever, the floor opens and the card falls into a long drawer of dropped ideas under the shed.",
    lines: [
      { key: "doubt", say: "Next, the critic spot-checks the sources and scores each idea.", screen: "The *critic* spot-checks and scores each idea." },
      { key: "ask", say: "Is the problem real? Would anyone pay? Can we build it? What could go wrong?", screen: "Real? Worth paying for? Buildable? *Risky?*" },
      { key: "drop", say: "If the evidence is thin, it says drop it. Zack has the last word.", caption: "If the evidence is thin, it says drop it. Zach has the last word.", screen: "Thin evidence? It says drop it. *Zach decides.*" },
    ],
  },
  {
    id: "door1",
    title: "The first door",
    show: "Nell's card stops at the first locked door. The critic bumps against it and it doesn't move. Zach's key goes in, turns, and the door swings open.",
    lines: [
      { key: "choose", say: "But the critic only advises. Zack decides what gets tested.", caption: "But the critic only advises. Zach decides what gets tested.", screen: "Agents advise. *Zach decides* what gets tested." },
    ],
  },
  {
    id: "test",
    title: "The test",
    show: "A plain web page stands on an easel. A string drops round each of two glass jars: the mark. Paper notes wait in front of Zach, who stamps each one before it flies off to a row of small shops. Two ideas are on test, each with its own jar for replies. Replies drop in. One jar stays below its string, Zach pulls the lever and its card falls through the floor. Nell's jar fills past its string.",
    lines: [
      { key: "small", say: "A test is small: a web page, sometimes an early version, and a short note to businesses like hers.", screen: "The test: *a page* and *short notes*" },
      { key: "mark", say: "Before any note goes out, he signs off the pass mark.", screen: "The *pass mark* is set before any note goes." },
      { key: "send", say: "Zack approves the wording, and sends every note himself.", caption: "Zach approves the wording, and sends every note himself.", screen: "*Zach sends* every note himself." },
      { key: "stop", say: "If the test falls short, he can drop it now, not after months of work.", screen: "Falls short? It can *stop here*." },
    ],
  },
  {
    id: "build",
    title: "The build",
    show: "The key opens the second door. Yellow beetles click parts into a phone-sized app on a wagon: sign-in, database and payments are already fitted, then Nell's list. The wagon runs through five arches. One turns red and a barrier drops; a beetle knocks the loose part straight, it runs again, and all five go green.",
    lines: [
      { key: "yes", say: "If Zack says build, that's the second door.", caption: "If Zach says build, that's the second door.", screen: "Second door: *Zach says build*" },
      { key: "code", say: "Agents write the code, from a template with sign-in, a database and payments already fitted.", screen: "Agents write the code, *from a template*." },
      { key: "checks", say: "Every change runs the same checks, up to a real browser clicking through the app.", screen: "Every change runs the *same checks*." },
      { key: "red", say: "One red light, and it doesn't go in.", screen: "One red light? *It doesn't go in.*" },
    ],
  },
  {
    id: "launch",
    title: "The third door",
    show: "Evening, in the glass porch at the end of the shed. The third door is the biggest, and it stays shut. A small hatch in it opens instead, under a sign: by invitation. Behind it stands a different app, the real one.",
    lines: [
      { key: "open", say: "Opening an app to everyone is the third door. Same key.", screen: "Third door: opening to *everyone*" },
      { key: "young", say: "In real life, no test has finished yet, and nothing has launched.", screen: "December 2026: *no test finished, no launch yet*" },
      { key: "invite", say: "One real app is ready to try, by invitation only.", screen: "One real app to try, *by invitation only*" },
    ],
  },
  {
    id: "run",
    title: "The night round",
    show: "Night. The app stands lit in the porch. A green beetle with a lantern circles it, and two small lamps come on: it answers, private pages are locked. One lamp goes red and a string rings a bell by Zach. The lantern beetle stays outside. Zach lifts the key, and a yellow beetle comes to mend it.",
    lines: [
      { key: "round", say: "Once an app is online, a check keeps coming back. Does it answer? Are its private pages locked?", screen: "Online, a check *keeps coming back*." },
      { key: "bell", say: "If something's wrong, it tells Zack. It doesn't touch the app.", caption: "If something's wrong, it tells Zach. It doesn't touch the app.", screen: "It tells Zach. *He sends a builder.*" },
    ],
  },
  {
    id: "end",
    title: "The whole shed",
    show: "First light. The camera pulls back over the whole shed: three doors, one of them still shut, the railway, and the long drawer full of dropped cards. It comes to rest on Nell's roof, where she holds a short list instead of a shoebox, and the name appears in the sky.",
    lines: [
      { key: "earn", say: "The plan is for agents to earn more trust, one step at a time.", screen: "The plan: agents *earn* more trust, step by step" },
      { key: "most", say: "An idea can stop at any door. That's the point: what's left should be worth Nell's time.", screen: "An idea can stop at any door. *That's the point.*" },
      { key: "name", say: "Auto shed. Small web apps for small businesses.", caption: "Autoshed. Small web apps for small businesses.", screen: "" },
      { key: "address", say: "Auto shed dot app.", caption: "autoshed.app", screen: "" },
    ],
  },
];

/** Seconds of quiet: before a scene's first line, between its lines, and after its last. */
export const PAUSE = {
  before: 0.25,
  between: 0.32,
  after: { nell: 0.5, shed: 0.5, scout: 0.45, critic: 0.55, door1: 0.7, test: 0.5, build: 0.55, launch: 0.45, run: 0.45, end: 2.7 },
  /** Extra seconds after one line, where the picture needs them. */
  hold: { red: 1.7 },
};

/** Every scene with its start, end and lines' times, from the length of each spoken line (seconds). */
export function timeline(lengths) {
  let at = 0;
  return SCENES.map((scene, s) => {
    const start = at;
    at += s === 0 ? 0.9 : PAUSE.before;
    const lines = scene.lines.map((line, i) => {
      if (i > 0) at += PAUSE.between;
      const from = at;
      at += lengths[s][i];
      const spoken = { ...line, caption: line.caption ?? line.say, start: from, end: at };
      at += PAUSE.hold[line.key] ?? 0;
      return spoken;
    });
    at += PAUSE.after[scene.id];
    return { ...scene, start, end: at, lines };
  });
}
