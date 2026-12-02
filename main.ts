// Entry for make.fun's "The Midnight Toast Recipe Contest": one short toast
// recipe — a single slice of bread, at most four ordinary pantry
// ingredients, steps fast enough for a first-time cook, judged on
// mouthwatering appeal, inventiveness and ease.
// Candidates:
//   1. Hot Honey-Chilli Crunch Toast (butter, honey, chilli flakes, flaky
//      salt) — sweet heat, very easy, but "hot honey" is a known trend
//      now, so the twist is borrowed, not invented.
//   2. Cinnamon-Sugar Brulee Toast (butter, sugar, cinnamon) — nostalgic
//      and smells wonderful, but it is the most obvious midnight toast in
//      the world; half the entrants will submit some version of it.
//   3. Peanut Butter, Pickle & Honey Toast (peanut butter, pickles, honey,
//      chilli flakes) — genuinely shocking and crunchy, but it reads as a
//      dare more than something delicious; the judge rewards the most
//      mouthwatering recipe, and pickles fight the honey instead of
//      joining it.
//   4. Garlic Butter & Honey Toast (butter, garlic, honey, chilli flakes)
//      — savoury-sweet molten garlic butter is hard to resist, but garlic
//      bread on a slice of toast is familiar; there is no surprise in it.
//   5. Soy-Glazed Banana Toast (WINNER) — butter, banana, soy sauce,
//      honey. Banana coins fried golden in butter, then splashed with soy
//      sauce and honey until they wear a sticky amber glaze, piled onto
//      the toast with every drop of the pan sauce. The soy sauce is the
//      one ingredient nobody expects on toast, and it is what turns a
//      plain banana toast into something worth staying up for: salty,
//      sweet, buttery, and gone in two minutes in a single pan.
// The recipe below wins because no other candidate combines a real
// surprise with that much ease: the glaze is the clever twist, the
// golden banana coins are the most vivid thing to imagine eating, and a
// first-time cook cannot get it wrong — one pan, four ingredients, three
// minutes, no technique beyond watching the honey caramelise.
// Revision: the recipe text is now held as structured title / ingredients
// / steps data and printed by one join, so a future tweak (a pinch of
// flaky salt on top, a thicker slice) touches one line instead of a
// pasted block — the printed recipe is byte-identical to the first
// version, verified by running the program before committing.
// Running the program prints the recipe, and nothing else.

const title = "MIDNIGHT SOY-GLAZED BANANA TOAST";
const ingredients = [
  "One thick slice of white bread",
  "Butter — 1 tablespoon",
  "Banana — 1 small, sliced into coins",
  "Soy sauce — 1 teaspoon",
  "Honey — 1 teaspoon",
];
const steps = [
  "1. Melt the butter in a pan over medium heat until it foams.",
  "2. Lay the banana coins in a single layer and fry 1 minute a side, until golden at the edges.",
  "3. Splash in the soy sauce and honey; swirl 30 seconds until the bananas wear a sticky amber glaze.",
  "4. Pile the glazed bananas onto the toast, spoon over every drop of the pan sauce, and eat at once, while the glaze is still warm and dripping.",
];

console.log([title, ...ingredients, ...steps].join("\n"));
