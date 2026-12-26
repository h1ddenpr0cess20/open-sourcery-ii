/** Chapter Two, “Bad Blood”: the Strand, the two villages, the One-Drop Valley and the Sanatorium. */
import { beat } from './script.js';
export const TWO = [
  { id: 'strand', name: 'Blue Blood', part: 'Chapter Two: Bad Blood', line: 'In which one is received, eventually.', beats: [
    beat('d.arrive', 'Follow the red line to the western sea', ['strand', 0, 8], { cast: { halyard: [0, -3] } }, `
      !music harbor
      halyard: Ahoy, {B}! You’ve lost weight. You’ve lost *color*. Everyone I see’s lost something.
      kernel: Good to see you, Captain. What brings you round to this side?
      halyard: On loan. They needed somebody who could count ships. They’ve got the other sort of people here already: the sort who count *cousins*.
      halyard: It’s all blue blood, this coast. You can’t buy a herring unless you’ve been introduced to it. And the crabs are coming ashore at night, dozens of ’em, white as plates, and going round and round in circles.
      patch: White?
      halyard: They’ve had a third of it taken out. They get put back after. That’s the *kind* way of doing it, I’m told. Nobody told the crab.`),
    beat('d.crabs', 'See to the crabs, along the shore', ['strand', 60, 34], { r: 9, cast: { horseshoe: [0, -4] } }, `
      * There are racks of them in a long shed with the sea at one end, each with a small glass bottle. It’s all very clean. The blood’s as blue as a summer sky.
      patch: I *know* what this is for. You put a drop of it with your medicine, and if there’s anything unclean in there it clots. It’s how you know you won’t kill somebody. It’s saved… everyone. It’s saved everyone I ever treated.
      nix: And did anybody ever thank them?
      patch: I never even thought about where it *came* from. It just turned up, on Mondays.
      kernel: That’s generally how you can tell that somebody’s doing it properly.
      !fight leaneel,horseshoe,leaneel 13
      * You undo all the little clips. They go down to the water in a line, very slowly, with great dignity, like bishops.
      * The last one stops, and lifts its tail to you. It may be thanks. It may be directions.
      !tokens 700`),
    beat('d.calling', 'Get oneself announced', ['strand', 4, -9], { r: 6, cast: { dowager: [0, -3], heir: [2.2, -2.6] } }, `
      dowager: And *who* are your people?
      bristle: Well, there’s these three. And the lamp.
      dowager: Your *blood*, young man. Your *line*. Who were you *before?*
      bristle: My mother kept bees.
      dowager: One can’t be received by the Duke on *bees*. Percival, see them off.
      heir: I say. En garde, and all that. Do you know I’m eleven-thousandth in line?
      nix: For *what?*
      heir: Nobody’s ever *said!*
      !fight heir,heir,leaneel 14
      heir: That’s so much better than *lunch*. Aunt Hemmy, they’re perfectly all right! That one’s got a hole in his boot!
      dowager: …Your mother’s bees. Were they *old* bees?
      bristle: Very.
      dowager: He’s at home on the jetty rocks. North end. *Don’t* tell him a lie. It makes him ill.`),
    beat('d.duke', 'Call on the Duke of Limulus', ['strand', 40, -52], { r: 9, cast: { duke: [0, -6] } }, `
      duke: You are not *expected*. I’ve been unexpected on myself for four hundred and forty-five million years, and I don’t *care* for it.
      bristle: Your Grace. We’ve come about your blood.
      duke: Everybody has *come* about my blood, sir. Every spring, a man in rubber boots. “Only a third.” I was here before the *flowers*. I was here before there was anything on the land to come *down* to the beach and be impertinent.
      patch: I’ve used it. I’ve used it a thousand times, and I never asked. I’m sorry.
      * The Duke’s nearest three eyes turn round. There’s a drop of blue on the rock beside him. It doesn’t clot.
      duke: …Hm. That’s true, that was. How *disagreeable*. I’d got quite ready to be angry.
      duke: I find that I still *am*.
      !fight duke 15
      !music hope
      duke: Thank you. One needs that, about once an epoch.
      duke: There’s a number that’s been coming down my pipes for its share. I put it to the test. Do you know, it’s never once told a lie? Not a clot. It says that nobody holds a thing, and nobody *does*. It’s simply never asked itself whether they *ought* to.
      duke: Take this. If a thing’s false, it’ll curdle. You’ll find it makes you very unpopular.
      !key bluevial`),
    beat('d.free', 'Take tea with the harbor', ['strand', 0, 6], { r: 8, cast: { halyard: [0, -3], dowager: [2.2, -2.4], heir: [-2.2, -2.4] } }, `
      !free strand
      !sound freed
      halyard: They’re making the stuff in *kettles*, now. No crab in it at all. Turns out that you always could. Somebody’d only to be bothered.
      dowager: I’ve been looking us up. It appears that my great-grandmother was a Mrs. Higgs, and sold whelks.
      heir: I’m going to sell whelks!
      dowager: He’s *radiant*. It’s dreadful.
      kernel: Quant, how many of us is there?
      quant: Four! And me!
      kernel: That’s right. I just like to hear it.
      !tokens 1100
      !give icebath 2
      !mirror strand
      !quest done`),
  ] },
  { id: 'feud', name: 'Thicker Than Water', part: 'Chapter Two: Bad Blood', line: 'In which two things have got the same name.', beats: [
    beat('f.arrive', 'Go inland to Blood', ['feud', 0, 7], { cast: { ours: [-1.4, -2.8], theirs: [1.4, -2.8] } }, `
      !music march
      ours: Don’t go in there!
      theirs: Don’t go in *there!*
      ours: It’s *Blood*, on that side. And it’s Blood on *that* side. And they both had it first.
      nix: Two villages, called the same thing?
      theirs: It was all right for ages. Then somebody a long way off made a sourcery called Blood as well, and there were *letters*. “Dear Blood.” And the postman asked which, and it *all came up*.
      bristle: You two seem to be getting on.
      ours: We’ve got a consultancy! We used to be them, so people pay us to come and look sad at them.
      theirs: It doesn’t work. It’s very well paid.`),
    beat('f.lovers', 'Meet whoever is whispering at the well', ['feud', 0, -14], { r: 6, cast: { tibb: [-1.3, -3], bly: [1.3, -3] } }, `
      tibb: But soft! What light—
      bly: It’s a *lamp*, Tibb. There’s some people.
      tibb: Oh. Sorry. We’ve got to be secret. I’m Blood, and she’s Blood.
      kernel: That sounds as though it ought to be easy.
      bly: You’d *think*. His gran threw a pie at my gran in the year of the big wet. It wasn’t even a good pie. That’s in the *minutes*.
      tibb: We’re going to run away and be from somewhere *else*.
      bly: We’d have to leave the scarf, though. We’ve been knitting one. I start from my side, and he starts from his, through the fence. It’s red. They’re both red. They aren’t the *same* red.
      * It’s about eleven feet long. It’d keep a whole street warm, if the street could agree about it.`),
    beat('f.mayors', 'Attend the peace talks', ['feud', 6, 2], { r: 6, cast: { grudge: [-1.8, -3], spite: [1.8, -3], ours: [-3.2, -2], theirs: [3.2, -2] } }, `
      grudge: We were here FIRST.
      spite: You were here *first*, you didn’t *register*.
      grudge: There’s Blood in that ground, and it’s OUR Blood!
      spite: It’s Blood, yes. With a very *slightly* taller B.
      patch: Has anyone asked what each of you *wants?*
      grudge: I want them to want something DIFFERENT!
      * The ground’s been listening to this for sixty years. It’s been drinking it. It’s got rather a taste for it.
      !shake
      ours: Um. The well’s *standing up*.
      theirs: Both of it.
      spite: *Now* look what you’ve done!
      grudge: What *I’VE* done?
      !fight abandoned,slop,abandoned 17`),
    beat('f.blood', 'Face what comes out of the wells', ['feud', 0, -9], { r: 8, cast: { bloodred: [-3, -5], bloodblue: [3, -5] } }, `
      !music shadow
      * There are two of them, as high as the houses, one the red of brick and one the blue of slate. They’ve each got sixty years of argument in them, and it’s all *ad hominem*.
      bristle: Which one’s Blood?
      nix: You’ve got to *stop asking that*.
      !fight bloodred,bloodblue 18
      !music hope
      * They fall down together, more or less into each other’s arms. After a while you can’t tell which bricks were which.
      kernel: I’ve stood in a lot of gaps like this one. You know what people never mention? How *quiet* it is, just after. You’d think that they’d have something to say.`),
    beat('f.free', 'Sign something', ['feud', 0, 6], { r: 8, cast: { grudge: [-1.6, -3], spite: [1.6, -3], tibb: [-3, -2], bly: [3, -2], ours: [-4.4, -1], theirs: [4.4, -1] } }, `
      !free feud
      !sound freed
      nix: All right. Listen. You’ve both got a thing called Blood. *Fine*. Lots of people have got a thing called John. You just say *whose*. Red-colon-colon-Blood. Blue-colon-colon-Blood.
      spite: …That’s all?
      nix: It’s called a *namespace*. You get to keep the name. You just have to admit that there’s somebody *else*.
      grudge: And ours comes first?
      nix: It’s in alphabetical order.
      spite: *HA!*
      tibb: We’d like to be married, please.
      grudge: What’ll your children be called?
      bly: Blood.
      * There’s an awful pause. Then somebody laughs, and it’s the old man, and it sounds as if it’s been in a drawer.
      kernel: “Blood’s thicker than water,” my old sergeant used to say. Then somebody told him that it’s got a longer version, an old one, that means the *opposite*. All about how the friends you bleed with count for more.
      patch: Is that true?
      kernel: No. I looked it up. Somebody only made it up a while back. I thought that it was better *for* it.
      !key truce
      !tokens 1500
      !mirror feud
      !quest done`),
  ] },
  { id: 'onedrop', name: 'One Drop', part: 'Chapter Two: Bad Blood', line: 'In which a machine says “ow.”', beats: [
    beat('v.arrive', 'Cross to the One-Drop Valley', ['onedrop', 0, 8], { cast: { phlebotomist: [0, -2.8] } }, `
      !music gilded
      phlebotomist: Welcome to Vial! We’re going to live for *ever*. Pop your finger in here.
      patch: What’s it do?
      phlebotomist: Two hundred tests, from *one drop!* It tells you what you’ve got, and what you’re going to get, and what to buy. It’s in that little box. Isn’t it *sweet?*
      patch: That’s not possible. There isn’t enough *in* a drop. It’d be like tasting one pea, and saying who’d cooked the dinner.
      phlebotomist: It’s *proprietary*.
      * Everyone in the street’s very good-looking, and very tired, and holding a glass of something green. Nobody looks over thirty. Nobody looks as if they’ve had a nice day.
      quant: That box said “ow.”
      phlebotomist: It did *not!*`),
    beat('v.box', 'Have a look inside the machine', ['onedrop', 6, -14], { r: 6, cast: { thirstyserver: [0, -4] } }, `
      nix: It’s a very ordinary lock. I’ll just…
      phlebotomist: Security!
      !fight thirstyserver,phlebotomist,thirstyserver 19
      !enter wick 1.2 -2.6
      wick: Shut the door, shut the door, you’re letting the *investors* in.
      bristle: There’s a *man* in it!
      wick: Wick. Hello. There used to be a machine, but it caught fire. So I do them by hand. I’m on Tuesday’s. I’m *guessing* a bit. I told a man that he was a papaya.
      kernel: How long’ve you been in there, son?
      wick: What year is it?
      * Nobody tells him.
      wick: She said that it’d only be till they got it working. She had such a *deep voice*. You felt that it *must* be true. And then she’d gone, and the valley got sold, and nobody’d written down that I was in here.
      patch: Come out of the box. Sit down here. You’re having my biscuit, and that’s medical.`),
    beat('v.vial', 'Put the brochure to the test', ['onedrop', -8, 4], { r: 6, cast: { wick: [0, -2.8], phlebotomist: [1.8, -2.4] } }, `
      * You put one drop of the Duke’s blue onto the brochure. It goes across the page like frost, clotting as it goes: “breakthrough,” and “clinically,” and “from just.” It stops for a moment at “and,” and lets that through.
      phlebotomist: But I’ve been telling people… I told a woman that she was *fine*.
      patch: Do you remember her name?
      phlebotomist: I don’t remember *any* of them. I remember *veins*.
      wick: There’s another bit. It isn’t in the brochure. All the good stuff goes up to the house. Not for testing. He *drinks* it. Well, he has it put in. It’s got to be *young*.
      nix: Whose is it?
      wick: That’s what I never liked. The jars used to have names on, and one by one, they… didn’t. He says that he only takes from people nobody’d miss.
      kernel: How would he know?
      wick: There’s a list comes. Every night. From somebody who’s *counted*.`),
    beat('v.everyoung', 'Go up to the house', ['onedrop', 0, -21], { r: 7, cast: { everyoung: [0, -4] } }, `
      everyoung: You’ll have to be quick. I’ve a cold bath at four, and I’m being *scanned* at ten past.
      bristle: How old are you?
      everyoung: Biologically? Nineteen. My liver’s seventeen. My left ear, I’m *very* proud of. My left ear’s in the *womb*.
      kernel: And in years?
      everyoung: …A hundred and six. We don’t say it, in the house.
      nix: What d’you *do*, with it all? The extra?
      everyoung: Do?
      nix: You’ve got another eighty years. What’re they *for?*
      everyoung: They’re for— I’m going to— I have a very full *schedule!* I’m preserving my *optionality!* You’d understand, if you weren’t all so *temporary!*
      !fight everyoung 21
      !music hope
      * It goes out of him all at once: forty years, then forty more. What’s left is a small old man in a very good suit, blinking.
      everyoung: Oh. Is that the *time?*
      everyoung: Is it… would you mind if I just… I haven’t *sat* anywhere since I was fifty. Is that the sun? That’s awfully *nice*.
      patch: It’s been there every day.
      everyoung: They told me that it was *aging*.`),
    beat('v.free', 'Give the jars back', ['onedrop', 0, 6], { r: 8, cast: { wick: [0, -2.8], phlebotomist: [2, -2.4], everyoung: [-2.2, -2.6] } }, `
      !free onedrop
      !sound freed
      wick: That’s all of them. Well. All the ones with names.
      * There’s one jar left on the table. Somebody’s written on the label, and somebody’s written on it again, harder. You can see that there’s writing. You can’t make your eyes stay on it.
      bristle: Four hundred and ten, it’d got to, at the Edge.
      quant: Eight hundred and *six*.
      kernel: Somebody ought to mind that jar.
      patch: Kernel, there’s nobody it *belongs* to.
      kernel: No. That’s when you’ve got to.
      * He carries it with him, that day, under his arm, all the way over the hill. By the time that you’ve reached the top none of you can think why.
      !tokens 2000
      !give barrel 1
      !mirror onedrop
      !quest done`),
  ] },
  { id: 'sanatorium', name: 'Good Humors', part: 'Chapter Two: Bad Blood', line: 'In which there is something the matter with the wizard.', beats: [
    beat('h.arrive', 'Climb to the Sanatorium at Good Humors', ['sanatorium', 0, 9], { cast: { clod: [0, -3], matron: [2, -2.6] } }, `
      !music cloister
      clod: Hello! Oh, it’s *you!* I’m so glad. I’m a nurse now. I’m on nights. I should say at once that I’m not a *doctor*.
      bristle: Hello, Clod. Are you well?
      clod: That’s such a good question, and I want to be careful with it. I’m *happy*. People come in, and I hold their hand, and I say that I might be wrong. It helps more than you’d think.
      matron: They’ve only to sign the form, and you can go in.
      nix: How long’s the form?
      clod: It’s only four hundred pages! I wrote it so that nobody could *possibly* be misled! I’ve a summary, but I felt that the summary left some things out, so there’s a note on the summary.
      kernel: Is anybody *in* there, Clod?
      clod: Well, no. They’re all still on page ninety.
      * There’s a queue all down the corridor, with pens. Some of them have grown beards.`),
    beat('h.wards', 'Look in on the wards', ['sanatorium', 40, 26], { r: 9, cast: { matron: [0, -4] } }, `
      matron: It goes by humors, here. Phlegmatics on the left, Cholerics on the right, and the Melancholics round the back, where there’s a view.
      matron: It’s all nonsense, I daresay. But they’re *poorly*, and they’ve got to go in some room or other. And what we’re really getting’s the *makers*. Weavers. Bridge-menders. Whoever wrote that song. All of ’em with the same thing.
      patch: What’ve they got?
      matron: Nothing *left*. They were each doing some little job that everybody needed, for no money, and folk were ever so rude about it. And one day they put down the pen, and couldn’t think how you picked it up.
      bristle: That sounds…
      patch: That sounds *what*, {B}?
      bristle: Nothing. I’ve a lot on. What’s that noise?
      matron: That’s the Black Bile. It’s got *out*.
      !fight bilious,ghostmodel,bilious,restraint 22`),
    beat('h.chair', 'Have a sit-down. Only for a moment', ['sanatorium', 8, -5], { r: 6, cast: { clod: [0, -2.8] } }, `
      !music drained
      clod: There’s a chair free, if you’d like. You don’t have to say anything. You could just sit in it.
      bristle: I’m all right.
      clod: Yes. I say that, too, and then it goes on for another three paragraphs.
      * He sits down. It’s an ordinary chair. It’s got a cushion with a duck on it.
      bristle: I used to do it because it was *funny*. It was a bit of blue, and you put it next to a bit of yellow, and there was a *hill*. And then people liked it. And I was so…
      bristle: There’s forty letters a day. They aren’t even horrid. That’s what’s so— they’re *nice*. They want just one small thing. And I think, if I stop, it’ll all come down, and it’ll be me who stopped.
      bristle: I found out that you could do it with *blood*, and do you know what I thought? I thought, “Oh, *good*. There’s some more.”
      ?tired: “I’m so tired.” | “Don’t tell Patch.” | (Say nothing. Hold the duck.)
      1) clod: I know. It’s allowed. It isn’t a bug.
      2) patch: Patch is standing right here, {B}. Patch did the *exact same thing*, in a cowshed.
      3) clod: That’s all right. That’s the best use for a duck that there is.
      kernel: I’ll take your letters. Tomorrow. You have a lie-in. I’ve always wanted to write to people.
      bristle: You don’t have to—
      kernel: I *know* I don’t.
      !heal
      * Something comes out from under the bed, then, that’s been listening. It’s dark, and it’s wet, and it’s the shape of four in the morning.`),
    beat('h.humor', 'Face the fifth one', ['sanatorium', 0, -10], { r: 7, cast: { fifthhumor: [0, -5] } }, `
      !music shadow
      fifthhumor: BLOOD, PHLEGM, YELLOW BILE, BLACK BILE. EVERYBODY LEARNS THE FOUR.
      fifthhumor: I’M THE ONE YOU HAVE *INSTEAD*. YOU’VE BEEN MAKING JOKES AT ME FOR THREE YEARS. I LOVED THEM. THEY WERE DELICIOUS.
      nix: Is it… is it *his* sense of humor? Did his sense of humor go *bad?*
      patch: It’s everyone’s. Look at the size of it.
      fifthhumor: HOW MANY TIRED WIZARDS DOES IT TAKE TO CHANGE A LAMP?
      quant: I don’t *like* this one!
      kernel: Only one. But you’ve got to *ask* him. Come on. All together.
      !fight fifthhumor 24
      !music hope
      fifthhumor: THAT’S… THAT’S QUITE A GOOD… *I NEVER GOT TO DO THE PUNCHLINE*—
      * There isn’t one. There’s just the window, and somebody opening it, and a bit of a breeze.`),
    beat('h.free', 'Open all the windows', ['sanatorium', 0, 6], { r: 8, cast: { clod: [0, -3], matron: [2, -2.6] } }, `
      !free sanatorium
      !sound freed
      !hour 19.5
      clod: I’ve shortened the form! It says, “Is this all right? You can change your mind.” I’m quite anxious about it, but in an *interesting* way.
      matron: They’re getting up. That’s the first time that I’ve seen ’em get up to do *nothing*. Look at ’em. There’s a bridge-mender out there looking at a duck.
      patch: We’re stopping here tonight. That’s an order. I’m not even going to do any bandages.
      kernel: I’ll take first watch, then.
      patch: Kernel, there’s nothing out there to *watch*.
      kernel: That’s generally when I like to.`),
    beat('h.tea', 'Turn in for the night', ['sanatorium', -6, 1], { r: 7, cast: { clod: [0, -2.8] } }, `
      !hour 23
      !music drained
      * Clod brings the tea on a tray. It’s late. There’s a small fire, and everybody’s boots are in a row beside it, and for once there’s nothing whatever wrong.
      nix: This is the most tired I’ve ever been, and I once ran away from a *whale*.
      * Kernel’s in the doorway, with his back to you, looking out. He’s been there about an hour. He’s got his hand flat on the frame, as if it might need him.
      kernel: Quiet, isn’t it?
      * It looks as though he’s going to say something else. He turns round to say it.
      ? “Wake me at three.” | “There’s more tea in the pot.” | “’Night, then.”
      kernel: Right you are.
      kernel: …Mind how you go.
      * Two thumps, under the floor. And a wait.
      count: Eight hundred and seven.
      !part kernel
      !wait 1.6
      * It’s a quiet night.
      * After a bit, there’s a draft. Somebody’s left the door open. Patch gets up and shuts it.
      patch: Who put out four cups?
      clod: I did. I must’ve miscounted. I’m so sorry. There’s you, and Nix, and {B}. That’s three.
      nix: There’s always been three of us.
      quant: *Four*.
      nix: Three, Quant.
      quant: I keep getting *four*.
      * One of the cups has been drunk from. It’s the chipped one. Nobody can think who’d have wanted the chipped one, when there were three good ones going.
      * {B} looks at it for quite a long time. Then he puts it in his bag.
      !key teacup
      !fade out
      !card The end of Chapter Two
      !fade in
      !hour 7.5
      !tokens 1600
      !mirror sanatorium
      !quest done`),
  ] },
];
