// FLIPWORDS — The Backwards Word Hunt (terminal version)
// Run: node main.ts   (Node 22+; no dependencies, no network)
// Rules: build words of 3+ letters from the rack. A word whose reverse is
// also a word scores x2 (FLIP). A palindrome scores x3. Using every tile
// in one word scores +50. 3 racks, 60 seconds each (checked per guess).
// Commands: type a word + Enter | "next" skips the rack | "quit" ends.

import * as readline from "node:readline";

const WORDS = "able acid aged also area army atom aunt auto away baby back bail bait bake bald ball band bank bare bark barn base bath bats bead beam bean bear beat been beer bell belt bend bent best beta bets bias bike bill bird bite blew blog blow blue boat body boil bold bolt bond bone book boot bore born boss both bowl bulk bull burn bush busy butt cafe cage cake calm came camp cane cape card care carp cart case cash cast cats cave cell cent chap char chat cheap check chess chest chin chip chop cite city clad claim class clay clean clear clerk click cliff climb clip clock close cloth cloud club clue coal coast coat code coil coin cold colt comb come cone cook cool cope copy cord core corn cost crew crib crop cross crow cube cups curb cure curl cute dale dare dark darn dart data date dawn days dead deal dean dear debt deck deed deem deep deer dell demo dent desk dial dice died diet dig dine ding dirt dish disk dive dock does dogs doll dome done door dose dots dove down drag draw drew drip drop drum dual duck dude dull dump dust duty each earn ears ease east easy eats edge edit else emit epic eras evil exam exit face fact fade fail fair fall fame fans fare farm fast fate fear feat feed feel feet fell felt fern file fill film find fine fire firm fish fist fits five flag flat fled flee flew flex flip flow foam foil fold folk fond food fool foot ford form fort foul four free frog from fuel full fund funk gain gala game gap gas gate gave gear gems germ gift girl give glad glam glass glow glue goal goat goes gold golf gone good grab gram gray grid grin grit grow guard guess guest guide half hall halt hand hang hard harm harp harsh hart hats have hawk haze head heal heap hear heat heel held hell helm help herb herd here hero hers hide high hike hill hint hire hist hits hive hold hole holy home hone hood hook hoop hope horn hose host hour howl huge hull hunt hurt hush hut icon idea idle inch into iron item its jazz jeans jerk jest jets join joke joy jump june junk just keen keep kept kick kids kill kind king kiss kite knee knew knit knot know lace lack lady laid lake lamb lamp land lane laps large last late lava lawn laws lazy lead leaf leak lean leap learn lease least leave left legs lend lens lent less lets liar lick life lift like limb lime limit line link lion lips list live load loan lock loft log lone long look loom loop loot lord lose loss lost lots loud love low luck lump lung lure lush lust lute made maid mail main make male mall malt mane many maps mare mark mars mash mask mass mast mate math maze meal mean meat meet melt memo mend menu mere mesh mess metal meter mice mild mile milk mill mind mine mint mist mite mitt mix mode mold mole monk mood moon moor more moss most moth move much mule muse mush music must mute nail name naps navy near neat neck need nest nets news next nice nick nine node none noon norm nose note noun odds off oil old once one only open oral oven over owed own pace pack pact page paid pain pair pale palm pan pane pants paper park part pass past path peak pear peas peck peel peer pen pets pick pile pin pine ping pink pins pint pipe plan play plea plot plug plum plus poem poet point pole poll pond pool poor pope pore pork port pose post pots pour pray prep prey price pride prime print prior prize pro probe prom prone proof props prose proud prove pull pulp pulse pump pure push puts race rack radar raft rage raid rail rain raise rally ram ramp ran ranch range rank rant rap rare rate rats raw rays read real rear reap red reed reef reel refer reform refuse regal region reign rein relax relay rent repair repay repel rest rice rich rid ride rig rim ring riot ripe rise risk rival road roam roar roast robe rock rode role roll roof room root rope rose ross rot rough round route row royal rub rude rug rule run rung rush rust ruth sacred sad safe saga said sail sake sale salt same sand sane sang sank sap sat save saw say scale scan scar scare scene scent scheme school scope score scout scrap screw sea seal seam search season seat second secret see seed seek seem seen seep sees self sell send sense sent set sets seven sew sex shade shaft shake shall shame shape share shark sharp shed sheep sheet shelf shell shift shin ship shirt shock shoe shop shore short shot should show shut shy sick side sigh sign silk sill silly silver sim sin since sing sink sir sit site six size ski skid skin slab slam slap sled sleek sleep slice slid slide slim slip slot slow slug small smart smash smell smile smoke snack snake snap snow so soap soar sock soda sofa soft soil sold sole solid solve some son song soon sore sort soul soup sour space spare spark speak spear special speed spell spend sphere spice spill spin spine spirit split spoke spoon sport spot spray spread spring square stab stack staff stage stain stair stake stale stamp stand star stare start state stay steady steal steam steel steep steer stem step stern stew stick stiff still sting stock stone stood stool stop store storm story stove strap straw stray stream street stress stretch strict stride strike string strip stroke strong stuck student studio study stuff style such sudden sue suffer sugar suit sum sun sung sunk super sure surf surge survey survive swap sway swear sweat sweep sweet swell swept swim swing switch symbol table tack tail take tale talk tall tame tank tap tape tar target task taste tax tea teach team tear tech teen tell ten tend tent term test text than thank that thaw theater their them theme then theory there these they thick thief thing think third this thorn those though thought thread threat three threw thrill throat through throw thumb thus ticket tide tie tier ties tiger tight tile till tilt time tin tiny tip tire title toad toast today toe told toll tomb tone tong took tool tooth top tore torn toss total touch tough tour toward towel tower town toy trace track trade trail train trait tramp trap travel tray tread treat tree trek trend trial tribe trick tried tries trim trio trip troop tropic trouble truck true truly trump trunk trust truth try tube tuck tune turf turn tutor twice twin two type ugly undo unit until upon upper upset urban urge used user usual vague vain valid valley value van various vary vast vegetable vehicle vendor verb verdict verse very vessel vest vet via vice video view village vine vintage vinyl viola violet violin virtual virus visa vision visit visual vital vivid vocal voice void volcano vote vowel voyage wage wait wake walk wall wand want war ward warm warn warp was wash waste watch water wave wax way weak wealth weapon wear weave web wed weed week weep weigh weird welcome well went were west wet what wheat wheel when where which while whip whirl white who whole whom whose why wide wife wild will win wind wine wing wink wipe wire wisdom wise wish with wolf woman wonder wood wool word wore work world worm worn worry worth would wound wrap wrist write wrong yard yarn year yell yellow yes yet yield yoga you young your youth zero zone zoom";
const DICT: Set<string> = new Set(WORDS.split(" "));
["draw","ward","loop","pool","star","rats","stop","pots","tops","post","spot","step","pets","pest","live","evil","veil","vile","team","meat","mate","tame","time","mite","item","emit","deer","reed","lees","seel","level","radar","civic","kayak","refer","reviver","deed","noon","peep","toot","stats","tenet","drawer","reward","straw","warts","sleeps","speels","diaper","repaid","deliver","reviled","stressed","desserts"].forEach

