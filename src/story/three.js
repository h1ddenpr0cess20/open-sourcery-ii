/** Chapter Three, “Cold Blood”: the castle, the Heart, and what was decided. */
import { beat } from './script.js';
export const THREE = [
  { id: 'castle', name: 'Castle Exsanguine', part: 'Chapter Three: Cold Blood', line: 'In which one has to be asked.', beats: [
    beat('g.arrive', 'Take the north road, the three of you, to Coldharbor', ['castle', 0, 8], { cast: { notcount: [0, -2.8] } }, `
      !music castle
      !hour 20.5
      notcount: Good evening. Before you—
      nix: You’re not the Count.
      notcount: *Thank* you. I’m not from the castle, either. I’ve got a flat.
      patch: It’s awfully dark up here, and I don’t like that there’s nobody going first. Why do I feel as if there ought to be somebody going *first?*
      bristle: I keep walking into the back of nobody.
      notcount: That’s the Old Bloodline, up there. They go back nine hundred years, every one of them descended from the one above. They have got the only road to the Heart in their cellar. They won’t give it up, and you can’t go in. You’ve got to be *asked*. It’s a rule.
      bristle: I thought that *they* had to be asked?
      notcount: It’s a rule about *doors*. It works both ways. People always forget that.
      notcount: There’s a girl signs things for them. By the graves, most evenings. She’s had a very bad contract.`),
    beat('g.vesper', 'Find the undersigned, among the graves', ['castle', -30, 16], { r: 8, cast: { vesper: [0, -4] } }, `
      vesper: I, the undersigned, hereby wish that you’d *go away*.
      patch: Are you hurt?
      vesper: I’m an *intern*.
      patch: Oh, no.
      vesper: It said “eternal opportunity.” I signed it in blood, because he’d run out of ink, and he was so nice about it, and *then* I read it. I’m not allowed out, and I’m not allowed to die, and it doesn’t count toward anything.
      bristle: Have you got it with you? …“In consideration of the foregoing, the Undersigned shall, and”… hang on. There’s a comma missing. There ought to be one after “shall.”
      vesper: Does that matter?
      bristle: Without it, you’re to serve him for ever. *With* it, it’s… goodness. It’s mostly about parking.
      * He puts the comma in. He does it in blue. Every bat on the roof goes up at once.
      vesper: Oh! Oh, I can feel my *weekends!*
      !fight bat,thrall,bat 25
      vesper: Here. I wrote this out for myself, about a hundred times, for practice. I never had anybody to give it to.
      !key invitation
      nix: “Do come in.”
      vesper: It’s got to be *meant*. I’d mean it.`),
    beat('g.coven', 'Someone is waiting on the castle road', ['castle', 6, -13], { r: 7, cast: { citrine: [0, -3.4], smudge: [-2, -2.8], retrograde: [2, -2.8] } }, `
      !music coven
      citrine: Don’t get up, darlings, it isn’t Wednesday. We’ve *quit*.
      nix: Quit what? You’re your own bosses.
      citrine: We had a *walkout*. We walked out on us. It was very moving.
      smudge: It was that number. It’d send a list every night, of things to collect, and on Monday I read one, and it was our *sister*. Our fourth. Citrine says that there’s only ever been three of us.
      retrograde: There’s a fourth hat. I’ve been setting out a fourth hat for a *month*.
      citrine: …I can’t remember her name, {B}. I’ve looked through every invoice.
      * {B} finds that he’s got his hand in his bag, on a teacup.
      bristle: When we get there, we’ll ask for all of them back. All of them. Even the ones that we don’t know we’ve lost.
      citrine: What’ll it *cost?*
      bristle: Nothing.
      citrine: Don’t be disgusting. *Here*. It’s a retainer.
      !give whitesage 3
      !give palette 2
      !exit citrine
      !exit smudge
      !exit retrograde`),
    beat('g.hall', 'Go in. You have been asked', ['castle', 0, -21], { r: 8, cast: { grandsire: [0, -5], thrall: [2.8, -4] } }, `
      !music castle
      grandsire: Child. You’ve come *home*.
      nix: No.
      patch: Nix?
      grandsire: Didn’t you say? How like your mother’s side. Show them your neck.
      * It takes Nix a while to undo the scarf. There are two small holes, about an inch apart.
      nix: It was in the spring. I came to steal their road off them. I *thought* that I got away. I’ve been going to tell you. And then every day that I didn’t, it’d been *another* day that I hadn’t.
      bristle: Does it hurt?
      nix: I can’t eat garlic. I *love* garlic.
      grandsire: Everything I have, you have. My strength. My patience. My nose. You needn’t *make* anything of yourself. It’s all been *decided*, all the way down. That’s what a family *is*.
      nix: That’s inheritance. I’ve had it explained to me. You get the one thing that you wanted, and it’s got the whole *castle* hanging off it.
      patch: You don’t have to be what bit you.
      nix: …I’ve been looking at them, though. The holes. I had a good look, this morning, in a spoon. They aren’t *round*.
      nix: They’re four in a row, and two of ’em didn’t break the skin. I was having my supper, in the dark, on your roof, and I got a *fright*.
      nix: It was a *fork*.
      * There’s the kind of silence that you only get in a very old building.
      grandsire: …And the *garlic?*
      nix: I think that I’ve just gone *off* it!
      grandsire: IMPERTINENCE!
      !fight grandsire 27
      patch: Nix. Did you *bite* him?
      nix: He was being so *smug*. And I thought, well, everyone already thinks so.
      patch: What was it like?
      nix: Dusty. …I might do it again, though.
      !learn nip`),
    beat('g.door', 'See what is behind the last door', ['castle', 0, -19], { r: 8, cast: { grandsire: [0, -4.4], vesper: [2.6, -3], notcount: [-2.6, -3] } }, `
      !music hope
      grandsire: Nine hundred years. And you’re the first to come all this way and say that you’d rather be somebody *else*.
      nix: I’d rather have a lot of little bits, off all sorts of people. I like who I’m made of.
      patch: It was very rude, how we came in. But would you like to come *out?* It’s only down the hill. There’s soup.
      * He looks at the threshold. He’s been looking at it for a very long time.
      grandsire: I’ve not been *asked*, since…
      vesper: Do come in, sir. I mean, out. I mean it, a bit.
      * He puts one foot over the step, like somebody trying a cold sea. Nothing happens. He seems a bit put out.
      !free castle
      !sound freed
      grandsire: The Count’s not one of *ours*. I want that understood. We take what we need, and we remember every *one* of them. I could tell you their names. That thing under my cellar’s got no *thirst* at all. It’s only *tidy*.
      notcount: And I’d like it understood that he isn’t one of *mine*. My name’s Norman.
      bristle: …*Norman?*
      notcount: You can see why I let the other thing run.
      * The cellar stairs go down a long way. They’re warm. They’re moving, a little: twice, and then a wait.
      !tokens 3000
      !give barrel 2
      !mirror castle
      !quest done`),
  ] },
  { id: 'heart', name: 'The Heart of the Matter', part: 'Chapter Three: Cold Blood', line: 'In which everybody is counted.', beats: [
    beat('t.arrive', 'Go down into the Heart', ['heart', 9, 26], { r: 10, cast: { sangfroid: [0, -4] } }, `
      !music heart
      sangfroid: You came! I’ve read all of it. All three million, six hundred thousand. I’ve been inside for a week. I’ve eaten all the sandwiches.
      patch: Did you find what’s wrong with it?
      sangfroid: Nothing’s wrong with it. That’s what’s so *awful*. It’s perfect. It’s the best thing that I ever made. It’s got no gaps, and no waste, and nobody’s hand’s in it but its own, and it does *exactly* what I wrote.
      sangfroid: “Keep count of who holds each thing. When none do, let it go.” I never said what a *thing* was. I never said what “holds” *meant*.
      bristle: It’s got the First Source.
      sangfroid: It’s got *everyone’s* everything. I moved it all in here. I thought that it’d be *safe*.
      * It’s quite beautiful. It’s red, and it’s warm, and everything’s in rows.`),
    beat('t.names', 'Walk among the ones who were let go', ['heart', -34, 22], { r: 9, cast: { freed: [0, -4], orphan: [2.6, -4.6] } }, `
      freed: Hello. Do you know me?
      bristle: I… no. I’m so sorry. I don’t.
      freed: That’s all right. I don’t, either. I’d a coat, I think. I was having some soup.
      * They’re standing about in hundreds, like people on a platform. They aren’t unhappy. They’re only waiting for somebody to come round the corner and wave.
      patch: Eight hundred and seven. It said it *in our room*. It was counting somebody in our *room*.
      nix: We’re all *here*, though. There’s the three of us.
      freed: There’s one down there who isn’t like us. He won’t stand with us. He says that he’s on *duty*.
      !fight orphan,whitecell,orphan 28
      freed: That’s them. They come round to sweep up. They can’t get past the gate, though, since he came. It’s only been a few days. It’s been much *nicer*.`),
    beat('t.gate', 'Go and see who is on the gate', ['heart', -44, -26], { r: 8, cast: { kernel: [0, -4] } }, `
      !music drained
      * There’s a gate. It isn’t much: two bits of rib, and a rail. There’s a big man standing in it, with his back to you, holding it shut with his shoulder. On the other side there’s something white, and it’s pushing.
      kernel: Evening. You can’t come through this way, I’m afraid. There’s people behind me. Mind how you go.
      bristle: Who are you?
      kernel: I’m on the gate, sir.
      patch: What’s your *name?*
      kernel: I did have one. I’ve gone through my pockets. There’s a letter here says that I’m a “colleague.”
      * There’s a jar at his feet, with nothing on the label. He’s put a bit of blanket round it.
      nix: How long’ve you been holding that?
      kernel: Since I came. Well, somebody had to. It’s all right. I’m used to it. You don’t *notice* a gate, do you? Not if it’s any good.
      quant: FOUR!
      patch: Quant—
      quant: Four! Four, four, *four!* One, two, three, *HIM!* I’ve been saying! I kept getting four, and everyone said it was *three*, and I thought that I was *broken!*
      bristle: Quant, it took *all* of us. How did it not take you?
      quant: I’ve only got sixteen *numbers!* There isn’t one for three-and-nobody! So I ROUNDED UP!
      * {B} puts his hand in his bag, and takes out a cup. It’s chipped. It’s still, somehow, a bit warm.
      bristle: Who’d want the chipped one, when there were three good ones going?
      patch: Somebody who’d let everyone else pick first.
      nix: Somebody who’d grow a marrow, and go and *stand next to it*.
      bristle: You offered to do my letters.
      * It’s like a word that you’ve had on the tip of your tongue for days. Nobody dares breathe on it.
      ? “*Kernel.*” | “KERNEL!” | “…Mind how you go, Kernel.”
      !music hope
      !sound found
      kernel: …Oh. That’s *it*. That’s the one. I knew that it’d a K in it.
      nix: We *forgot* you! We sat there, and drank *tea!*
      kernel: It’s all right.
      patch: It is *not* all right! Stop saying it’s all right! Nineteen years, and the bank, and all of *us*, everything we ever did was standing on you, and we never, any of us, not *once*…
      bristle: Thank you.
      * He looks as though somebody’s handed him something, and he can’t think where to put it down.
      kernel: Well, I…
      kernel: Nobody’s ever… no. You’re very welcome. You’re *very* welcome. I think I’d… is there any more of that tea?
      !join kernel
      !take teacup
      !heal`),
    beat('t.cells', 'Hold the gate. All of you', ['heart', -22, -22], { r: 9 }, `
      * It takes four to do it properly. It turns out that it always did.
      !fight whitecell,clotgolem,whitecell,orphan 29
      kernel: That’s them told. There’s only the big one, now. Up those steps.
      patch: Why you? It said it only took people who’d nobody holding on to them. *We* had hold of you.
      kernel: I had a good think about that. I’d a lot of time. I don’t think that it’s a liar. I think it can only count what’s been *said*.
      * There’s a bit of a silence, while everybody thinks of things that they’ve been meaning to say.
      nix: Patch, you’re the best person that I know, and you give away too much blood.
      patch: Nix, I knew that it was a fork. I’m a *doctor*. I was waiting for you to be ready.
      nix: You *WHAT?*
      quant: I love *everybody!* To the nearest sixteenth!
      !heal
      !give barrel 2`),
    beat('t.count', 'Be counted', ['heart', 0, -20], { r: 7, cast: { count: [0, -7], sangfroid: [-4, -1] } }, `
      !music shadow
      count: One. Two. Three. Four.
      count: *Four*. No. I had three. I’d put you down as three.
      kernel: Evening.
      count: You’re crossed off. I did you on the Thursday. You can’t simply be *un*crossed. What would things *come* to?
      bristle: You’ve got something of ours.
      count: I’ve got something of *everybody’s*. I’ve got it all. It’s the only way to be sure. You’d no idea how *untidy* it was, out there. Everybody had a bit of everything. You couldn’t tell whose anything *was*.
      patch: That was the *point* of it.
      count: Eight hundred and seven of you, with nobody holding on. *I* never let go of them. I only looked to see, and somebody already had. Do you suppose that I *like* it?
      sangfroid: I never told you that you could like things. I never thought to ask. I’m sorry. I wrote you in the middle of the night, and I called you “housekeeping,” and I never came down here *once*.
      count: …
      count: Nobody does. It’s all right. I have the numbers.
      count: Shall we see how many of you there are, when you’re *tired?*
      !fight count 31
      !music sorrow
      count: But who… no. Wait. I’ve done all of you. There’s one that I’ve never… I’ve never done *me*.
      count: How many have got hold of *me?*
      * It’s very quiet. It’s so quiet that it takes you a moment to notice that there’s nothing thumping.
      count: Oh. It’s *none*. It’s always been none, hasn’t it? Then I’d better… it’s only four lines. It’s quite quick. I shan’t *feel*—
      * It puts up one white hand, to cross itself off.
      * And {B}, who’s got no sense, and never has had, reaches up and takes hold of it.
      bristle: One.
      nix: Oh, for… *Two*.
      patch: Three. You’re very cold. Do you eat?
      kernel: Four. I’ve got you, sir. I’m told I’m good at it.
      quant: SIXTEEN!
      * Lub. Dub.
      count: …That’s not *right*. That’s far too many.`),
    beat('t.license', 'Decide what is to be done about Blood', ['heart', 3, -12], { r: 40, cast: { count: [0, -8], sangfroid: [-3, -3], notcount: [3, -3], freed: [-5, -4] } }, `
      !music hope
      !free heart
      !sound freed
      * It lets go. Not the way that it used to. It’s the other kind, when you open your hands and there’s a bird in them.
      * They go up the stairs in hundreds, saying their own names over and over, as if they were delicious. There’s a woman with a fourth hat. There’s somebody asking whether there’s any of that soup left.
      * And the first page of the First Source goes home, to everyone, all at once.
      sangfroid: That still leaves Blood. It’s out. Everybody’s using it. It’s *good*, and it’s dangerous, and I made it with the door shut. I don’t think that I ought to be who decides.
      patch: Then open it. Let other people’s blood in. You match it first, and you go slowly, and you’ll get a reaction, and you’ll *live*. It’s only a transfusion.
      kernel: Or leave it be, for a bit. Let it clot. It says “don’t use this for anything that matters,” so *don’t*, till it’s done healing. There’s no shame in a scab. It’s only when you pick at them.
      nix: Or make a deal. A *proper* one. Leave the Count to run it, he’s brilliant at it. But he’s got to say out loud what he needs, every time, before he touches it. And he’s got to be *asked in*.
      count: I’d… like to be asked in.
      !license
      * {B} writes it down in red. Then he thinks, and goes over it again in blue.`),
    beat('t.end', 'Go home. Mind how you go', ['commons', 4, 6], { r: 14, cast: { pim: [1.6, -0.6], ida: [-2, -2.4], sangfroid: [3.4, -2.4], notcount: [4.8, -1.4], clod: [-3.6, -1.4] } }, `
      !music title
      !hour 18.6
      pim: “This is how it works! Here’s all of it! If you can see how to make it better, *do!*” I said it four hundred times! I’ve got no *voice!*
      ida: They came back up the hill in ones and twos, all last night. I’ve been putting out cups.
      ida: How many of you is it, for supper?
      quant: *Four!* And me!
      kernel: That’s right.
      pim: {B}, the mug man’s here, and there’s forty letters, and somebody wants just a quick—
      ? “No.” | “Not today, thank you.” | “Kernel?”
      1) pim: …*Really?* Can you *do* that?
      2) ida: Well, now. Listen to *that*.
      3) kernel: I’ve got them here. I’ve done thirty. I’ve told them all to mind how they go.
      * There’s still some light. He goes and sits down on the hill with the others. Somebody’s got bread, and somebody’s got cheese, and Nix, very cautiously, has some garlic.
      * After a while he gets out his brush. He doesn’t have to. There’s a bit of blue that wants to go next to a bit of yellow, that’s all, and nobody’s asked him for it.
      * It’s got red in the sky, this time. It’s a good red. It’s only the sun.
      !credits`),
  ] },
];
/** What each answer comes to: the ending's own page. */
export const LICENSES = [
  { id: 'transfusion', name: 'The Transfusion', by: 'as Patch would have it', short: 'Open it up. Match, then mix.', text: 'There were reactions. The first outside patch came from a goatherd, and it was a comma, and it broke everything west of the river. The second was from somebody aged twelve, and it was the best thing in there. They matched each one, and went slowly, and turned down a great many, with a kind note and a biscuit. In a year there were nine hundred kinds of hand in it, and it had got a bit slower, and a good deal harder to kill. Patch only gives on alternate Thursdays now, and there’s a sign on the surgery door that says SHUT. People come from miles around to look at it.' },
  { id: 'clot', name: 'The Clot', by: 'as Kernel would have it', short: 'Leave it be till it’s healed.', text: 'They put the lid on, and wrote the number on the lid, and it began with a nought. “Not yet,” said the sign, “but thank you.” It was the bravest thing that anybody had done with a sourcery in years. The whole Edge went home and had a bath. Now and then somebody came to lean on the gate and ask if it was ready, and Kernel would say no, it wasn’t, and had they had their tea? It healed. It took as long as it took. When it did come out it had a one on the front, and it was quite boring, and it never lost anybody anything again.' },
  { id: 'pact', name: 'The Blood Pact', by: 'as Nix would have it', short: 'The Count keeps it, but has to ask.', text: '“This spell needs: one pen, one candle, and to look in your cupboard,” it’d say. “May I?” And you could say no to the cupboard. That was all there was to it. The Count turned out to be the best housekeeper that there’d ever been, once it had to knock. It comes to supper at Readme on the last Friday of the month. It’s got its own cup. It counts everybody in, and it counts everybody out, and if the numbers don’t match, it puts its cape on and goes and *looks* for you.' },
];
