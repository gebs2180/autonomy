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
    title: "Nell's slips",
    show:
      "Late afternoon in a toy town. Nell, a wooden peg figure in a sweep's hat, stands by a washing line where her jobs hang as " +
      "slips of paper. The wind takes one. A grey software box twice her height lands beside her.",
    lines: [
      {
        key: "meet",
        say: "Nell sweeps chimneys. Her jobs live on slips of paper, and slips go missing.",
        screen: "Nell's jobs live on *slips of paper*.",
      },
      {
        key: "big",
        say: "The software she's found is built for bigger firms. She needs one small tool.",
        screen: "The software she found is for *bigger firms*.",
      },
    ],
  },
  {
    id: "shed",
    title: "The shed",
    show:
      "The slip blows to a noticeboard beside a red garden shed with its name over the doors. Zach, a peg figure in an " +
      "apron, stands in the yard, and five clockwork beetles roll up beside him. The shed's doors swing open: inside, " +
      "every tool hangs on its own hook. A yellow beetle drives in, takes the hammer and drives out with it, and the " +
      "doors shut. Zach holds up a brass key; three locked doors stand around the yard.",
    lines: [
      {
        key: "look",
        say: "Small tools start here. This is Auto shed.",
        caption: "Small tools start here. This is Autoshed.",
        screen: "This is *Autoshed*.",
      },
      {
        key: "who",
        say: "It's one developer, Zack, in Columbus, Ohio, with software agents to help.",
        caption: "It's one developer, Zach, in Columbus, Ohio, with software agents to help.",
        screen: "One developer, *Zach*, and software agents",
      },
      {
        key: "shelf",
        say: "For every job, an agent goes into the shed, and comes out with the tool it needs.",
        screen: "In for a job, out with *the right tool*",
      },
      {
        key: "key",
        say: "But three doors stay locked, and only Zack has the key.",
        caption: "But three doors stay locked, and only Zach has the key.",
        screen: "Three locked doors. *One key.*",
      },
    ],
  },
  {
    id: "scout",
    title: "The scout",
    show:
      "Zach picks a trade sign: chimney sweeps. The hand of a clock marked Scout comes round to its mark, and the scout, a teal " +
      "beetle, sets off by itself. It goes into the shed and comes out with a magnifying glass. It rolls along the " +
      "noticeboard, stops at three notices that say the same thing, and a slip for each, with its link and date, goes onto " +
      "Nell's idea card.",
    lines: [
      {
        key: "pick",
        say: "Zack picks the trades. The scout goes looking by itself, on a schedule.",
        caption: "Zach picks the trades. The scout goes looking by itself, on a schedule.",
        screen: "Zach picks the trades. The *scout* runs on a schedule.",
      },
      {
        key: "read",
        say: "It fetches the magnifying glass, and reads what that trade says in forums and reviews.",
        screen: "The scout reads *forums and reviews*.",
      },
      {
        key: "found",
        say: "When a problem keeps coming up, it writes it down, with links and dates.",
        screen: "Problems, *with links and dates*",
      },
    ],
  },
  {
    id: "critic",
    title: "The critic",
    show:
      "The critic, a plum beetle with round glasses, comes out of the shed with a measuring stick marked with four questions. " +
      "It measures two idea cards. One stops at the first mark and drops into a crate. Nell's passes all four. Zach puts his " +
      "hand on Nell's card, walks to the first door and turns his key in it.",
    lines: [
      {
        key: "doubt",
        say: "The critic fetches the measuring stick. Is the problem real? Would anyone pay? Can we build it? What could go wrong?",
        screen: "Real? Worth paying for? Buildable? *Risky?*",
      },
      { key: "drop", say: "If the evidence is thin, it says drop it.", screen: "Thin evidence? It says *drop it*." },
      {
        key: "choose",
        say: "But the critic only advises. Zack decides what gets tested, and opens the first door.",
        caption: "But the critic only advises. Zach decides what gets tested, and opens the first door.",
        screen: "The critic advises. *Zach decides.*",
      },
    ],
  },
  {
    id: "test",
    title: "The test",
    show:
      "Behind the first door: a web page on an easel, a bench with a pile of notes, a street of small shops, and a post for " +
      "counting replies. Zach sets the pass mark on the post, then stamps one card that says who gets a note, how many go and what " +
      "they say. From there a blue beetle sends the notes, and each flies to a shop. A few replies come back and stack up, " +
      "short of the mark.",
    lines: [
      {
        key: "small",
        say: "The test is small: a web page, and a short note to businesses like hers.",
        screen: "The test: *a page* and *short notes*",
      },
      {
        key: "mark",
        say: "Zack sets the pass mark before any note goes out.",
        caption: "Zach sets the pass mark before any note goes out.",
        screen: "Zach sets the *pass mark* first.",
      },
      {
        key: "send",
        say: "He approves who gets one, how many, and what they say. Agents send them, inside those limits.",
        screen: "Zach sets the limits. *Agents send the notes.*",
      },
      {
        key: "stop",
        say: "Too few replies, and it can stop right here.",
        screen: "Too few replies? It can *stop here*.",
      },
    ],
  },
  {
    id: "build",
    title: "The build",
    show:
      "More replies land and the stack passes the mark. Zach's key opens the second door. The yellow beetle fetches the template " +
      "from the shed, a page with sign-in, database and payments built in, and sets it on a cart. Two beetles add the " +
      "rest. The cart rolls through five arches; the third turns red, it backs out, a beetle hammers the loose panel straight, " +
      "and it goes through all five.",
    lines: [
      {
        key: "yes",
        say: "Enough replies? If Zack says build, that's the second door.",
        caption: "Enough replies? If Zach says build, that's the second door.",
        screen: "Second door: *Zach says build*",
      },
      {
        key: "code",
        say: "An agent fetches a template, with sign-in, a database and payments built in. Agents write the rest.",
        screen: "Agents write the code, *from a template*.",
      },
      {
        key: "checks",
        say: "Every change goes through five checks. One red light, and it goes back.",
        screen: "Five checks. *One red light, and it goes back.*",
      },
    ],
  },
  {
    id: "launch",
    title: "The third door",
    show:
      "The app has come through all five arches, and a sign on it turns to LIVE. It waits at the third and biggest door. Zach " +
      "turns his key in it, the door opens, and the app rolls out to the street, where Nell uses it.",
    lines: [
      {
        key: "live",
        say: "All five green, and the agents put it live.",
        screen: "Five green lights: *agents put it live*.",
      },
      {
        key: "open",
        say: "The third door opens it to everyone. That takes Zack's key.",
        caption: "The third door opens it to everyone. That takes Zach's key.",
        screen: "Open to everyone? *Zach's key.*",
      },
    ],
  },
  {
    id: "ops",
    title: "Looking after it",
    show:
      "Morning in the street. A green clockwork inspector comes round and four lamps on a board turn green. Another day the first " +
      "lamp turns red, and a string of lights carries the news along the fence to a bell by the shed. The yellow beetle looks up " +
      "and sets off with nobody asking. It fetches the lantern from the shed and shines it on the app: a slip with no date " +
      "sticks up out of it. It goes back for the wrench, the mended part rides through the same five arches, and it is fitted. " +
      "The inspector comes round again: four green lamps.",
    lines: [
      {
        key: "round",
        say: "Then a check keeps coming round. Does it answer? Are private pages locked? Is it the newest version? Does email work?",
        screen: "A check *keeps coming round*.",
      },
      {
        key: "wrong",
        say: "One day, the app doesn't answer. An agent picks it up. Nobody has to ask.",
        screen: "No answer. *An agent picks it up.*",
      },
      {
        key: "sent",
        say: "It fetches the lantern from the shed, and looks for the cause.",
        screen: "It fetches the *lantern* to find the cause.",
      },
      { key: "cause", say: "Here: a job with no date has jammed the list.", screen: "The cause: *a job with no date*" },
      {
        key: "fix",
        say: "Back for the wrench. The agent opens its own fix, and that takes the same five checks.",
        screen: "*It opens its own fix.* Same five checks.",
      },
      { key: "well", say: "They pass, the fix goes live, and the next check is all green.", screen: "Next check: *all green*" },
    ],
  },
  {
    id: "hand",
    title: "What Zach gets",
    show:
      "Evening, at the bench in the yard. The yellow beetle hands Zach a short report. Then letters from people who use the app: " +
      "the beetle answers one, and the next, which asks for a refund, it passes to Zach.",
    lines: [
      {
        key: "report",
        say: "Zack gets a short report.",
        caption: "Zach gets a short report.",
        screen: "Zach gets *a short report*.",
      },
      {
        key: "mail",
        say: "The agent answers support mail too. But anything about money, accounts or the law, it hands to Zack.",
        caption: "The agent answers support mail too. But anything about money, accounts or the law, it hands to Zach.",
        screen: "The agent answers mail. *Money and legal go to Zach.*",
      },
    ],
  },
  {
    id: "end",
    title: "The shed at dusk",
    show:
      "Dusk. The beetles take the tools back in through the shed's doors, and the doors shut behind them. Zach holds up the key. " +
      "The camera pulls back over the yard, and the name and address appear.",
    lines: [
      {
        key: "most",
        say: "Agents fetch, build and fix. One person holds the key.",
        screen: "Agents build and fix. *One person holds the key.*",
      },
      {
        key: "name",
        say: "Auto shed. Small web apps for small businesses.",
        caption: "Autoshed. Small web apps for small businesses.",
        screen: "",
      },
      { key: "address", say: "Auto shed dot app.", caption: "autoshed.app", screen: "" },
    ],
  },
];

/** Silence, in seconds: before a scene's first line, between lines, and after its last line. */
export const PAUSE = {
  before: 0.25,
  between: 0.35,
  after: { nell: 0.6, shed: 0.6, scout: 0.6, critic: 1.6, test: 0.7, build: 2.6, launch: 2.0, ops: 0.9, hand: 1.0, end: 2.9 },
  /** Extra seconds after one line, where the picture needs them. */
  hold: { big: 0.6, shelf: 0.9, sent: 0.8, fix: 0.6 },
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
