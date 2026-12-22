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
    show: "Zach holds up a card with a clock on it. The teal scout lifts the lamp off its hook, waits for the door, and walks out to the wall of notices. Its light finds Rosa's tag. It walks home with an idea sheet; the slate by the gate shows that an earlier trip found nothing.",
    lines: [
      { key: "pick", say: "Zack picks a trade, and sends out the scout. It takes the lamp.", caption: "Zach picks a trade, and sends out the scout. It takes the lamp.", screen: "Zach picks a trade. The *scout* takes the lamp." },
      { key: "read", say: "It reads forums, reviews and trade articles, and writes up the problems it finds, with links and dates.", screen: "It writes up problems *with links and dates*." },
      { key: "none", say: "Some trips, it comes home with nothing. That's fine.", screen: "Home with nothing? *That's fine.*" },
    ],
  },
  {
    id: "critic",
    title: "The critic takes the scales",
    show: "The plum critic carries the scales out to the stump. Close up, a stone goes in the pan for each question the idea can answer. The next idea is too light. Zach comes out of the shed, takes the card from the critic, and drops it in the compost himself.",
    lines: [
      { key: "fetch", say: "The critic takes the scales. It checks the sources, and weighs each idea.", screen: "The *critic* checks sources and weighs ideas." },
      { key: "ask", say: "Is the problem real? Would anyone pay? Can it be built? What could go wrong?", screen: "Real? Worth paying for? Buildable? *Risky?*" },
      { key: "drop", say: "Too light, and the critic says drop it. But it only advises. Zack decides.", caption: "Too light, and the critic says drop it. But it only advises. Zach decides.", screen: "The critic advises. *Zach decides.*" },
    ],
  },
  {
    id: "test",
    title: "The test, and the measuring stick",
    show: "Noon, and the sun is out. A builder carries a web page out of the shed and stands it on an easel. Zach fetches the measuring stick, plants it and ties a red ribbon on it: the pass mark. Only then does he post the notes, one at a time. Replies pile up beside the stick, stop short, and then reach the ribbon.",
    lines: [
      { key: "small", say: "Next comes a small test: a web page, sometimes an early version, and a short note to shops like Rosa's.", screen: "A small test: *a web page and a short note*" },
      { key: "mark", say: "The pass mark goes up first, before a single note goes out.", screen: "The *pass mark* goes up first." },
      { key: "send", say: "Zack approves the wording, and sends every note himself.", caption: "Zach approves the wording, and sends every note himself.", screen: "*Zach sends* every note himself." },
      { key: "reach", say: "If the replies fall short, he can stop there. If they reach the mark, he can say: build it.", screen: "Short? *He can stop.* Enough? *He can build.*" },
    ],
  },
  {
    id: "build",
    title: "The builders take the template",
    show: "Late afternoon. Two yellow builders carry the template crate out of the shed and set it on the workbench: sign-in, database and payments are already fitted, with payments in test mode. Five lamps hang over the bench. Four go green and the last goes red. A builder fetches the wrench, mends it, and all five go green.",
    lines: [
      { key: "template", say: "Builders start from the template on the shelf. Sign-in, a database and payments are already fitted. Agents write the rest.", screen: "Agents build *from a template*." },
      { key: "checks", say: "Every change has to pass five checks: types, style, tests, build, and a real browser clicking through the app.", screen: "Every change has to pass *five checks*." },
      { key: "red", say: "One red light, and it doesn't go in.", screen: "One red light? *It doesn't go in.*" },
    ],
  },
  {
    id: "launch",
    title: "The gate",
    show: "Dusk. The finished app waits on the bench. Zach stands at the garden gate with a hand on it, and it stays shut. Close up, Zach chalks what is true in real life on a board: no test finished, nothing launched, one app ready to try by invitation.",
    lines: [
      { key: "gate", say: "Opening it to everyone is Zack's decision too.", caption: "Opening it to everyone is Zach's decision too.", screen: "Opening to everyone: *Zach's decision*" },
      { key: "real", say: "In real life, that hasn't happened yet. No test has finished, and nothing has launched.", screen: "In real life, *nothing has launched yet*." },
      { key: "invite", say: "One real app is ready to try, by invitation only.", screen: "One real app to try, *by invitation only*" },
    ],
  },
  {
    id: "ops",
    title: "The night round",
    show: "Night, and rain again. Rosa's app stands lit in a booth on the green. The green checker takes the lantern and makes its round, then makes it again: the screen is dark. It does not touch the app. It pulls the bell rope, and the light comes on by Zach, who sends a builder. The builder takes the magnifying glass, and close up we see it find one bad line, write the fix, and turn all five lamps green. At dawn the checker comes round again and the app answers.",
    lines: [
      { key: "round", say: "Now, say Rosa's app is online. A check keeps coming round.", screen: "Once an app is online, *a check keeps coming round*." },
      { key: "four", say: "Does it answer? Are the private pages locked? Is it the newest version? Does its email key still work?", screen: "Four questions, *every round*" },
      { key: "dark", say: "One night, Rosa's app stops answering. The check doesn't touch it. It rings for Zack.", caption: "One night, Rosa's app stops answering. The check doesn't touch it. It rings for Zach.", screen: "Something's wrong? *It rings for Zach.*" },
      { key: "cause", say: "Zack sends an agent to find out why. It takes the magnifying glass.", caption: "Zach sends an agent to find out why. It takes the magnifying glass.", screen: "*Zach sends* an agent to find the cause." },
      { key: "fix", say: "One bad line, in the last change. The agent writes a fix, and the fix has to pass the same five checks.", screen: "One bad line. The fix has to *pass five checks*." },
      { key: "well", say: "Then it goes live. The check comes round again, and Rosa's app answers.", screen: "The check comes round again: *all well*." },
    ],
  },
  {
    id: "end",
    title: "Everything back on its hook",
    show: "Sunrise. The last tool goes back on its painted outline and the board is full. The front of the shed comes down, the window stays lit, and the name stands in the morning sky.",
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
  after: { shop: 1.2, shed: 0.6, scout: 0.6, critic: 1.2, test: 0.9, build: 4.2, launch: 0.6, ops: 0.9, end: 2.8 },
  /** Extra seconds after one line, where the picture needs them. */
  hold: {},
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
