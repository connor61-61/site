// Word lists for Five Letters. ANSWERS are possible daily words; EXTRA are extra accepted guesses.
// Add more words to either string (space separated). Non-5-letter entries are ignored automatically.
const ANSWERS_RAW = `
about above actor acute adapt admit adopt adult after again agent agree ahead alarm album alert alien align alive allow
alone along alter amber amuse angel anger angle angry ankle apart apple apply arena argue arise armor aroma array arrow
aside asset audio audit avoid awake award aware awful bacon badge badly baker basic basin beach beard beast begin being
belly below bench berry birth black blade blame blank blast blaze bleak blend bless blind blink block bloom blown board
boast bonus boost booth bored bound brain brake brand brass brave bread break breed brick bride brief bring brisk broad
broke brook broom brown brush buddy build built bunch burst cabin cable camel canal candy canoe cargo carry carve catch
cause cease chain chair chalk champ chant chaos charm chart chase cheap cheat check cheek cheer chess chest chick chief
child chill choir chord chunk civic claim clamp clash class clean clear clerk click cliff climb cling clock close cloth
cloud clown coach coast cobra cocoa coral couch cough could count court cover crack craft crane crash crate crawl crazy
cream creek crest crisp cross crowd crown crude crumb crush crust cubic curve cycle daily dairy daisy dance dealt death
debut decay decoy delay delta dense depth derby diary diner dirty disco ditch dizzy dodge dough draft drain drama drank
drawn dread dream dress dried drift drill drink drive drown dwarf eager eagle early earth easel eaten eight elbow elder
elect elite empty enemy enjoy enter entry equal error erupt essay event every exact exile exist extra fable faint fairy
faith false fancy feast fence ferry fetch fever fiber field fiery fifth fifty fight final flame flash fleet flesh float
flock flood floor flour fluid flush flute focus foggy force forge forth forty forum found frame fresh fried frost frown
froze fruit fudge fully funny gauge ghost giant given gland glass gleam glide globe gloom glory glove goose grace grade
grain grand grant grape graph grasp grass grave gravy great greed green greet grief grill grind groan groom gross group
grove growl grown guard guess guest guide guild habit happy harsh haste haunt heart heavy hedge hello hippo hobby honey
honor horse hotel hound house hover human humid humor hurry ideal igloo image index inner input irony ivory jelly jewel
joint joker jolly judge juice juicy jumbo knife knock known label labor lance large laser latch later laugh layer learn
lease least leave ledge lemon level lever light limit linen liver llama lobby local lodge logic loose lover lower loyal
lucky lunar lunch lying magic major maker mango manor maple march marsh match maybe mayor medal media melon mercy merit
merry metal meter might mimic minor minus mirth model moist money month moose moral motor mound mount mouse mouth movie
muddy music naive nasty naval nerve never newly night ninja noble noise north notch novel nurse nutty ocean offer often
olive onion opera orbit order organ other otter ought ounce outer owner oxide paint panel panic paper party pasta paste
patch pause peace peach pearl pedal penny perch phase phone photo piano piece pilot pinch pitch pizza place plain plane
plant plate plaza plead pluck plumb plump point polar porch pouch pound power press price pride prime print prize probe
proof proud prove prune pulse punch pupil puppy purse queen query quest quick quiet quilt quirk quite quota quote radar
radio rainy raise rally ranch range rapid raven reach react ready realm rebel refer reign relax relay renew reply rhyme
rider ridge rifle right rigid rinse ripen risky rival river roast robin robot rocky rodeo rough round route royal rugby
ruler rumor rural rusty saint salad salsa sandy sauce scale scare scarf scene scent scoop scope score scout scrap screw
sense serve seven shade shady shake shall shame shape share shark sharp shave sheep sheet shelf shell shift shine shiny
shirt shock shore short shout shrug sight silly since skate skill skirt skull slate sleep slice slide slope sloth small
smart smell smile smoke snack snake sneak sniff snowy sober solar solid solve sorry sound south space spare spark speak
spear speed spell spend spice spicy spike spine spoon sport spray squad stack staff stage stain stair stake stale stamp
stand stare start state steak steal steam steel steep stick still sting stock stomp stone stool storm story stove straw
strip stuck study stuff style sugar suite sunny super surge swamp swarm sweat sweet swept swift swing sword syrup table
taste teach teeth tempo tenth thank theme there thick thief thing think third thorn those three threw throw thumb tiger
tight timer tired title toast today token tooth topic torch total touch tough towel tower toxic trace track trade trail
train trait treat trend trial tribe trick tried troop trout truck truly trunk trust truth tulip tumor twice twist ultra
uncle under unify union unity until upper upset urban usage usual vague valid value valve vapor vault venue verse video
vigor vinyl viral virus visit vital vivid vocal voice voter wagon waist waste watch water weary weave wedge weird whale
wheat wheel where which while whisk white whole whose widow width witch woman world worry worse worst worth would wound
woven wrath wreck wrist write wrong wrote yacht yearn yeast yield young youth zebra
`;
const EXTRA_RAW = `
abbey abbot abide abode abort abyss acorn acrid adept adieu adobe afoot afoul agape agile aging aglow agony aider aisle
alibi alley allot alloy aloft aloof aloud alpha altar amass amaze amble amend amiss amity ample amply anode antic anvil
aorta apron aptly arbor ardor arson ashen askew atoll attic augur avail avert avian axiom azure badly bagel baggy balmy
banal banjo barge baron basil batch bathe baton batty bawdy bayou beady beefy beget beige belie belle beret berth beset
bevel bicep bigot bilge binge bingo biome birch bison bitty blare bleat bleed bleep blimp bliss bloat blond blood blues
bluff blunt blurb blurt blush bogus booze borax bosom bossy botch bough boule bowel boxer brace braid brawl brawn bread
briar brine brink briny broil brood broth brunt budge buggy bugle bulge bulky bully bumpy bunny burly bushy butch butte
cacao cadet caddy cairn camel cameo candid caper carat caret carol carve caulk cedar cello chafe chaff chard chasm cheap
chime chimp chirp chive choke chore chute cider cigar cinch circa civil clack clang clank clasp cleat cleft clove cluck
clued clump clung coral corny couch coupe coven covet cower crank crass crave craze creak credo creep crepe crept crier
crime crimp croak crock crone crony crook croon cruel crypt cumin cupid curio curly curry curse cutie cyber cynic dandy
datum daunt dealt decal decor deign deity delve demon demur denim depot deter detox deuce devil digit dimly dingo dingy
dirge dishy ditto ditty diver dogma dolly donor donut dopey doubt dowdy dowel downy dowry dozen drawl drone drool droop
dross druid dryer duchy dully dummy dumpy dunce dusky dusty duvet dwell dying earn easel ebony edict edify eerie egret
eject elfin elope elude email embed ember emcee enact endow enema ennui ensue envoy epoch epoxy equip erase erode ester
ethic ethos evade evoke exalt excel exert expel extol exult fable facet fakir fanny farce fatal fatty fault fauna feign
feint fella felon femur feral ferny fetid fetus fewer fiend fiery filet filly filmy filth finch finer first fishy fixer
fizzy fjord flair flake flaky flank flare flask flick flier fling flint flirt flora floss flown fluff fluke flung flunk
foamy focal folly foray forgo forte foyer frail frank fraud freak friar frisk fritz frock frond fully fungi funky furor
furry fussy fuzzy gaffe gaily gamer gamma gamut gassy gaudy gaunt gauze gavel gawky gecko geeky genie genre gipsy girth
glare glaze gnash gnome godly golem golly gonad goner goody gooey goofy gorge gouge gourd gruel gruff grunt guano guava
guile guilt guise gulch gully gumbo gummy guppy gusto gusty gypsy hairy halve handy hardy harem harpy harry hasty hatch
hater haven havoc hazel heady heath heave hefty heist helix hence heron hilly hinge hippy hitch hoard hoist holly homer
horde horny hotly humus hunch hunky husky hutch hydro hyena hymen hyper icing idiom idiot idler idyll igloo iliac imbue
impel inane inbox incur inept inert infer ingot inlay inlet inter intro ionic irate islet issue itchy ivory jaunt jazzy
jerky jetty jiffy jumpy junta juror kappa karma kayak kebab khaki kinky kiosk kitty knack knave knead kneed kneel knelt
koala kudos lager lanky lapel lapse larva lasso latte lathe leafy leaky leant leapt leash leery lefty legal leggy lemur
leper libel liege lilac limbo lingo lipid lithe livid loamy loath locus lofty login loopy lorry lousy lowly lucid lumen
lumpy lunge lupus lurch lurid lusty lying lymph lyric macaw macho macro madam madly mafia magma mammy mange mangy mania
manic manly mason matey mauve maxim mealy meant meaty melee mince minty mirth miser missy mocha modem mogul molar moldy
month moody morph mossy motel motif motto moult mourn mover mower mucky mucus mulch mummy munch mural murky mushy musky
musty nadir nanny nerdy newer nicer niche niece nifty ninny nobly nomad noose nudge nylon nymph oaken obese occur octal
odder oddly offal omega oozed opine optic orate otter outdo outgo ovary ovate overt ovine owing pacer paddy pagan palsy
pansy papal parer parka parry pasty patio patsy patty payee payer pecan penal penne perky pesky pesto petal petty phony
piety piggy pinky pinto piper pique pithy pivot pixel pixie plaid plank plier plied plume poesy poise poker polka polyp
pooch poppy posse potty pouty prank prawn preen primo prism privy prone prong prose prowl proxy prude psalm pubic pudgy
puffy pulpy punky purge pushy putty pygmy quack quail quake qualm quash quasi queue quill rabbi rabid racer radii rajah
ramen randy ratty rayon razor rebar rebus rebut recap recur reedy regal rehab relic remit repay repel rerun retch retro
revel revue rhino rifle riser roach robed robin rogue roomy roost rotor rouge rowdy rower ruddy rugby rupee rusty sadly
sagas saggy saint salon salty salve salvo sassy satin satyr saucy sauna saute savor savoy savvy scald scalp scaly scamp
scant scion scoff scold scone scorn scour scowl scram scrub scuba scuff sedan seedy segue seize sepia serum sever shack
shaft shaky shale shank shard shawl shear sheen sheik shied shire shirk shoal shone shook shorn showy shrew shrub shrunk
shuck shunt shush shyly siege sieve sigma silky silty sinew singe siren sissy sixth sixty skier skiff skimp skulk skunk
slack slain slang slant slash sleek sleet slept slick slime slimy sling slink slosh sloth slump slung slunk slurp slush
slyly smack smash smear smelt smirk smite smith smock snail snare snarl sneer snide snipe snoop snore snort snout snuck
snuff soapy soggy sonic sooth sooty soupy spade spank spasm spawn spelt spent spied spiel spiky spill spilt spiny spite
splat split spoil spoke spoof spook spool spore spout spree sprig spunk spurn spurt squat squib staid stalk stall stank
stash stead steed stein stern stiff stilt stink stint stoic stoke stole stony stood stoop stork stout strap stray strut
stuck stump stung stunk stunt suave sulky sully sumac surly sushi swami swank swash swath swear swell swill swine swirl
swoon swoop synod tabby taboo tacit tacky taffy taint taker talon tamer tango tangy taper tapir tardy tarot tasty tatty
taunt tawny teary tease teddy tepid terse testy thong thyme tiara tibia tidal tilde tipsy titan tithe today toddy tonal
tonga tonic toque torso totem toxin trawl tread trice trite troll trope trove truce tryst tubby tuber tummy tunic turbo
tutor twang tweak tweed tweet twine twirl udder ulcer umbra unbox unfed unfit unlit unmet unset untie unwed unzip usher
usurp utter vapid vegan venom verge vicar vigil villa vinyl viola viper visor vista vodka vogue voila vomit vouch vowel
wacky wafer waltz waver waxen weedy weigh welch welsh whack wharf whiff whine whiny whirl whisk whoop widen wield wimpy
wince winch windy wiser wispy witty woken woozy wordy wormy wrack wrung yodel yummy zesty zippy
`;
const toList = (raw) => [...new Set(raw.split(/\s+/).filter((w) => /^[a-z]{5}$/.test(w)))];
const ANSWERS = toList(ANSWERS_RAW);
const VALID = new Set([...ANSWERS, ...toList(EXTRA_RAW)]);
