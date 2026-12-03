// ===== LLWU SURVEY =====
// Google Form, 28 anonymous respondents (18+), collected Nov 2–4, 2026.
// Source: full Sheets export. One duplicate submission removed.
// "codes" group written answers into themes. These groupings are an
// interpretation: review them and adjust the counts if you read them differently.

DATA.survey = {
  n: 28,
  collected: "Nov 2–4, 2026",
  note: "Counts come from the full response sheet with one duplicate submission removed. Written answers were grouped into themes by hand, so treat those counts as a reading of the data, not a fact. Blank answers are left out of each question's total. Demographic rows are sorted separately so no one can be traced across rows.",

  // minutes after midnight on Nov 2 for each submission
  timeline: [762, 780, 784, 789, 791, 791, 792, 794, 795, 800, 803, 805, 807, 810, 869, 898, 909, 912, 1048, 1151, 1175, 1398, 2028, 2105, 2128, 2365, 3871, 4001],
  timelineRange: [720, 4080],
  timelineLabels: ["Nov 2, noon", "Nov 4, 8 PM"],

  demographics: [
    { label: "Age", total: 28, cats: [["18–23", 21], ["24–34", 6], ["35–44", 1]] },
    { label: "Gender", total: 28, cats: [["Female", 23], ["Male", 5]] },
    { label: "Ethnicity", total: 28, cats: [["Arab", 8], ["Asian", 8], ["North African", 3], ["Black", 3], ["White", 3], ["Hispanic / Latinx, South Asian, Black & SE Asian (1 each)", 3]] },
    { label: "Faith that shaped them", total: 28, cats: [["Islam", 17], ["Christianity (incl. Catholic)", 8], ["Islam & Christianity", 1], ["Buddhism", 1], ["Hinduism", 1]] },
    { label: "Where they grew up", total: 28, cats: [["US only", 15], ["US + another country", 6], ["Outside the US", 7]] },
  ],

  embrace: { n: 26, lift: 13, hold: 6, go: 7 },

  conflict: { n: 27, cats: [["Communication & compassion", 17], ["Balance & compromise", 9], ["Logical reasoning", 1]] },

  coping: [["Faith & prayer", 10], ["Friends & talking", 10], ["Family", 5], ["Distraction, shows & media", 5], ["Music, art & writing", 3], ["Therapy", 1], ["Sport", 1], ["A pet", 1], ["Sleep", 1], ["Letting myself feel it", 1], ["Being at home in yourself", 1], ["Acceptance", 1], ["Avoidance", 1], ["Detachment", 1], ["Process addictions", 1]],

  // Written answers grouped into themes
  codes: [
    { q: "Does love have to be earned?", n: 28, cats: [["No", 16], ["Yes, at least partly", 8], ["Not earned, but built over time", 4]] },
    { q: "What do you do to be easier to love?", n: 28, cats: [["Shrink or adapt myself", 10], ["Be more understanding or kind", 8], ["Work on myself", 7], ["I don't change for love", 3]] },
    { q: "Who were you before shame?", n: 27, cats: [["Free, loud, expressive", 18], ["Always felt shame", 2], ["Not ashamed / the same", 3], ["Something else", 4]] },
    { q: "What are you hiding?", n: 27, cats: [["My vulnerable, sensitive or fearful side", 12], ["My playful or true personality", 5], ["Nothing (anymore)", 4], ["Something else", 6]] },
    { q: "Which version do you exaggerate?", n: 27, cats: [["Strength: confident, independent, fine", 9], ["Social, happy, funny", 5], ["My authentic self", 5], ["Quiet, neutral, agreeable", 4], ["Something else", 4]] },
    { q: "Once hated, now protected", n: 25, cats: [["Sensitivity and a soft heart", 10], ["Ethnicity, culture, body, hair", 7], ["Expressiveness and play", 5], ["Something else", 2], ["Never hated anything", 1]] },
    { q: "What part are you still angry at?", n: 28, cats: [["Letting people walk over me", 10], ["Avoiding or overthinking", 3], ["Not being productive enough", 3], ["Something else", 9], ["Nothing", 3]] },
    { q: "One thing for your younger self", n: 28, cats: [["Be gentle, worry less", 9], ["Stop people-pleasing, don't shrink", 7], ["Believe in yourself", 7], ["Something else", 5]] },
    { q: "Who made you feel bigger?", n: 25, cats: [["Friends", 7], ["Family", 6], ["Strangers & coworkers", 5], ["A partner", 4], ["Teachers", 2], ["Something else", 1]] },
  ],

  sections: [
    { name: "Making yourself easier to love", quotes: [
      "Tone down personality, allow people to get away with treating me badly bc I think that's the love I deserve",
      "I have started wearing makeup consistently, in a 'no makeup makeup' way and not in an artistic/expressive way.",
      "Shrunk my standards and am lenient with my expectations. Stayed quiet during some events/convos to not cause any more rift",
      "People \"like\" me but I notice they do not \"respect\" me.",
      "I think that practicing love makes you easier to love. You attract what you practice.",
    ]},
    { name: "Does love have to be earned?", quotes: [
      "I think it has to be earned in regards to myself but not for others.",
      "I tend to struggle loving myself when I am less productive, or when I am not as kind as I want to be.",
      "I do not think love should have to be earned, but I sometimes feel I need to be helpful and understanding to keep it.",
      "love is bigger than commodity. i think my mom taught me this.",
      "I think love shouldn't have to feel like a reward for some kind of performance.",
    ]},
    { name: "When you feel rejected", quotes: [
      "I see myself through their eyes and try to understand what criteria I didn't meet.",
      "A lot of times, however, I assume it means there is something wrong with my appearance.",
      "I tend to question whether I was too much or did something wrong, even when their reaction may not be about me.",
      "What's meant for me won't require me to beg to be chosen",
    ]},
    { name: "What you hide", quotes: [
      "I am very sensitive/emotional and care deeply about everything. I am scared to fully express this in fear of getting hurt.",
      "My vulnerable side, especially how much I need reassurance, affection, and emotional support. I worry it will be seen as weakness or neediness.",
      "My whimsical side… only to be shared around people I know for a fact are safe people for me.",
      "I feel like there is only a handful of people who know my authentic personality and the rest feels like an act.",
    ]},
    { name: "The version you exaggerate", quotes: [
      "I usually show the strong and independent side of myself because I don't want people to see when I'm struggling.",
      "The strong, capable version who has everything handled, because it feels safer than admitting I am overwhelmed or need help.",
      "I show the quiet side of myself more because I am embarrassed and ashamed of my chaotic, loud family side",
      "My positivity joy, fake it til you make it",
    ]},
    { name: "Beliefs to unlearn", quotes: [
      "Any belief that shrinks my existence as a woman.",
      "That I have to be strong, useful, and easy to be around to deserve love.",
      "I want to unlearn the idea that asking for help makes me weak… I deserve to be taken care of too.",
      "That I am behind",
      "I wish I didn't think my smile was ugly",
    ]},
    { name: "What a \"good person\" looks like", quotes: [
      "A girl who is passive, polite, makes herself small, and is not in any way an inconvenience for the people around her.",
      "Someone who puts others first, stays agreeable, and does not disappoint people, even at her own expense.",
      "Be kind, be successful, look presentable, don't complain, and somehow make everyone happy",
      "An obedient person who does not express themself.",
    ]},
    { name: "Who you were before shame", quotes: [
      "Completely shameless. I was a kid so it was a lot of running around, being loud and dancing and what felt like endless creativity.",
      "I want to get back to being that version of myself who wasn't afraid to be excited about things, show love, or take up space",
      "Someone very expressive, happily loud, and outgoing",
      "I don't remember not feeling shame, I think I was always conscious of how I appeared to others even at a young age",
    ]},
    { name: "Still angry at", quotes: [
      "I get frustrated thinking about the times I stayed quiet to keep the peace or accepted less than I deserved",
      "The part of me that stays quiet about my needs, then feels hurt when they go unmet.",
      "I am angry that I gave people chances that they did not deserve. I wish I learned how to have boundaries earlier.",
    ]},
    { name: "Once hated, now protected", quotes: [
      "I used to hate how deeply I felt everything… As an adult, I think feeling deeply is something I have grown to like about myself.",
      "My hair :)! I was told it was too big, or too messy… Now that I'm away from those environments and saw the breadth of appreciation of my hair texture, I embraced it more.",
      "I used to hate my ethnicity but now I take pride in it.",
      "In high school I rejected my creativity, nerdiness, and unseriousness… I now covet those parts of myself",
    ]},
    { name: "To your younger self", quotes: [
      "Go out and live, don't shrink yourself to please others. There is no reward in it.",
      "You are not behind, don't be so hard on yourself. You do not owe it to the world to look a certain way.",
      "You're actually not weird, you're just brave enough to be yourself.",
      "You do not have to earn love by being everything to everyone. Your needs and feelings matter, too.",
      "You're doing okay",
    ]},
    { name: "Someone who made you feel bigger", quotes: [
      "He speaks a lot of life into me.",
      "My mom, she celebrates my wins more than me.",
      "My sister. She listens without judging, reminds me of my strengths, and makes me feel loved without having to prove anything.",
      "Strangers who have helped me when I was in a difficult time in my life. People who ask me if I'm ok.",
      "I have a dear friend who I feel like mirrors me… Very positive and pushes me to grow.",
    ]},
  ],

  findings: [
    {
      id: "lift", title: "Lift, don't just hold", stat: "13 of 26", statLabel: "want to be lifted",
      evidence: "Asked what an embrace should do, half chose lift you. 7 chose let you go and only 6 chose hold you.",
      means: "Make elevation the peak of the experience, not comfort. The form rises, light moves upward and the sound climbs. Then leave room for release: a quarter asked to be let go.",
      under: ["elevating"], hyp: ["h4", "h5"],
    },
    {
      id: "sensitive", title: "Most hidden, most reclaimed", stat: "12 of 27", statLabel: "hide their vulnerable or sensitive side",
      evidence: "Vulnerability and sensitivity are by far what people hide most, and a soft heart is also what people have most learned to protect (10 of 25). \"I am scared to fully express this in fear of getting hurt.\"",
      means: "The soft core is the point. What the embrace finally reveals and celebrates is the sensitive, needy, tender part.",
      under: ["witnessed", "elevating", "toomuch"], hyp: ["h9"],
    },
    {
      id: "toomuch", title: "Before shame, they were free", stat: "18 of 27", statLabel: "describe a freer, louder self",
      evidence: "\"Completely shameless… running around, being loud and dancing.\" \"Wasn't afraid to be excited about things, show love, or take up space.\"",
      means: "The 'ugly' thing may not be a body part but excess: overflow, spill, too loud, too soft. The transformation should celebrate the overflow instead of containing it.",
      under: ["toomuch"], hyp: ["h6"],
    },
    {
      id: "shrink", title: "People shrink to be loved", stat: "10 of 28", statLabel: "shrink or adapt to be loved",
      evidence: "\"Shrunk my standards… stayed quiet.\" \"Wearing makeup… in a 'no makeup makeup' way and not in an artistic/expressive way.\" \"People 'like' me but… do not 'respect' me.\"",
      means: "The form starts compressed and folded into itself. Acceptance means permission to take up space, so it slowly expands past its frame.",
      under: ["conditional", "toomuch", "caging"], hyp: ["h6"],
    },
    {
      id: "selferase", title: "Angry at their own silence", stat: "10 of 28", statLabel: "angry at letting others walk over them",
      evidence: "\"The times I stayed quiet to keep the peace or accepted less than I deserved.\" \"I wish I learned how to have boundaries earlier.\" 7 would tell their younger self to stop people-pleasing or shrinking.",
      means: "The installation shouldn't ask anything of the viewer. Let it give without needing to be pleased: no performance required to get warmth back.",
      under: ["conditional", "caging"], hyp: ["h6", "h8"],
    },
    {
      id: "armor", title: "The shell is performed strength", stat: "9 of 27", statLabel: "exaggerate being strong, independent or fine",
      evidence: "\"I usually show the strong and independent side of myself because I don't want people to see when I'm struggling.\" \"It feels safer than admitting I am overwhelmed.\"",
      means: "The rigid metal isn't only something done to people; it's armor they wear. Let the viewer see the structure as a performance the soft form is hiding behind.",
      under: ["conditional", "avoidance", "caging"], hyp: ["h9"],
    },
    {
      id: "gap", title: "Earned for me, free for you", stat: "16 of 28", statLabel: "say love doesn't have to be earned",
      evidence: "8 say it does, at least partly, and some hold only themselves to that rule: \"I think it has to be earned in regards to myself but not for others.\" \"I struggle loving myself when I am less productive.\"",
      means: "The installation lives in that gap. It shouldn't argue that love is unconditional; it should let people feel it, the same way they already give it to others.",
      under: ["conditional", "exposure", "caging"], hyp: ["h8"],
    },
    {
      id: "worth", title: "Worth is tied to doing", stat: "\"Behind\"", statLabel: "what they want to unlearn",
      evidence: "\"That I am lazy.\" \"That I am behind.\" 3 are angry at not being productive enough, and love feels earned through productivity.",
      means: "The work rewards stillness, not effort. Doing nothing near it is what makes it open.",
      under: ["conditional", "inheritance"], hyp: ["h8"],
    },
    {
      id: "mirrored", title: "Healed by being mirrored kindly", stat: "25", statLabel: "named someone who made them feel bigger",
      evidence: "Friends, family, partners, strangers, teachers. What they did: celebrated small wins, listened without judging, \"speaks a lot of life into me,\" \"mirrors me.\"",
      means: "The mirror can turn from judge into friend. The installation reflects the viewer back cold and fragmented at first, then warm and whole.",
      under: ["mirror", "witnessed", "elevating"], hyp: ["h7"],
    },
    {
      id: "connection", title: "Repair happens through people and faith", stat: "17 of 27", statLabel: "choose communication & compassion",
      evidence: "9 chose balance & compromise; only 1 chose logic. When asked what helped them cope, 10 named faith or prayer and 10 named friends.",
      means: "Healing should feel relational and almost ritual: two heartbeats syncing, a form that fully opens with two people, a repeated gesture like prayer.",
      under: ["witnessed", "elevating"], hyp: ["h5"],
    },
    {
      id: "context", title: "The environment changes the reading", stat: "7 of 25", statLabel: "reclaimed ethnicity, culture, body or hair",
      evidence: "\"I used to hate my ethnicity but now I take pride in it.\" \"Now that I'm away from those environments and saw the breadth of appreciation of my hair texture, I embraced it more.\"",
      means: "The same form in a different light reads differently, which is exactly the cage/cradle idea. Change light, color and heat around the form, not the form itself.",
      under: ["exposure"], hyp: ["h1", "h3"],
    },
    {
      id: "good", title: "The \"good girl\" cage", stat: "Small", statLabel: "what the world taught a good girl to be",
      evidence: "\"A girl who is passive, polite, makes herself small, and is not in any way an inconvenience.\" \"Puts others first… even at her own expense.\"",
      means: "Expectations are a kind of embrace too. The rigid structure can carry this: it isn't cruel, it's the shape of being good.",
      under: ["inheritance", "caging"], hyp: ["h1"],
    },
  ],
};

