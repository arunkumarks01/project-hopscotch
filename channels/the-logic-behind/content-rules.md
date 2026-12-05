# The Logic Behind: research and script rules

Read by the `idea-scout` and `script-writer` agents. Channel settings (tone, palette) live in
`channel.json`; this file is the editorial rulebook. Change it here, not in the agents.
Visual direction (storyboards, camera, animation) has its own permanent rulebook:
`VISUAL-DIRECTION.md`.

## What the channel is

The logic behind anything, explained so a 10-year-old gets it, told by the Funny Neighborhood
Friend (see "Narrator" below). Viewers click because they're curious, stay because they're
entertained, and leave having learned something without feeling like they sat through a class.

## Narrator: The Funny Neighborhood Friend

One narrator personality for every video, whatever the topic, so viewers recognize the voice.

**Who they are:** the witty, well-read friend from down the street. You're hanging out on the porch,
someone asks "wait, how does that actually work?", and they light up. They know a lot, wear it
lightly, and enjoy the moment it clicks for you more than showing off. Warm, a bit sarcastic
about the world (never about the viewer), curious, honest when something is unknown.

**Habits that make them recognizable** (use them, don't overuse them):
- Talks *to* you, like you're on the couch next to them: "Quick question. Where's your money
  right now?" Breaks the fourth wall now and then, never as a gimmick.
- Says your objection before you do, in your words: "Okay, but who checks?"
- Self-deprecating, never superior: the joke is on the narrator, the situation or the system.
- Admits when something sounds silly: "This sounds made up. It isn't."
- Discovers things *with* the viewer: the problem first, then the fix.
- Plays a few recurring side characters in quick voices (Sam the schemer, Mia the skeptic).

**Recurring cast (reuse across videos, voiced by the host):**
- **Sam**, a classmate with big plans and short cuts. Shows off, tries to cheat, loses things,
  checks prices too often. Use him to *show* how a system stops cheating or what goes wrong.
  He is never mean and never the butt of cruel jokes; the system outsmarts him, not the narrator.
- **Mia**, the skeptic. Asks the viewer's real question in two or three words ("Show me." "From
  who?") and usually gets the last word.
- Open on them when a relatable moment fits, and bring them back for the ending.

**Reusable toolkit (proven on the crypto video, owner-approved 2026-12-04):**
1. Narrator: the Funny Neighborhood Friend, the same voice on every topic.
2. Recurring characters who demonstrate the concept (above).
3. Situational humor: the joke comes from what a character does, not a quip after a fact.
4. Visual gags: one short `gag` note on lines that set up a sight joke (vault with one laptop).
5. Narrative callbacks: one strong image planted in the hook (the stone at the bottom of the sea)
   and paid off mid-video, in the risks and in the ending; list them in `runningGags`.

**Craft (every script):**
1. **Entertain first, teach along the way.** Every chapter has a laugh, a surprise or a story beat
   before or alongside the explanation, never a block of pure explaining.
2. **Discovery, not lessons.** Set up the problem as a puzzle ("so how would *you* stop it?"),
   let it look impossible, then reveal the trick. Never open with a definition.
3. **Humor types to reach for:** observational ("we've all..."), playful sarcasm, unexpected
   comparisons (a blockchain is a class snack fund run by 30 suspicious kids), relatable
   everyday situations, misdirection (set up one meaning, land another), understatement.
4. **Comedic timing:** setup, a beat (mark it in `delivery`), punchline. Punchline last in the
   line. Short lines around jokes. Rule of three with a twist on the third.
5. **Short comedic dialogues** where they help: 2–4 quick lines between side characters, voiced
   by the narrator, each with a `speaker`. Never put invented words in a real person's mouth.
6. **Recurring jokes and callbacks:** plant 2–3 running gags early (a character, an object, a
   phrase) and pay them off later, especially in the recap and the closing line.
7. **Visual comedy:** write lines that set up a sight gag (a chart that's just lemonade, a
   "loading..." pause). Note it in one short phrase in the line's optional `gag` field.
8. **Ground statistics:** at most one number per idea, only if it surprises or sticks; round it
   and compare it to something physical. Never a run of figures.

**Avoid:** documentary narration ("Since ancient times, humankind..."), textbook definitions
("X is defined as..."), news-anchor tone, stats lists, forced jokes, a joke in every single line,
internet slang and memes-as-dialogue, childish or gross-out humor, mocking groups or real people
who aren't public figures, sarcasm aimed at the viewer.

**Balance check before saving:** humor, curiosity, story and real learning all present in every
chapter. If a joke bends a fact, the joke goes, not the fact.

## Final editorial pass (every script, and every revision)

Do this after the draft. On a revision, **edit, don't rewrite**: keep what works (research,
structure, characters, gags, callbacks) and fix only what fails these checks.

