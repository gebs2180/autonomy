/**
 * The film, line by line: what the voice says, what stands in the strip of earth under the picture, and what the
 * picture does. The length, the captions, script.md and every cue in film.mjs are worked out from this file and the
 * spoken lines.
 *
 * `say` is spelled for the voice, `caption` for the reader when the two differ, `screen` is the text in the picture
 * (*stars* mark the words set in the accent colour).
 */
export const SCENES = [
  {
    id: "shop",
    title: "Rosa's clock shop",
    show: "A wet morning in town. Rosa mends clocks behind a counter while the phone keeps ringing. Every clock wears a paper tag. She opens her shop door on a crate of software for big shops: it is taller than the door. The wind takes one tag out of her hand and carries it down the lane.",
    lines: [
      { key: "meet", say: "This is Rosa. She mends clocks.", screen: "Rosa mends *clocks*." },
      { key: "ready", say: "All day, the phone asks one thing: is mine ready yet? The answer's on a paper tag, somewhere.", screen: "All day the phone asks: *is mine ready yet?*" },
      { key: "big", say: "The software she's found is made, and priced, for bigger shops.", screen: "The software she found is for *bigger shops*." },
    ],
  },
  {
    id: "shed",
    title: "The shed",
    show: "The camera follows the tag past a wall of notices, where it catches, and on through a gate to a wooden shed with one lit window. The front of the shed lifts like an awning. Inside are Zach, his helpers, and a board of tools, each hanging on its own painted outline.",
    lines: [
      { key: "look", say: "Auto shed looks for small problems like that, and tests whether a small web app would help.", caption: "Autoshed looks for small problems like that, and tests whether a small web app would help.", screen: "*Autoshed* looks for small problems like Rosa's." },
      { key: "who", say: "It's one developer, Zack, in Columbus, Ohio, with software agents to help.", caption: "It's one developer, Zach, in Columbus, Ohio, with software agents to help.", screen: "One developer, *Zach*, and his software agents" },
      { key: "tools", say: "The shed is where the tools live. Every job starts with somebody coming in to fetch the right one.", screen: "Every job starts with *a tool from the shed*." },
    ],
  },
  {
    id: "scout",
    title: "The scout takes the lamp",
    show: "Zach holds up a card with a clock on it: that is the trade. A little clock on the shed's shelf rings by itself, and the teal scout lifts the lamp off its hook, waits for the door, and walks out to the wall of notices. Its light finds Rosa's tag. It walks home with an idea sheet; the slate by the gate shows that an earlier trip found nothing.",
    lines: [
      { key: "pick", say: "Zack picks the trades. Then the scout goes out on a schedule, unasked, and takes the lamp.", caption: "Zach picks the trades. Then the scout goes out on a schedule, unasked, and takes the lamp.", screen: "The *scout* goes out *on a schedule*." },
      { key: "read", say: "It reads forums, reviews and trade articles, and writes up the problems it finds, with links and dates.", screen: "It writes up problems *with links and dates*." },
      { key: "none", say: "Some trips, it comes home with nothing. That's fine.", screen: "Some trips find nothing. *That's fine.*" },
    ],
  },
  {
    id: "critic",
    title: "The critic takes the scales",
    show: "The plum critic carries the scales out to the stump. Close up, a stone goes in the pan for each question the idea can answer. The next idea is too light. Zach comes out of the shed, takes the card from the critic, and drops it in the compost himself.",
    lines: [
      { key: "fetch", say: "The critic takes the scales. It checks the sources, and weighs each idea.", screen: "The *critic* checks sources and weighs ideas." },
      { key: "ask", say: "Is the problem real? Would anyone pay? Can it be built? What could go wrong?", screen: "Real? Worth paying for? Buildable? *Safe?*" },
      { key: "drop", say: "Too light, and the critic says drop it. But it only advises. Zack decides.", caption: "Too light, and the critic says drop it. But it only advises. Zach decides.", screen: "The critic advises. *Zach decides.*" },
    ],
  },
  {
    id: "test",
    title: "The test, and the measuring stick",
    show: "Noon, and the sun is out. A builder carries a web page out of the shed and stands it on an easel. Zach fetches the measuring stick, plants it and ties a red ribbon on it: the pass mark. Close up, he writes the limits for this test on a sheet of paper. An agent posts the notes, one at a time, with the limits hanging beside it. Replies pile up beside the stick, stop short, and then reach the ribbon.",
    lines: [
      { key: "small", say: "Next comes a small test: a web page, sometimes an early version, and a short note to shops like Rosa's.", screen: "A small test: *a web page and a short note*" },
      { key: "mark", say: "The pass mark goes up first, before a single note goes out.", screen: "The *pass mark* goes up first." },
      { key: "send", say: "Zack sets the limits: who, how many, and what the notes say. Inside them, an agent sends.", caption: "Zach sets the limits: who, how many, and what the notes say. Inside them, an agent sends.", screen: "*Zach sets the limits.* An agent sends." },
      { key: "reach", say: "If the replies fall short, he can stop there. If they reach the mark, he can say: build it.", screen: "Short? *He can stop.* Enough? *He can build.*" },
    ],
  },
  {
    id: "build",
    title: "The builders take the template",
    show: "Late afternoon. Two yellow builders carry the template crate out of the shed and set it on the workbench: sign-in, database and payments are already fitted, with payments in test mode. Five lamps hang over the bench. Four go green and the last goes red. A builder fetches the wrench and mends it, all five go green, and the builders put the app live behind the shut gate.",
    lines: [
      { key: "template", say: "Builders start from the template on the shelf. Sign-in, a database and payments are already fitted. Agents write the rest.", screen: "Agents build *from a template*." },
      { key: "checks", say: "Every change has to pass five checks: types, style, tests, build, and a real browser clicking through the app.", screen: "Every change has to pass *five checks*." },
      { key: "red", say: "One red light, and it doesn't go in. All five green, and the agents put it live.", screen: "Red? *It doesn't go in.* Five green? *It goes live.*" },
    ],
  },
  {
    id: "launch",
    title: "The gate",
    show: "Dusk. The app is on, but the garden gate is shut. Zach walks up to it and pushes it open himself. Close up, he chalks what stays with him on a board: money, accounts, anything legal.",
    lines: [
      { key: "gate", say: "But the gate stays shut until Zack opens it to everyone.", caption: "But the gate stays shut until Zach opens it to everyone.", screen: "Live, but shut *until Zach opens it*." },
      { key: "his", say: "Money, accounts and anything legal stay his, too.", screen: "Money, accounts, legal: *Zach's too*" },
    ],
  },
  {
    id: "ops",
    title: "The night round",
    show: "Night, and rain again. Rosa's app stands lit in a booth on the green. The green checker takes the lantern and makes its round, then makes it again: the screen is dark. It pulls the bell rope. Zach's chair is empty; an ops agent in navy comes in by itself, takes the magnifying glass off its hook, finds one bad line in the last change, writes its own fix, and all five lamps turn green. The checker comes round again and the app answers. In the morning the ops agent hands Zach a short report, and then a letter about a refund, which is his to answer.",
    lines: [
      { key: "round", say: "Once it's open, a check keeps coming round.", screen: "Once it's open, *a check keeps coming round*." },
      { key: "four", say: "Does it answer? Are the private pages locked?", screen: "The same questions, *every round*" },
      { key: "dark", say: "One night, Rosa's app stops answering. An ops agent picks it up, unasked.", screen: "Something's wrong? *An ops agent picks it up.*" },
      { key: "cause", say: "It takes the magnifying glass from the shed, and finds one bad line in the last change.", screen: "It fetches a tool, and *finds the cause*." },
      { key: "fix", say: "It opens its own fix. The fix has to pass the same five checks, and then it goes live.", screen: "It opens *its own fix*. Same *five checks*." },
      { key: "well", say: "The check comes round again: all well. Zack gets a short report.", caption: "The check comes round again: all well. Zach gets a short report.", screen: "All well. *Zach gets a short report.*" },
      { key: "hand", say: "And when somebody writes in about a refund, the agent hands that to Zack.", caption: "And when somebody writes in about a refund, the agent hands that to Zach.", screen: "Refunds, or anything legal? *That goes to Zach.*" },
    ],
  },
  {
    id: "end",
    title: "Everything back on its hook",
    show: "Sunrise. The stick, the wrench and the lantern go back on their painted outlines and the board is full. The front of the shed comes down, the window stays lit, and the name stands in the morning sky.",
    lines: [
      { key: "home", say: "And every tool goes back on its hook, ready for the next small problem.", screen: "Ready for *the next small problem*" },
      { key: "name", say: "Auto shed. Small web apps for small businesses.", caption: "Autoshed. Small web apps for small businesses.", screen: "" },
      { key: "address", say: "Auto shed dot app.", caption: "autoshed.app", screen: "" },
    ],
  },
];

/** Seconds of quiet: before a scene's first line, between its lines, and after its last. */
const PAUSE = {
  before: 0.3,
  between: 0.35,
  after: { shop: 1.2, shed: 0.6, scout: 0.6, critic: 1.2, test: 0.9, build: 1.2, launch: 0.6, ops: 0.9, end: 2.8 },
  /** Extra seconds after one line, where the picture needs them. */
  hold: { round: 1.2, four: 0.5, send: 0.6, fix: 0.3, gate: 0.6 },
};

/** Every scene with its start, end and lines' times, from the length of each spoken line (seconds). */
export function timeline(lengths) {
  let at = 0;
  return SCENES.map((scene, s) => {
    const start = at;
    at += s === 0 ? 1.2 : PAUSE.before;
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