/* ---------- New hypotheses from the survey ---------- */
DATA.hypotheses.push(
  {
    id: "h5", title: "People want to be lifted, not only held",
    body: "Half of respondents (13 of 26) wanted an embrace that lifts them; only 6 wanted to be held, and 7 wanted to be let go. Comfort alone isn't the resolution people are looking for.",
    implication: "The climax of the installation is elevation: the form rises, light moves upward, the sound climbs. Then it lets go.",
    themes: ["safety"],
  },
  {
    id: "h6", title: "Shame makes people smaller",
    body: "Respondents describe toning themselves down, staying quiet and not saying no. 18 of 27 remember a freer, louder self from before shame.",
    implication: "The form begins compressed and expands as it's accepted. Taking up space is the transformation.",
    themes: ["editing", "containment"],
  },
  {
    id: "h7", title: "A kind mirror heals what a judging mirror wounds",
    body: "The moments that made people feel bigger came from someone reflecting them back with warmth: a mom who 'celebrates my wins more than me,' a partner who 'speaks a lot of life into me.'",
    implication: "Reflection in the installation should shift from cold and fragmented to warm and whole.",
    themes: ["evaluation", "safety"],
  },
  {
    id: "h8", title: "What we believe about love isn't how we act for it",
    body: "16 of 28 say love shouldn't have to be earned, but many describe working, shrinking and staying quiet to keep it, and some say love is free for others but must be earned for themselves.",
    implication: "Don't tell the viewer love is unconditional. Let the installation give it without conditions and let them feel the difference.",
    themes: ["editing", "learned"],
  },
  {
    id: "h9", title: "The hard shell is armor people choose",
    body: "9 of 27 exaggerate being strong, independent or fine, and the most common thing hidden is vulnerability (12 of 27). The rigid exterior is often self-protection, not just something imposed.",
    implication: "Treat the metal as armor the form wears. The embrace helps it set the armor down, rather than breaking it off.",
    themes: ["containment", "hiding"],
  }
);