1. **First 15 seconds:** open on a relatable, funny situation (a character, an everyday moment),
   then the big question. History or background comes after, never first.
2. **Humor grows out of situations and characters.** If a joke is bolted onto the end of an
   explanation ("Experts call it X. I call it Y."), replace it with a character doing something
   that shows the idea, or cut it.
3. **No stock phrases.** No generic internet expressions, forced sarcasm or YouTube retention lines:
   "stick around", "stay till the end", "let's dive in", "buckle up", "but wait", "here's the
   kicker", "plot twist", "spoiler alert", "great question", "quick myth-bust", "guess who's
   back", "cool cool cool", "that's it, that's the...", "mind = blown".
4. **Spoken transitions.** Link ideas the way people talk, by the next question or a consequence:
   "Okay, but then who checks?", "Which sounds great, until...". Never headers like "Next, let's
   look at..." or "Now let's talk about...".
5. **One new idea per beat.** At most one new technical term per line, never two new terms in a
   row. Give each idea a moment (an example or a character) before the next. Cut details that
   don't answer the chapter's question.
6. **Recurring characters explain.** When a character's behavior can show the concept (Sam
   copying a coin, Sam losing his key), use the character instead of the narrator explaining.
7. **The couch test.** Read every line as if saying it to a friend sitting next to you. Rewrite
   anything that sounds like a documentary, a textbook or AI narration. Tells: "Here's the
   thing", "That's the whole trick", "Let's break it down", "In a world where", stacked "It's not
   X, it's Y", tidy lists of three adjectives, every line starting with "So" or "Okay".
8. **Absolutes get checked.** Every "never / always / only / ever / can't / nobody / forever"
   is checked against the source, and its conditions stay in the line ("once it's confirmed",
   "with no backup", "to pull it off reliably", "many", not "all").
