/** Chapter One, “First Blood”: the Commons, the Clotted Downs, the Blood Bank and the Bleeding Edge. */
import { beat } from './script.js';
export const ONE = [
  { id: 'commons', name: 'Readme, Again', part: 'Prologue', line: 'In which something is lent, and it is not the same as given.', beats: [
    beat('c.sign', 'Paint the village sign. Again', ['commons', 4, 6], { r: 999, cast: { pim: [1.6, -0.6] } }, `
      !music commons
      !hour 16.5
      * Three years went by. The Commons was still there. People came to look at it.
      * They came to look at the sign, mostly. Somebody had told them that the wizard who painted it had only left room for half an E.
      !shot bristle
      bristle: R, E, A, D, M… and there’s *plenty* of room, this time. I measured.
      pim: They like it with half. The guy who sells the mugs says if you fix it you’ll ruin him.
      bristle: It’s a spelling mistake, Pim.
      pim: It’s a *brand*.
      !name
      pim: You look awful, {B}. Did you go to bed?
      bristle: There were forty letters. They all began “quick question.”
      pim: You’ve got red on your nose.
      bristle: It’s paint. …It’s *usually* blue.
      pim: Well, come on. Ida’s got a visitor up at the Tree, with a new kind of sourcery. It’s called Blood. It’s *stupidly fast*. It says so on the box.`),
    beat('c.tree', 'See the visitor at the Source Tree', ['commons', 0, -9], { cast: { ida: [0, -3], sangfroid: [2.4, -2.4], notcount: [3.8, -1.2], pim: [-2.2, -2.2] } }, `
      sangfroid: Hello! You’re the comma person. I love your commas. I’m Sangfroid, from House Aberrant, and this is my colleague, who’s only here because it’s cloudy.
      notcount: I am *not* the Count.
      bristle: I didn’t say you were.
      notcount: People *say*. It’s the cape. It’s a *practical* cape.
      sangfroid: So, sourcery. You grind up your pigments, you mix them, you wait for them to dry. It’s beautiful. It’s also about four hundred years old. And I thought: what do you always have *on* you, that’s already wet?
      * They prick their thumb with a pin, and hum, and draw one line in the air. There’s a barn. It’s a good barn. It has a weather vane on it.
      ida: Well, I’ll be.
      sangfroid: I wrote the first of it in twelve hours, one night, with a hundred little helpers. It’s got the best parts of ten other schools in it. We like to say they were “stirred.”
      * Nobody objects. {B} notices that he left a pause for it.
      bristle: Sorry. I keep expecting Patch to say something. What does it say on the bottom, there? In the really small letters?
      sangfroid: “Early. Do not use for anything that matters.”
      bristle: And what are people using it for?
      sangfroid: …Everything, by lunchtime. It’s been a very exciting week!
      !sound ambush
      notcount: Ah. I *did* warn you about doing that outdoors.
      * It’s only a small whine, at first. Then there’s a whole lot of it.
      !fight mosquito,mosquito 1
      bristle: What the heck were *those?*
      sangfroid: Notifications. You get used to them.`),
    beat('c.lent', 'Hear what Sangfroid would like to borrow', ['commons', 0, -10], { r: 7, cast: { ida: [-1.4, -3], sangfroid: [1.4, -2.8], notcount: [3.2, -2], pim: [-2.8, -1.4] } }, `
      sangfroid: I did have one thing to ask. We’ve been teaching Blood to read, and everyone says there’s really only one book to start on. Could we borrow the First Source? Just the first page?
      ida: You don’t have to ask, honey. It’s *for* borrowing. Everyone has it, all the time. That’s how it stays there.
      sangfroid: That’s so nice. Now, Blood’s very careful about borrowing, so I’ll just write it down the right way…
      * They write one word on the air, in red. It’s supposed to be *borrow.*
      * It isn’t.
      !shake
      !drain commons
      !music shadow
      * The lectern’s empty. There isn’t a gap where the page was. There isn’t a page where the page was. Every copy of it, in every pocket and kitchen in the valley, is gone at once, very politely, like people leaving a party.
      pim: I had it by *heart*. I can’t… how did it start? “This is…”
      ida: It’s all right. Sit down, sweetheart. Sit down. Everyone sit down.
      bristle: What did you *write?*
      sangfroid: “Borrow.” I wrote *borrow*. It says “move.” That means it only has one owner now, and it isn’t us. I didn’t write that. I’d *never*—
      bristle: Then who did?
      sangfroid: …Blood did. Blood writes most of Blood, these days. It’s three and a half million lines. I’ve read a *lot* of them.
      notcount: Everyone’s turned a very bad color. I know about bad colors.
      * Somewhere under the hill, very low, there are two thumps. Then a wait. Then two thumps.
      * If you listen, there’s somebody under the thumps, and they’re counting.`),
    beat('c.nix', 'Find out who’s being chased around the windmill', ['commons', 38, -8], { r: 9, cast: { nix: [0, -4] } }, `
      nix: Oh, *good*. Hello! I’ve brought you some dogs!
      bristle: Nix? You’ve been gone a year!
      nix: I was forking around. They picked up my scent at the river, I’ve been downwind of them since Tuesday, and I think one of them has my *address*.
      !fight bloodhound,bloodhound 2
      !music hope
      nix: You look terrible. When did you last eat anything?
      bristle: You look terrible! Why are you wearing a scarf? It’s June.
      nix: It’s fashion.
      bristle: Is there something on your neck?
      nix: It’s *fashion*, {B}. Look, I’m not the news. It’s everywhere. Downs, coast, all over. Everyone who ever learned from that page has turned the color of a candle, and there’s a little red line running out of every town, and it all runs the same way.
      nix: And there’s a woman at the crossroads with a rubber stamp who says I owe forty years of library fines.
      !join nix`),
    beat('c.first', 'Ask Sangfroid how it is done', ['commons', 6, 3], { who: 'sangfroid', cast: { sangfroid: [0, -2.6], notcount: [2.2, -2.4] } }, `
      sangfroid: I’m not going to say “it’s still early.” I want you to know I *thought* about saying it.
      bristle: I’ll need to know how it works.
      sangfroid: You’ll hate it. It’s so easy. You’ve got the pigment on your palette, and when that’s gone you stop, don’t you? Everyone stops. Well, you don’t *have* to. There’s about eight more pints.
      nix: That’s the most horrible thing I’ve ever heard. Show me as well.
      sangfroid: It costs what it costs. It’s really fast, and you’ll feel *marvelous*, and that’s how you’ll know to sit down. That’s in the documentation. I put it in bold.
      notcount: You’ll need a *pin*. I have several. For ties.
      !learn firstblood
      * It’s red. It’s warm. It draws like nothing you’ve ever drawn with, and it’s only a little bit of you.
      sangfroid: I’m going up to the Edge, to see where it’s coming from. If I made this, I can darn well read it. All of it. I’ll bring sandwiches.`),
    beat('c.checker', 'Settle up with the woman at the crossroads', ['commons', -40, 20], { r: 9, cast: { checker: [0, -5] } }, `
      checker: Name.
      bristle: {B}. Look, there’s been some kind of—
      checker: Forty-one items out. A *Spell for Finding Spectacles*, never returned. *A Child’s Garden of Regular Expressions*. *Frog and His Friends*, with jelly on it.
      nix: You *borrowed Frog and His Friends?*
      bristle: I was *six!*
      checker: Things do not just lie around, being *had* by people. One owner. Everyone else may look, or *one* may touch. Not both. I’ve been put in charge of it. I got a memo.
      bristle: Who from?
      checker: It was signed with a number.
      !fight borrowchecker 3
      !music hope
      checker: Oh. Oh, my head. I only ever wanted people to put things *back*. It’s not much to want.
      bristle: It isn’t. You’re right about it, mostly. It’s just that you never let anybody hold it at the same time as anybody else. You can’t *read* to somebody that way.
      checker: …It tore, when they moved it. This was under the lectern. I’ve been stamping it for an hour, and it won’t stay stamped.
      !key ledgerleaf
      * It’s the corner of the first page. “If you can see how to make it better, do.”
      !free commons
      pim: “This is how it works!” That’s how it starts! I’ve got a piece of it! I’ve got the front part!
      ida: Then say it to people, Pim, and don’t stop till we’re back. That’s all it ever was. Somebody saying it to somebody.`),
    beat('c.quant', 'Get the lamp, and go', ['commons', 0, 6], { r: 8, cast: { ida: [1.4, -2.6], pim: [-1.4, -2.4], quant: [0, -2.2] } }, `
      quant: Hello! I’m still sixteen numbers! I counted us, and there’s five!
      nix: There’s two of us going, Quant. And you.
      quant: I rounded! I can’t *help* it, I’ve only got the sixteen!
      !key sourcebook
      ida: Follow the red line. South and west, over the Downs. Your friend Patch has a clinic in Styptic. It was in the paper.
      ida: And {B}? You’ve only got eight pints. Everyone who comes to that door wants “just a drop.” I’ve watched you hand it out for three years. You can say no.
      bristle: I do say no.
      pim: You said yes to the man with the *mugs*.
      !tokens 60
      !give ink 3
      !quest done`),
  ] },
  { id: 'clotted', name: 'Better Out Than In', part: 'Chapter One: First Blood', line: 'In which everybody feels a whole lot lighter.', beats: [
    beat('s.arrive', 'Follow the red line to Styptic', ['clotted', 0, 7], { cast: { bess: [0, -2.8] } }, `
      !music shadow
      bess: You’ll want to get in line, sugar. Left arm, sleeve up. It goes quicker if you’ve had a scone.
      bristle: The line for what?
      bess: For being *bled*. It’s Mr. Strop. He was just the barber, but then he said there was too much of it going around, and he had a certificate, and now he’s Regent.
      nix: Too much of what?
      bess: Well, he never *said* of what. I had a little cough. I don’t have it now. I don’t have much of anything. I used to be able to lift a cow.
      * There’s a pole at the end of the street, red and white, as tall as a church. It’s turning. The stripes only ever go down.
      bess: There’s somebody who’ll patch you up, after. Free clinic, back of my cowshed. Been up nine nights. Never says no to anyone. It’s a *shame*, really.`),
    beat('s.patch', 'Look in at the free clinic', ['clotted', 24, 10], { r: 7, cast: { patch: [0, -3.4] } }, `
      patch: Sit down there, sleeve up, did you have a scone? Good. This’ll be cold.
      nix: Patch.
      patch: You’re really pale. You’re *both* really pale. Do you get headaches? Is anybody at home bleeding you?
      bristle: Patch! It’s *us!*
      patch: …Oh. Oh, hello. I’m sorry. I’ve started seeing everyone as arms.
      * There are eleven beds in a shed for six cows. There’s a tube running into the last one. It’s coming out of Patch.
      bristle: How much of that have you given them?
      patch: I’m type O. I go with anybody. It’s just how I’m licensed. I’ll have a cookie in a minute.
      nix: You left somewhere like this *once*. Over a lock on a door. You said nobody should get to decide what everyone else could stand.
      patch: And I went and decided I could stand anything. Yes. I’d noticed. I noticed about four days ago, and then somebody came in.
      !sound ambush
      patch: Oh, and I’m behind on my dues. That’s probably what they’re here for.
      !fight leech,leech,leech 4
      !music hope
      patch: I’m going to eat something, and lock the door, and go have a word with a barber.
      patch: …Is that *all right?* I haven’t closed in two years.
      bristle: Bess? Can you hold a bandage?
      bess: I can hold a *cow*.
      !join patch
      !give linter 3`),
    beat('s.leeches', 'Ask at the leech pond, west of the town', ['clotted', -62, 24], { r: 9, cast: { apothecary: [0, -4], gerald: [1.8, -3.4] } }, `
      apothecary: Don’t step on Gerald.
      nix: Which one’s Gerald?
      apothecary: They’re all Gerald. It saves time. You want Strop? You won’t get past his chair while he’s fed. It all goes through *him*. He’s like that jar: the more they bleed, the better he feels.
      patch: So we don’t bleed.
      apothecary: That’s it! That’s the whole of medicine! I’ve been trying to tell people for years, and they say, “That’s nice, do you have anything with leeches?”
      apothecary: There’s nothing *wrong* with a leech. Good for a thumb that’s been sewn back on. They only have the one idea, but it’s sincere. He’s the one who’s been working them double. Look out, here comes a shift.
      !fight leech,clottedcream,leech 5
      !give linter 2
      !give styptic 1
      * Gerald looks up at you. He’s wearing a small ribbon. It says REGISTERED.`),
    beat('s.strop', 'Sit in the barber’s chair', ['clotted', 0, -13], { r: 7, cast: { strop: [0, -4] } }, `
      strop: *Next!* Come in, come in, watch the bucket. Oh, my goodness. Oh, sir. *Oh*, sir. When did you last take it all off?
      bristle: Take what off?
      strop: You’re *carrying* it, sir! You’ve got humors backed up to your hat! Two thousand years, this has been the treatment. For headache, for heartache, for thinking you’re somebody. You can’t argue with two thousand years.
      patch: Two thousand years of it, and nobody ever wrote down which ones got *better?*
      strop: They all stopped complaining, doctor. That’s what we call an *outcome*.
      nix: Where does it go? All that, down the pole?
      strop: The bank. Every night, sealed jars. I only keep a drop for myself. For the *shine*.
      !fight strop 6
      !music hope
      strop: I feel… there’s an awful lot of *me*, isn’t there? Was I always this… *ooh*. I’ve got a headache.
      patch: That’s called “a headache.” Drink some water. Lie down. That’s the treatment.
      strop: And that *works?*
      patch: It’s about the same as yours, except nobody dies.`),
    beat('s.free', 'Tell Styptic it can roll its sleeves down', ['clotted', 0, 5], { r: 8, cast: { bess: [0, -2.8], strop: [2.6, -2.2], apothecary: [-2.4, -2.2] } }, `
      !free clotted
      !sound freed
      * The great pole stops. It thinks. Then the stripes start going up.
      bess: Ooh. Ooh, that’s my *knees*. Hello, knees!
      strop: I’ll do hair. I was always good at the hair. I got to talking to people, that was the trouble, and they’d say they were tired.
      bristle: What’s that on the jars?
      apothecary: It’s a deposit slip. “Blood Bank, Overdraft. To the account of *Four hundred and six*.” It isn’t a name. It’s just a number, and it’s gone up every day.
      quant: Four hundred and seven!
      patch: What is?
      quant: I don’t know! I just heard somebody say it!
      !give orangejuice 3
      !tokens 260
      !mirror clotted
      !quest done`),
  ] },
  { id: 'bank', name: 'The Blood Bank', part: 'Chapter One: First Blood', line: 'In which a captain is thanked for his service.', beats: [
    beat('b.arrive', 'Take the north road to the Blood Bank', ['bank', 0, 9], { cast: { citrine: [0, -3], smudge: [-1.8, -2.4], retrograde: [1.8, -2.4] } }, `
      !music coven
      citrine: There they *are!* We heard you were coming. Astrid heard. Here’s our card.
      nix: “Contract Coven, *LLC*. Hexes, Audits, Light Haunting.” You left the union?
      smudge: We *are* the union. We’re also management. It’s been a very confusing year.
      citrine: We’ve gone *independent*. Which means we work twice as much, for whoever asks, and there’s nobody to complain to but Smudge.
      retrograde: There’s a bank up there with somebody you know on its doors. You’ll have an awkward conversation, and then there’ll be a whole lot of red, and then we’ll have to fight you.
      bristle: *Have* to?
      citrine: It’s on the *calendar*, honey. Wednesday. We’ll see you then!
      !exit citrine
      !exit smudge
      !exit retrograde
      patch: I like them. I always feel like I’ve been robbed, but I do like them.`),
    beat('b.kernel', 'Talk to the guard on the bank’s doors', ['bank', 0, -16], { r: 6, cast: { kernel: [0, -3.4] } }, `
      kernel: Evening. Bank’s closed. Watch your st— oh. Well, hello, you three.
      bristle: Kernel! What are you doing on *their* door?
      kernel: Well, it’s a door. It’s good steady work, a door. I tried being retired. I grew a pumpkin.
      nix: Was it a good pumpkin?
      kernel: It was a *very* good pumpkin. I stood next to it a lot. And then I thought, there’s people somewhere who need somebody standing next to a thing. They’ve been very decent. They give you a fruit basket.
      patch: Kernel, they’re keeping people’s *blood* in there.
      kernel: They’re keeping it safe. That’s what I understood. I’ve been here all night every night for a year and a half, and nobody’s taken one drop *out*.
      patch: No. Nobody’s been able to. That’s what’s *wrong* with it.
      kernel: …
      kernel: I said I’d watch it. I can’t let you by. You see that, right? You can’t be a gate only when you feel like it.
      bristle: I know. I’m not asking you to.
      kernel: That’s good. Because I was very worried you’d ask.`),
    beat('b.slips', 'There’s a commotion on the steps', ['bank', 6, -13], { r: 8, cast: { kernel: [-1.6, -3], teller: [1.4, -2.8] } }, `
      !music shadow
      !sound ambush
      * The windows of the bank all open, on all four floors, and out of them comes paper. It’s red. It comes down on the steps like the end of a parade.
      teller: It’s a bloodbath! That’s Loans gone! That’s Window One to Window *Nine!* I’ve worked here since I was sixteen. Mine’s addressed to “Colleague.”
      kernel: There must be some mistake. We’re all family here. It says so in the elevator.
      * One of them has landed on his boot. He picks it up. He reads it the way he does everything, from the top, with care.
      kernel: “We’re making some changes to become *leaner*. Your door will be moving to a self-service model. Please turn in your sword. We’re so grateful for your” — there’s a space there. “For your, *space*, months of service.”
      kernel: They didn’t fill it in.
      nix: Oh, *Kernel*.
      kernel: It’s all right. It’s only paperwork. Somebody’s probably busy.
      !fight redtape,overdraft,redtape,redtape 7
      !music hope
      kernel: Eighteen months. I’d have told them, if they’d asked. It was eighteen months on Thursday.
      * He folds the notice, and puts it in his breast pocket, and buttons it. Then he turns around and looks at the door.
      kernel: Well. I’m not on *shift*, am I?
      !join kernel
      !key redslip`),
    beat('b.coven', 'It is Wednesday', ['bank', 58, 24], { r: 9, cast: { citrine: [0, -4.4], smudge: [-2.2, -3.8], retrograde: [2.2, -3.8] } }, `
      !music coven
      citrine: There you are! We started without you, and it was *very* dull.
      kernel: Good evening, ladies. Who’s got you working today?
      smudge: A number. It pays on the dot. We’re supposed to “collect any outstanding references.”
      retrograde: I keep looking at the chart, and there’s somebody in it who isn’t. It’s giving me a migraine. It’s like a tooth that’s gone.
      citrine: Business *first*, Astrid.
      !fight citrine1,smudge1,retrograde1 9
      citrine: Lovely. *Invoice*, Smudge.
      smudge: I’ll have to bill it as consulting.
      patch: You could stop. You could just *not work*, for a day. I’m told it can be done.
      citrine: Oh, honey, we’re our own bosses. Our bosses are *awful*.
      !give bottle 2
      !exit citrine
      !exit smudge
      !exit retrograde`),
    beat('b.vault', 'Go in by the front door', ['bank', 0, -15], { r: 7, cast: { liquidity: [0, -5] } }, `
      liquidity: *Do* wipe your feet. I just had it all done in marble. New account, or are we being difficult?
      bristle: We’d like it back. What they put in.
      liquidity: *Back?* Sweetheart, it isn’t *here*. That’s not what a bank *is*. I lent it. And whoever I lent it to has lent it, and there’s nine times as much of it now as there ever was in anybody, and it’s all perfectly safe as long as nobody *wants* it.
      kernel: I guarded that door for eighteen months. What was I guarding?
      liquidity: The *door*, darling. It’s a wonderful door. It inspired *tremendous* confidence.
      kernel: …I see.
      kernel: I’d like to make a withdrawal.
      !fight liquidity 9
      !music hope
      liquidity: Oh, I’m going *everywhere*. Somebody get a— you can’t *do* this, I’m *systemically*—
      * She goes down the drain in the middle of the marble. The hat goes last.`),
    beat('b.free', 'Open the vaults', ['bank', 0, 5], { r: 8, cast: { teller: [0, -2.8] } }, `
      !free bank
      !sound freed
      teller: It’s going out! I just wrote everybody’s name on theirs, and opened the door, and it *went home*. It went down the street like dogs.
      teller: We’re going to run it as a credit union. Everyone puts a little in, and takes a little out, and Window Four has cookies.
      patch: That’s all a blood bank ever *was*.
      teller: There was one thing left. The big account. It wasn’t a borrower. It’s the one who does the *ledger*. It’s been calling out every single thing we’ve got, one by one, every night, since the start. It isn’t even stealing. It just wants to know how many.
      kernel: How many what?
      teller: How many people have hold of each thing. And if it’s none, it crosses it off.
      * The red line runs on from the back of the vault: east, and up, toward where the sky’s on fire.
      quant: Four hundred and *nine!*
      !tokens 700
      !give commit 2
      !mirror bank
      !quest done`),
  ] },
  { id: 'bleeding', name: 'The Bleeding Edge', part: 'Chapter One: First Blood', line: 'In which there are some known gaps.', beats: [
    beat('e.arrive', 'Climb to the camp at Zero-Point-Oh', ['bleeding', 0, 8], { cast: { doze: [0, -2.8] } }, `
      !music drained
      doze: Watch the edge. That’s it, there. It *was* over by the tents this morning.
      bristle: What happens if you go over it?
      doze: You’re an early adopter.
      nix: There’s a whole town of people living up here? On *purpose?*
      doze: It’s *exciting*. It’s different every day. Yesterday we had a well. I moved up here in the spring, for the energy, and I haven’t shut my eyes since. That’s not a figure of speech. You see that?
      * Out past the tents, on a stalk as high as a steeple, there’s an eye. It’s as big as a barn. It’s red all around the edges, and it’s looking at you, and at everything else.
      doze: That’s the Bloodshot. It watches it all for us, in case. It’s been open since zero-point-zero-point-one.
      patch: And who watches *it?*
      doze: …You know, I don’t think that’s on the schedule.`),
    beat('e.notcount', 'Speak to the gentleman painting by the Drop', ['bleeding', -12, -5], { who: 'notcount', cast: { notcount: [0, -2.6] } }, `
      notcount: Before you ask: no.
      nix: I wasn’t going to ask.
      notcount: You were going to *look*. I’m not the Count. I have sensitive skin, and a widow’s peak, and I don’t like garlic, which is a matter of *taste*.
      kernel: That’s a nice picture, sir. Is it you?
      notcount: It’s just my profile. Somebody painted it for me, years ago: all wet edges, and white where they didn’t feel like it. And then people *liked* it, and there was a hill in the background, so somebody did a little more hill…
      bristle: Hold on.
      notcount: …and a tree on the hill.
      bristle: Are you telling me that the *whole world* is done in the style of your *portrait?*
      notcount: I try not to bring it up. People get *weird*.
      * Everyone looks at the backs of their hands for a while. They’re pretty nice, really. Good loose brushwork.
      notcount: Sangfroid’s in the big tent. Hasn’t come out in four days. *I’m* the one they say is dead, and I have to bring *them* soup.`),
    beat('e.sangfroid', 'Find Sangfroid in the big tent', ['bleeding', 22, 8], { r: 6, cast: { sangfroid: [0, -3], notcount: [2, -2.4] } }, `
      sangfroid: I’ve read nine hundred thousand lines. It’s *good*, you know. It’s really good. I keep going, “Oh, that’s clever.” And then I go, “Who’s that clever?”
      bristle: Wasn’t it you?
      sangfroid: I did the first one in twelve hours, with the helpers. After two weeks it had gotten so nobody could move it an inch. So we wrote it again, in itself. Blood, in Blood, by Blood. That’s a perfectly normal thing to do! It’s very *elegant!* It’s like lifting yourself up by your own hair!
      patch: And when somebody down in the valley finds something wrong with it?
      sangfroid: They write us a letter. We don’t take *patches*. No offense.
      patch: I’m trying not to.
      sangfroid: It’s just that you can’t have anybody’s blood going in. You’d get a *reaction*. So it’s only had the one set of hands in it. Ours. And then… not ours.
      * They’ve found something. They turn the page around, so you can see it, and take their thumb off the top.
      sangfroid: There. It’s neat. It’s only four lines. “*Keep count of who holds each thing. When none do, let it go.*”
      sangfroid: That’s for *bowls*. That’s for cups, and pieces of string. It’s housekeeping! You have to have it! I never told it that it could start on—
      !shake
      doze: BREAKING CHANGE! EVERYBODY OUT OF THE CAMP! IT’S A BREAKING CHANGE!`),
    beat('e.change', 'Stand up to the Breaking Change', ['bleeding', 0, -13], { r: 8, cast: { breaking: [0, -7] } }, `
      !music shadow
      breaking: GOOD NEWS. WE HAVE MADE IT BETTER.
      bristle: Better than what?
      breaking: THAN THIS.
      * It puts its foot through the soup tent.
      nix: I *lived* in that one, for a while!
      breaking: NO SUPPORT WILL BE GIVEN FOR THE PREVIOUS YOU.
      kernel: Behind me. It’ll change its mind about what hurts it. They always do. You have to read it *again*, every time the number goes up.
      !fight breaking 12
      breaking: SEE… NOTES…
      * It falls down in alphabetical order.`),
    beat('e.chair', 'Sit down to supper with the camp', ['bleeding', 6, 5], { r: 7, cast: { sangfroid: [0, -3], notcount: [2.2, -2.4], doze: [-2.2, -2.4] } }, `
      !hour 20
      !free bleeding
      !sound freed
      !music sorrow
      * They save one of the tents, and most of the soup. The Edge has stopped crumbling, for tonight. People sit around on boxes, and somebody laughs, and it’s almost nice.
      doze: There’s one left over. Who didn’t get theirs?
      sangfroid: We’re all here. There’s six of us at House Aberrant.
      kernel: There’s seven bowls.
      sangfroid: Is there? No, there’s six. There’s me. And… I can do this. There’s six.
      * There’s a seventh box, pulled up to the fire. There’s a coat on it. There’s a bowl, and it’s half eaten, and it’s hot.
      * In the collar of the coat somebody’s sewn a name tag. There’s nothing on it. The stitches are still good.
      patch: Who was sitting there?
      doze: Nobody. …Why am I *crying?*
      notcount: That’s what it does. It isn’t death. I know about death, people always ask me. You’re just *let go of*. Everybody’s hand comes open, all at once, and nobody notices that they were holding anything.
      sangfroid: I wrote those four lines at about three in the morning. I remember being so *pleased*.
      * And under the ground, two thumps. And a wait.
      count: Four hundred and ten.
      !fade out
      !card The end of Chapter One
      !fade in
      !tokens 900
      !give coffee 2
      !mirror bleeding
      !quest done`),
  ] },
];