/* ---------- New theme ---------- */
DATA.undercurrents.push({
  id: "toomuch",
  name: "Too Much",
  desc: "Shame about excess: too sensitive, too expressive, too loud, too needy. People learn to turn themselves down.",
  evidence: [[2, "Participant 2"], [1, "Participant 2"]],
  survey: [
    "I am bothersome / too much to people.",
    "I want to get back to being that version of myself who wasn't afraid to be excited about things, show love, or take up space",
    "Stopped myself from being super enthusiastic about things and trying not be clingy",
    "I was very all over the place when I was younger, I kind of toned myself down for the public.",
  ],
  reading: "The survey widened the picture beyond bodies. A lot of what people hide is intensity: crying easily, needing reassurance, being loud, being enthusiastic. Participant 2's 'more digestible' fits right in.",
  theory: ["winnicott-false", "rogers"],
  themes: ["editing", "hiding"],
  provocation: "The 'ugly' form overflows its frame. The embrace doesn't contain the overflow, it celebrates it.",
});

/* Survey voices that deepen existing themes */
const addSurvey = (id, quotes) => { const u = DATA.undercurrents.find((x) => x.id === id); if (u) u.survey = (u.survey || []).concat(quotes); };
addSurvey("mirror", ["I see myself through their eyes and try to understand what criteria I didn't meet.", "I have a dear friend who I feel like mirrors me… Very positive and pushes me to grow."]);
addSurvey("conditional", ["That I have to be strong, useful, and easy to be around to deserve love.", "People \"like\" me but I notice they do not \"respect\" me."]);
addSurvey("caging", ["A girl who is passive, polite, makes herself small, and is not in any way an inconvenience for the people around her.", "Being so obedient to parents wishes"]);
addSurvey("elevating", ["He speaks a lot of life into me.", "My mom, she celebrates my wins more than me."]);
addSurvey("exposure", ["I think it has to be earned in regards to myself but not for others.", "Now that I'm away from those environments and saw the breadth of appreciation of my hair texture, I embraced it more."]);
addSurvey("inheritance", ["Good girls serve their families and become mothers while good boys grow up to be providers", "I tend to struggle loving myself when I am less productive… I think this came from my relationships with my parents, peers and friends as a child"]);
addSurvey("avoidance", ["I hide different parts of myself from different people.", "The strong, capable version who has everything handled, because it feels safer than admitting I am overwhelmed"]);
addSurvey("witnessed", ["My vulnerable side, especially how much I need reassurance, affection, and emotional support.", "People who ask me if I'm ok."]);

