/**
 * The film, line by line: what the voice says, what stands on screen, and what the picture does. Everything else
 * (the length, the captions, script.md, when things move) is worked out from this file and the spoken lines.
 *
 * `say` is spelled for the voice, `caption` for the reader when the two differ, and `screen` is every word that stands
 * in the picture while the line is spoken, for script.md. The scenes in stage/ set that type themselves.
 */
export const ADDRESS = "autoshed.app";

export const SCENES = [
  {
    id: "ruth",
    title: "Ruth's tags",
    show: "A marigold wall and a clothes rail. Coats hang on it, each with a paper tag. Ruth, silver bun and tape measure, hangs up one more. A tag comes loose and drops to the floor, and the coat above it goes blank. The camera follows the tag down.",
    lines: [
      { key: "meet", say: "This is Ruth. She alters clothes.", screen: "Ruth alters clothes." },
      { key: "tags", say: "Every job hangs on a paper tag: whose it is, and when it's due.", screen: "Every job hangs on a paper tag." },
      { key: "lost", say: "So when a tag falls off, nobody knows whose coat that is.", screen: "Whose coat is this?" },
    ],
  },
  {
    id: "shed",
    title: "The tag becomes the shed",
    show: "The fallen tag stands up and grows: its point is a gable, its hole a round window, its lines the planks of two doors. It is the shed. The doors slide open and Zach and the agents walk out. Inside, every tool hangs in its own painted outline. Zach holds the one tool that isn't kept there, a hole punch, and a tag with three rings to punch.",
    lines: [
      { key: "look", say: "Auto shed looks for problems like hers, and tests whether a small web app would help.", caption: "Autoshed looks for problems like hers, and tests whether a small web app would help.", screen: "Could a small web app help?" },
      { key: "who", say: "It's one developer, Zack, in Columbus, Ohio, with a crew of software agents.", caption: "It's one developer, Zach, in Columbus, Ohio, with a crew of software agents.", screen: "One developer, Zach. A crew of agents. Columbus, Ohio." },
      { key: "tools", say: "The shed is where the tools are kept. Agents go in, and come out with what the job needs.", screen: "The tools live in the shed." },
      { key: "punch", say: "One tool stays with Zack: the punch. Three big decisions, three holes.", caption: "One tool stays with Zach: the punch. Three big decisions, three holes.", screen: "Only Zach has the punch. Test, Build, Open." },
    ],
  },
  {
    id: "scout",
    title: "The scout and the lens",
    show: "The round window is a clock. It strikes, the doors open, and the scout, a mint ball on long legs, runs in for the magnifying glass. The lens grows until it is the whole picture: a cobalt world of giant pages. The scout runs along them, and the lens lifts out three complaints, each with a link and a date.",
    lines: [
      { key: "trade", say: "Zack picks which trades to look at. Then, on a schedule, the scout fetches a lens.", caption: "Zach picks which trades to look at. Then, on a schedule, the scout fetches a lens.", screen: "Zach picks the trades. The scout goes on a schedule." },
      { key: "read", say: "It reads forums, reviews and trade articles, and brings back problems, with links and dates.", screen: "Problems, with links and dates." },
    ],
  },
  {
    id: "critic",
    title: "The critic and the scales",
    show: "The critic, a tall ink slab in round glasses, walks slowly out of the shed with the scales. Three finds with links land on the pan and the needle swings up. A hunch with no links goes on, the needle hardly moves, and the critic flicks it off.",
    lines: [
      { key: "weigh", say: "The critic fetches the scales. It spot-checks the sources, and scores each idea.", screen: "The critic scores each idea." },
      { key: "thin", say: "Thin evidence? It says drop it. But it only advises.", screen: "Thin evidence? Drop it. It only advises." },
    ],
  },
  {
    id: "hole1",
    title: "The first hole",
    show: "The tag fills the picture. Zach's hand brings in the punch, it bites, and the first ring, TEST, is a hole. The dot it cut out falls towards us and becomes the next scene.",
    lines: [
      { key: "test", say: "Zack decides what gets tested.", caption: "Zach decides what gets tested.", screen: "Zach decides." },
    ],
  },
  {
    id: "test",
    title: "The small test",
    show: "A street of small shops. A page and a note go up beside it. Zach fetches the marking pole from the shed and sets its flag: the pass mark. A white line marks off which shops, a table holds how many notes, and a tick goes on what the note says: the limits. Agents carry the notes to the shops inside the line. Replies stack up on two carts beside the pole. One stack stays short, and it is wheeled away. The other passes the flag.",
    lines: [
      { key: "small", say: "A test is small: a web page, and a short note to shops like Ruth's.", screen: "A page. A short note." },
      { key: "mark", say: "Before any note goes, Zack sets the pass mark, and the limits: who, how many, and what it says.", caption: "Before any note goes, Zach sets the pass mark, and the limits: who, how many, and what it says.", screen: "Zach sets the pass mark. Zach sets the limits: who, how many, what it says." },
      { key: "send", say: "Inside those limits, agents send the notes.", screen: "Agents send the notes." },
      { key: "stop", say: "Too few replies? It can stop right there.", screen: "Pass mark. Replies. Too few? It can stop. Enough?" },
    ],
  },
  {
    id: "build",
    title: "The second hole and the build",
    show: "The punch bites again: BUILD. Two builders in hard hats carry the template crate out of the shed. It opens into an app with three parts fitted. The change rolls under five lamps. One goes red and the gate stays shut. A builder straightens the part, all five go green, the gate lifts and the app lights up.",
    lines: [
      { key: "yes", say: "Enough? Then Zack can say build.", caption: "Enough? Then Zach can say build.", screen: "Zach says build." },
      { key: "code", say: "Agents fetch the template, with sign-in, a database and payments built in, and write the rest.", screen: "Agents build from a template. Sign-in, Database, Payments." },
      { key: "checks", say: "Every change faces five checks: types, style, tests, build, and a real browser.", screen: "Five checks, every change. Types, Style, Tests, Build, Browser." },
      { key: "live", say: "If one fails, it doesn't go in. When all five pass, agents put it live.", screen: "One red? It stays out. All green? It goes live." },
      { key: "back", say: "And if a release goes bad, it rolls itself back.", screen: "Gone bad? It rolls back. v1 is back." },
    ],
  },
  {
    id: "open",
    title: "The third hole",
    show: "The third ring, OPEN. The punch bites, the shutter in front of Ruth's app rolls up, and Ruth throws up her arms. The dot from the third hole rises and becomes the moon.",
    lines: [
      { key: "third", say: "Opening it to everyone is the third hole, and Zack's again.", caption: "Opening it to everyone is the third hole, and Zach's again.", screen: "Zach opens it. Open to everyone." },
    ],
  },
  {
    id: "ops",
    title: "The night round",
    show: "Night, the shed on one side, Ruth's app on the other. The checker walks round with a lantern: it answers, it's locked. Later the app goes dark and the lantern turns red. The shed's window lights up. The ops agent fetches the wrench and a spare part, opens the panel, finds one empty slot and makes the fix. The fix passes under the five lamps, goes in, and the app lights up. The checker comes round again: all well. A short report goes to Zach. Letters arrive; the agent answers them, and takes the one about money to Zach.",
    lines: [
      { key: "round", say: "Then someone has to look after it. A check comes round: does it answer? Are the private pages locked?", screen: "A check comes round. It answers. Private pages: locked." },
      { key: "down", say: "One night, Ruth's app doesn't answer.", screen: "No answer." },
      { key: "fetch", say: "Nobody has to ask. The ops agent goes to the shed for its tools.", screen: "Nobody has to ask." },
      { key: "cause", say: "It finds the cause, one missing setting, and opens its own fix.", screen: "It finds the cause. One setting missing. It opens its own fix." },
      { key: "pass", say: "The fix faces the same five checks, and goes live.", screen: "Same five checks. Then live." },
      { key: "well", say: "The check comes round again. All well. Zack gets a short report.", caption: "The check comes round again. All well. Zach gets a short report.", screen: "All well. Zach gets a report." },
      { key: "mail", say: "The agent answers support mail, too. But a letter about money goes to Zack.", caption: "The agent answers support mail, too. But a letter about money goes to Zach.", screen: "Support mail? Answered. Money? Ask Zach." },
    ],
  },
  {
    id: "end",
    title: "Everything back in its place",
    show: "First light. The agents walk back in and every tool goes back to its outline. Zach stands out front with the tag, all three holes punched. The doors close. The shed flattens into a tag again and ties itself to the coat that lost one, and the name stands beside it.",
    lines: [
      { key: "most", say: "Agents do the work. Zack makes the big decisions.", caption: "Agents do the work. Zach makes the big decisions.", screen: "Agents do the work. Zach decides." },
      { key: "name", say: "Auto shed. Small web apps, for small businesses.", caption: "Autoshed. Small web apps for small businesses.", screen: "Autoshed. Small web apps for small businesses." },
      { key: "address", say: "Auto shed dot app.", caption: "autoshed.app", screen: "autoshed.app" },
    ],
  },
];

/** Seconds of quiet: before a scene's first line, between its lines, and after its last. */
export const PAUSE = {
  first: 0.9,
  before: 0.3,
  between: 0.4,
  after: { ruth: 0.5, shed: 0.4, scout: 0.4, critic: 0.5, hole1: 0.6, test: 0.5, build: 0.6, open: 0.8, ops: 0.6, end: 2.8 },
  /** Extra seconds after one line, where the picture needs them. */
  hold: { weigh: 0.6, look: 0.3, who: 1.2, tools: 0.3, trade: 1.2, read: 0.3, yes: 1, code: 0.6, live: 1.4, back: 0.4, round: 0.8, fetch: 1.2, cause: 0.8, pass: 0.5, well: 0.5 },
};

/** Every scene with its start, end and lines' times, from the length of each spoken line (seconds). */
export function timeline(lengths) {
  let at = 0;
  return SCENES.map((scene, s) => {
    const start = at;
    at += s === 0 ? PAUSE.first : PAUSE.before;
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