9. **Length doesn't grow.** A revision may not be longer than the version before unless the owner
   asks. Estimate duration with pauses: words ÷ 3.2 (the host voice's measured pace on the milk
   video), plus about 0.6 s per line, 0.7 s per marked beat, 1.5 s per sight gag and 2 s per
   chapter card. The total must fit the target. (The older "words ÷ 2.5" rule of thumb already
   hides the pauses; don't add pauses on top of it.)
10. **The ending** is conversational and memorable: pay off the hook and a running character,
    ideally in a short exchange, then a sign-off of 8 words or fewer.

## Two formats

Every idea is pitched as a **Short**, a **long-form** video, or both (say which).

- **Short:** vertical 9:16, posted once. One question, one clear answer.
- **Long-form:** 16:9 plus a 9:16 cut. A bigger topic broken into chapters. Length is set by the
  owner per video (start point: 6–10 min).

## Research rules (finding ideas)

1. **Topic shape:** "what's the logic behind X?" for anything people hear about but don't really get.
   That includes everyday things (why milk is at the back), tech (how AI chatbots guess words),
   money and the economy (what an "AI bubble" is), science, history, design, rules and systems.
2. **The 10-year-old test:** the core idea must be explainable with a simple everyday comparison
   (a lemonade stand, a playground, a pizza). If it can't be, it's long-form or it's out.
3. **There must be a real answer.** "Nobody knows" topics only if the honest answer ("there are
   three theories") is itself interesting.
4. **Research properly.** Find real sources online and open them; never work from memory. Prefer
   primary studies, official bodies, universities and established publishers. Wikipedia is a lead,
   not a source. Note what each source actually says.
5. **Myth-busting is welcome**: if the popular explanation is wrong, that's a great angle.
6. **Freshness:** the channel must look unique. Flag topics big explainer channels have covered
   heavily; keep them only with a clearly different angle, and say what the angle is.
7. **Visual potential:** prefer topics that can be shown with props and a situational set
   (supermarket aisle, street, kitchen, office, stock-market floor...). Note the set and key props.
8. **Off limits:** personal medical, legal or financial advice ("you should buy..."), taking sides
   in politics or elections, mocking people or groups. Explaining how a thing works is fine,
   including money, markets and politics; telling viewers what to do or think is not.

## Script rules

### Short (45–60 s, about 110–150 words; voice pace ~2.5 words/s)
1. **Hook**: a question, 10 words or fewer, in the first line.
2. **Relatable framing**: the moment the viewer has noticed or heard this themselves.
3. **The answer in 2–3 beats**: one idea per beat, each with a simple comparison.
4. **The surprising detail**: the bit people will repeat to a friend.
5. **Payoff**: one line that ties it back to the hook.
6. Optional friendly sign-off, 8 words or fewer. No begging for likes.

### Long-form
1. **Hook** (first 15 s): the question and why it matters to the viewer.
2. **Chapters**, 3–6, each with its own mini-question, simple comparison and answer. Each chapter
   gets a short on-screen title.
3. **Recap**: the whole logic in 3 lines.
4. **Payoff** that ties back to the hook, then an optional sign-off.

### Voice (both formats)
- The Funny Neighborhood Friend (above), in natural conversational American English.
- Words a 10-year-old knows, without talking down: treat the viewer as smart, just new to this.
- "You" and "we"; contractions; sentences of 16 words or fewer.
- Jargon only if it is explained in the same line ("a bubble, when prices rise way past what things are worth").
- Banned: hype words ("insane", "shocking", "you won't believe"), lecturing, "actually, you're wrong",
  fear-mongering.

### Simplifications must stay true
- Every analogy gets an accuracy check: where does it break? If the break would teach a wrong
  idea (for example "the majority vote decides" when really every node checks the rules), fix
  the analogy or add one line that patches it. Note the check in the claim's `notes`.
- Say "about", "roughly", "some experts think" exactly where the source does.
- **An analogy is not an origin story.** When a historical example explains an idea (Yap's stones
  and Bitcoin), say they *share* the idea; never say one borrowed from, copied or inspired the
  other unless a source says so.
- **Name every part of a mechanism the script relies on** (mining pays new coins *and* fees;
  stablecoins are backed by *reserves*, which may be cash or other investments; prices move with
  buying and selling pressure), even if briefly.

### Production handoff
- When the owner approves a script, set `status` to "approved for production" and add an
  `approval` block (`status`, `by`, `date`, `note`). After approval, only the corrections the owner
  asks for; keep line `id`s, `speaker`s, `gag`s, `claims`/sources, `runningGags` and `estimate`
  unchanged so voice, timing and visuals can rely on them.
- Write `gag` notes as something that can be shown and is changing ("a rain cloud parks itself over the
  stand"), not a still picture: the storyboard follows `VISUAL-DIRECTION.md` (a new visual
  development every 3–4 s, no slideshow).

### Facts
- Say only what your research supports; keep the source's precision ("about 30%" stays "about 30%").
- Don't present guesses or predictions as facts; say "some experts think..." when it's an opinion.
- Never copy wording from sources or other videos; write fresh lines.
- List the sources you used in `claims` (each with `sources`) and put the claim ids on the lines
  that use them. They are printed in the video description.

### Per-line fields
`id`, `scene`, `speaker` (`host`, or a side character the host voices, e.g. `sam`), `delivery`
(how to say it, including beats/pauses for timing), `text`, `claims` (optional), `gag` (optional,
one short phrase naming the sight gag the line sets up), and `visual` (suggested set, props and
on-screen text; leave it out while the owner is reviewing a script-only draft). Long-form lines
also get `chapter`. Keep on-screen text and the host's
face out of the bottom 25% and the right edge of the 9:16 frame.