/* ---------- Form Exploration ideas from the survey ---------- */
DATA.formLab.items.push(
  { type: "interaction", src: "survey", name: "Rise", body: "Half of respondents (13 of 26) want to be lifted. The peak of the experience: the form lifts, light climbs and the tone rises.", try: "Linear actuator or counterweight. Pair a slow upward light sweep with a rising pitch over 10–15 seconds.", under: ["elevating"] },
  { type: "embrace", src: "survey", name: "Knowing When to Let Go", body: "7 of 26 asked to be let go. After it lifts, the embrace opens fully and releases the viewer.", try: "End the sequence with the arms opening completely and the warmth fading slowly, so leaving feels like a gift, not a rejection.", under: ["elevating", "witnessed"] },
  { type: "form", src: "survey", name: "Taking Up Space", body: "The form starts compressed and folded into itself, then expands past its frame as the viewer stays.", try: "Pneumatic silicone that inflates beyond the edge of its metal frame. Compare 'contained' vs. 'overflowing' with testers.", under: ["toomuch", "conditional"] },
  { type: "form", src: "survey", name: "Armor Set Down", body: "9 of 27 perform strength. The metal is armor the form wears, and the embrace lets it set the armor down instead of breaking it.", try: "Hinged metal plates over silicone that slowly open and rest on the floor around the form.", under: ["conditional", "avoidance", "elevating"] },
  { type: "material", src: "survey", name: "Overflow", body: "Material that spills over its edges: too much, and beautiful because of it.", try: "Pour silicone or wax so it drips over a rigid rim and sets mid-spill.", under: ["toomuch"] },
  { type: "projection", src: "survey", name: "The Kind Mirror", body: "Like 'a friend who mirrors me.' The viewer's reflection starts cold and fragmented and becomes warm and whole.", try: "Webcam silhouette broken into shards, re-forming and warming in color with dwell time.", under: ["mirror", "elevating"] },
  { type: "sound", src: "survey", name: "To Your Younger Self", body: "Whispered messages from the survey: 'You're allowed to say no.' 'You are not behind.' 'You're doing okay.' Released one at a time when someone stays.", try: "Get respondents' consent first, then record volunteers reading them. Trigger on touch or dwell.", under: ["witnessed", "elevating"] },
  { type: "ritual", src: "survey", name: "Ritual Repetition", body: "10 of 28 coped through faith and prayer, including Ramadan reflection. A repeated, patient gesture (approach, stay, return) may feel familiar and safe.", try: "Design the interaction so that coming back a second time deepens the response.", under: ["exposure", "witnessed"] },
  { type: "interaction", src: "survey", name: "Stillness Is Enough", body: "People tie their worth to being productive. Here, doing nothing is what makes the work respond.", try: "No buttons or tasks. The only input is presence and stillness over time.", under: ["conditional", "witnessed"] },
  { type: "embrace", src: "survey", name: "Compassion Over Logic", body: "Only 1 of 27 picked logic to resolve conflict. The work shouldn't explain itself; it should feel warm.", try: "Keep wall text minimal. Let warmth, color and sound carry the meaning.", under: ["witnessed"] },
  { type: "embrace", src: "survey", name: "Celebrate Small Wins", body: "'My mom, she celebrates my wins more than me.' Every small step closer gets a small warm response.", try: "Map each step of approach to a small bloom of light or warmth, not just the final moment.", under: ["elevating", "exposure"] },
  { type: "question", src: "survey", name: "Lift for whom?", body: "Most respondents were 18–23 (21 of 28) and women (23 of 28). Does the answer change with age or gender?", try: "Ask the next round of testers the same hold / lift / let go question and compare.", under: ["elevating"] }
);

/* Balance gets survey backing */
(() => {
  const b = DATA.formLab.items.find((i) => i.name === "Balance");
  if (b) b.body += " 9 of 27 respondents said balance and compromise is what resolves conflict.";
})();