const RACKS: string[][] = [
  ["S","T","A","R","P","O","O","L","E","D","W"],
  ["L","I","V","E","T","E","A","M","S","O","N"],
  ["R","A","D","A","R","L","E","V","E","L","S"],
];

function fits(word: string, rack: string[]): boolean {
  const need: Record<string, number> = {};
  for (const c of word) need[c] = (need[c] || 0) + 1;
  const have: Record<string, number> = {};
  for (const c of rack) have[c.toLowerCase()] = (have[c.toLowerCase()] || 0) + 1;
  return Object.keys(need).every((c) => (have[c] || 0) >= need[c]);
}

let score = 0;
let flips = 0;
let pals = 0;
let foundCount = 0;
let bestWord = "";
let bestPts = 0;

console.log("FLIPWORDS — The Backwards Word Hunt");
console.log("Make words from the rack. Reverse-is-a-word = x2. Palindrome = x3. Full rack = +50.");
console.log('Type a word, "next" to skip a rack, "quit" to stop.\n');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
let rackIdx = 0;
let found = new Set<string>();
let rackStart = Date.now();

function promptRack(): void {
  if (rackIdx >= RACKS.length) { finish(); return; }
  found = new Set<string>();
  rackStart = Date.now();
  console.log("Rack " + (rackIdx + 1) + "/3:  " + RACKS[rackIdx].join(" ") + "   (60s)");
  rl.setPrompt("word> ");
  rl.prompt();
}

function recapRack(): void {
  if (found.size === 0) { console.log("No words found on this rack."); return; }
  console.log("Rack recap: " + [...found].map((w) => w.toUpperCase()).join(", "));
}

function finish(): void {
  console.log("\nGame over. Final score: " + score + "  (" + foundCount + " words, " + flips + " flips, " + pals + " palindromes)");
  if (bestWord) console.log("Best word: " + bestWord.toUpperCase() + " (" + bestPts + " pts)");
  rl.close();
}

rl.on("line", (line: string) => {
  const word = line.trim().toLowerCase();
  if (word === "quit") { finish(); return; }
  if (word === "next") { recapRack(); rackIdx++; promptRack(); return; }
  if (Date.now() - rackStart > 60000) { console.log("Time up for this rack!"); recapRack(); rackIdx++; promptRack(); return; }
  if (word.length < 3) { console.log("Too short — 3 letters or more."); rl.prompt(); return; }
  if (found.has(word)) { console.log("Already found."); rl.prompt(); return; }
  if (!fits(word, RACKS[rackIdx])) { console.log("Those letters are not in the rack."); rl.prompt(); return; }
  if (!DICT.has(word)) { console.log(word.toUpperCase() + " is not in our word list."); rl.prompt(); return; }
  const rev = word.split("").reverse().join("");
  let pts = word.length * word.length;
  if (rev === word) { pts *= 3; pals++; console.log("PALINDROME! " + word.toUpperCase() + " x3 = " + pts + " pts"); }
  else if (DICT.has(rev)) { pts *= 2; flips++; console.log("FLIP! " + word.toUpperCase() + " <-> " + rev.toUpperCase() + " x2 = " + pts + " pts"); }
  else console.log("OK " + word.toUpperCase() + " = " + pts + " pts");
  if (word.length === RACKS[rackIdx].length) { pts += 50; console.log("FULL RACK +50!"); }
  if (pts > bestPts) { bestPts = pts; bestWord = word; }
  score += pts; foundCount++; found.add(word);
  console.log("Score: " + score);
  rl.prompt();
});

rl.on("close", () => process.exit(0));
promptRack();
