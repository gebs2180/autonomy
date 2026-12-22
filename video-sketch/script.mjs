/**
 * The film, line by line: what the voice says, what is lettered on the paper, and what the drawing does. Everything
 * else (the length, the captions, script.md, when things move) is worked out from this file and the spoken lines.
 *
 * `say` is spelled for the voice, `caption` for the reader when the two differ, `screen` is the lettering in the
 * picture. *Stars* mark words lettered in red, which is kept for what only Zach does.
 */
export const ADDRESS = "autoshed.app";

export const SCENES = [
  {
    id: "rosa",
    title: "Rosa's paper tags",
    show: "A blank sketchbook page. Ink lines draw a shoe mender's shop front, then Rosa at the counter with a shelf of tagged shoes. A tag falls off. A software machine far too big for the street is sketched beside the shop, towers over it, and is rubbed out again.",
    lines: [
      { key: "meet", say: "This is Rosa, and she mends shoes.", screen: "Rosa mends shoes." },
      { key: "tags", say: "Whose pair is this, and when is it due back? It's all on paper tags, and tags fall off.", screen: "Whose are these? Due when? It's on paper tags." },
      { key: "big", say: "The software she's found is made, and priced, for much bigger shops.", screen: "The software she found is for much bigger shops." },
    ],
  },
  {
    id: "shed",
    title: "The shed",
    show: "The camera travels along the ground line, which draws itself, to a wooden shed. Its sign is lettered: Autoshed. The front boards are rubbed out like pencil, and the inside is there: tools on hooks, shelves of parts, a bench, Zach in a red hat with a pot of red paint. Two agents come in through the doors. One takes the hammer, the other the box of parts, and they go out to work with them. Zach dips the brush in the pot of red.",
    lines: [
      { key: "look", say: "This shed is for problems like hers. Auto shed finds them, and tests whether a small web app would help.", caption: "This shed is for problems like hers. Autoshed finds them, and tests whether a small web app would help.", screen: "Autoshed finds small problems like hers, and tests small web apps." },
      { key: "who", say: "It belongs to one developer, Zack, in Columbus, Ohio, and he has software agents to help.", caption: "It belongs to one developer, Zach, in Columbus, Ohio, and he has software agents to help.", screen: "One developer, *Zach*, and his software agents" },
      { key: "tools", say: "The tools and parts are kept inside. Agents come in, fetch what the job needs, and do a lot of the work.", screen: "Agents come in and fetch what the job needs." },
      { key: "red", say: "But the big decisions are made in red, and only Zack has the paint.", caption: "But the big decisions are made in red, and only Zach has the paint.", screen: "Big decisions are made in *red*. Only *Zach* has the paint." },
    ],
  },
  {
    id: "scout",
    title: "The scout takes the spyglass",
    show: "Zach dabs red on a job slip and the scout sets off: into the shed, spyglass off its hook, out of the door again and in among trees whose leaves are pages. It reads, and comes back with a few of them.",
    lines: [
      { key: "pick", say: "First, Zack picks a trade, and starts the scout.", caption: "First, Zach picks a trade, and starts the scout.", screen: "*Zach* picks a trade and starts the scout." },
      { key: "read", say: "It takes the spyglass, and goes reading: forums, reviews, trade articles.", screen: "The scout reads forums, reviews and trade articles." },
      { key: "bring", say: "It brings back problems, with links and dates. If there's nothing good, it brings back nothing, and that's fine.", screen: "It brings back problems, with links and dates." },
    ],
  },
  {
    id: "critic",
    title: "The critic takes the scales",
    show: "The critic, an agent in round glasses, fetches the scales from the shed and weighs the scout's pages at a table outside. One sheet is too light: the pan flies up and it goes in the box marked dropped. The other holds.",
    lines: [
      { key: "ask", say: "The critic takes the scales. Is the problem real? Would anyone pay? Can it be built? What could go wrong?", screen: "Real? Would anyone pay? Buildable? Risky?" },
      { key: "advise", say: "When the evidence is thin, it says drop it. But it only advises.", screen: "The critic only advises." },
    ],
  },
  {
    id: "decide",
    title: "Zach decides",
    show: "The page is on Zach's bench. The brush goes into the pot and paints a red tick on it.",
    lines: [{ key: "choose", say: "Zack decides what gets tested.", caption: "Zach decides what gets tested.", screen: "*Zach decides* what gets tested." }],
  },
  {
    id: "test",
    title: "A small test",
    show: "An agent carries a page on an easel out of the other door of the shed. Zach paints a red line on an empty jar, the pass mark, before any note goes out. Then he seals each note in red and sends it. Replies drop into the jar, up towards the line.",
    lines: [
      { key: "small", say: "A test is small: a web page, sometimes an early version, and a short note to shops like Rosa's.", screen: "A small test: a web page and a short note" },
      { key: "mark", say: "The pass mark goes on first, before any note goes out.", screen: "The *pass mark* goes on first." },
      { key: "send", say: "Zack approves the wording, and sends every note himself.", caption: "Zach approves the wording, and sends every note himself.", screen: "*Zach* approves the wording and sends every note." },
      { key: "stop", say: "If too few say yes, he can drop the idea right there.", screen: "Too few say yes? *He can drop it.*" },
    ],
  },
  {
    id: "build",
    title: "Built from the shed's parts",
    show: "Agents go back into the shed and come out carrying a plain kiosk, the template, with a lock, a drawer and a till already on it. They pin the rest on. On its cart it rolls through five arches. At the fifth the bar stays down: it is mended, and goes through.",
    lines: [
      { key: "go", say: "If he says build, the agents go back to the shed for the template.", screen: "If *he says build*: back to the shed for the template" },
      { key: "parts", say: "Sign-in, payments and a database are already fitted. Agents write the rest.", screen: "Sign-in, payments, database: already fitted" },
      { key: "checks", say: "Every change goes through five checks: types, style, tests, build, and a real browser clicking through it.", screen: "Every change goes through five checks." },
      { key: "fail", say: "If one fails, it doesn't go in.", screen: "If one fails, it doesn't go in." },
    ],
  },
  {
    id: "launch",
    title: "The last gate",
    show: "A closed gate across the lane, with Zach beside it and the pot of red. The app waits. A note in the margin says what has happened in real life so far.",
    lines: [
      { key: "gate", say: "Opening an app to everyone is Zack's decision too.", caption: "Opening an app to everyone is Zach's decision too.", screen: "Opening to everyone: *Zach's decision*" },
      { key: "honest", say: "In real life, that hasn't happened yet. No test has finished, and nothing has launched. One app is ready to try, by invitation only.", screen: "In real life, December 2026: no test finished, nothing launched, one app to try by invitation" },
    ],
  },
  {
    id: "ops",
    title: "Looking after it",
    show: "In the story, Zach paints the gate open and the app stands next to Rosa's shop with its light on. A small tin watchdog trots round it and looks at four things. Another round: the light is out. The dog touches nothing. It runs to Zach and barks. Zach dabs a job slip red; the fixer fetches the lantern from the shed, finds a tag with no date, and carries the fix through the same five arches. The light comes on, and the dog comes round and finds it well.",
    lines: [
      { key: "open", say: "Say he opens hers. Now it needs looking after.", screen: "*Say he opens* Rosa's. Now it needs looking after." },
      { key: "round", say: "The watchdog is a scheduled check. Does it answer? Are private pages still locked? Is the newest code live? Is the email key still good?", screen: "Answers? Locked? Newest code? Email key?" },
      { key: "down", say: "One day, it doesn't answer.", screen: "One day, it doesn't answer." },
      { key: "tell", say: "The check only looks. It changes nothing. It goes and tells Zack.", caption: "The check only looks. It changes nothing. It goes and tells Zach.", screen: "The check only looks. It tells Zach." },
      { key: "cause", say: "Zack sends an agent to find the cause. It takes the lantern, and there it is: a tag with no date.", caption: "Zach sends an agent to find the cause. It takes the lantern, and there it is: a tag with no date.", screen: "*Zach sends* an agent. The cause: a tag with no date." },
      { key: "fix", say: "It writes a fix, and the fix goes through the same five checks.", screen: "The fix goes through the same five checks." },
      { key: "well", say: "The fix goes live. The check comes round again, and this time, the app answers.", screen: "Next time round, it answers." },
    ],
  },
  {
    id: "end",
    title: "The whole drawing",
    show: "The camera pulls back until the whole drawing is one page of a sketchbook: the trees, the shed, the arches, the gate, Rosa's street. The name is lettered across the sky.",
    lines: [
      { key: "worth", say: "An idea can stop at any step. What's left should be worth Rosa's time.", screen: "" },
      { key: "name", say: "Auto shed. Small web apps for small businesses.", caption: "Autoshed. Small web apps for small businesses.", screen: "Autoshed. Small web apps for small businesses." },
      { key: "address", say: "Auto shed dot app.", caption: "autoshed.app", screen: ADDRESS },
    ],
  },
];

/** Silences, in seconds: before a scene's first line, between its lines, and after its last. */
export const PAUSE = {
  before: 0.25,
  between: 0.32,
  after: { rosa: 0.5, shed: 0.4, scout: 0.4, critic: 0.4, decide: 0.6, test: 0.4, build: 0.5, launch: 0.4, ops: 0.6, end: 3 },
  /** Extra seconds after one line, where the picture needs them. */
  hold: { cause: 0.9 },
};

/** Every scene with its start, end and lines' times, from the length of each spoken line (seconds). */
export function timeline(lengths) {
  let at = 0;
  return SCENES.map((scene, s) => {
    const start = at;
    at += s === 0 ? 1.6 : PAUSE.before;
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
