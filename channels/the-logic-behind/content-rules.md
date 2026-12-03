# The Logic Behind: research and script rules

Read by the `idea-scout` and `script-writer` agents. Channel settings (tone, palette) live in
`channel.json`; this file is the editorial rulebook. Change it here, not in the agents.

## What the channel is

The logic behind anything, explained so a 10-year-old gets it. A friendly neighbour explaining
something over the fence: curious, warm, never preachy, never clickbait.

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
- Words a 10-year-old knows; "you" and "we"; sentences of 16 words or fewer.
- Jargon only if it is explained in the same line ("a bubble, when prices rise way past what things are worth").
- Banned: hype words ("insane", "shocking", "you won't believe"), lecturing, "actually, you're wrong",
  fear-mongering.

### Facts
- Say only what your research supports; keep the source's precision ("about 30%" stays "about 30%").
- Don't present guesses or predictions as facts; say "some experts think..." when it's an opinion.
- Never copy wording from sources or other videos; write fresh lines.
- List the sources you used in `claims` (each with `sources`) and put the claim ids on the lines
  that use them. They are printed in the video description.

### Per-line fields
`id`, `scene`, `delivery` (how to say it), `text`, `claims` (optional), and `visual` (suggested set,
props and on-screen text). Long-form lines also get `chapter`. Keep on-screen text and the host's
face out of the bottom 25% and the right edge of the 9:16 frame.
