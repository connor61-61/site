// Prompts for Deep Dive (rare answers win) and Crowd Pleaser (common answers win).
// Answers are listed ROUGHLY from most common to least common; that order seeds the
// popularity before real players have answered. Use "|" for alternate spellings.
// Add as many prompts as you like; each needs a unique id.

module.exports = [
  { id: 'fruit', q: 'Name a fruit', answers: [
    'apple', 'banana', 'orange', 'strawberry', 'grape', 'watermelon', 'mango', 'pineapple', 'peach', 'pear',
    'cherry', 'blueberry', 'kiwi|kiwifruit', 'lemon', 'raspberry', 'cantaloupe', 'plum', 'lime', 'coconut', 'papaya',
    'pomegranate', 'grapefruit', 'apricot', 'blackberry', 'honeydew', 'avocado', 'nectarine', 'fig', 'tangerine', 'cranberry',
    'clementine', 'guava', 'dragonfruit|dragon fruit|pitaya', 'passionfruit|passion fruit', 'lychee|litchi', 'date', 'persimmon',
    'starfruit|star fruit|carambola', 'tomato', 'kumquat', 'jackfruit', 'durian', 'mulberry', 'gooseberry', 'elderberry',
    'quince', 'rambutan', 'mangosteen', 'boysenberry', 'currant', 'loquat', 'feijoa', 'salak|snake fruit', 'cherimoya',
    'soursop', 'tamarind', 'yuzu', 'jabuticaba', 'pawpaw', 'huckleberry', 'olive', 'plantain', 'acai', 'longan', 'satsuma'
  ]},
  { id: 'animal4', q: 'Name an animal with four legs', answers: [
    'dog', 'cat', 'horse', 'cow', 'elephant', 'lion', 'tiger', 'pig', 'giraffe', 'bear', 'sheep', 'goat', 'zebra',
    'deer', 'rabbit|bunny', 'mouse', 'fox', 'wolf', 'cheetah', 'leopard', 'rhinoceros|rhino', 'hippopotamus|hippo', 'camel',
    'squirrel', 'rat', 'hamster', 'donkey', 'moose', 'panda', 'koala', 'raccoon', 'frog', 'turtle', 'lizard', 'crocodile',
    'alligator', 'kangaroo', 'jaguar', 'llama', 'alpaca', 'otter', 'beaver', 'skunk', 'hedgehog', 'porcupine', 'armadillo',
    'sloth', 'anteater', 'buffalo', 'bison', 'gazelle', 'antelope', 'hyena', 'badger', 'ferret', 'mole', 'chameleon',
    'gecko', 'iguana', 'salamander', 'newt', 'okapi', 'tapir', 'aardvark', 'pangolin', 'wombat', 'platypus', 'capybara',
    'chinchilla', 'lynx', 'bobcat', 'puma|cougar|mountain lion', 'ocelot', 'meerkat', 'mongoose', 'wolverine', 'quokka',
    'yak', 'ibex', 'reindeer|caribou', 'elk', 'warthog', 'opossum|possum', 'tortoise', 'komodo dragon', 'axolotl', 'dingo', 'jackal'
  ]},
  { id: 'eucountry', q: 'Name a country in Europe', answers: [
    'france', 'germany', 'italy', 'spain', 'United Kingdom|uk|england|great britain|britain', 'portugal', 'greece',
    'netherlands|holland', 'switzerland', 'poland', 'sweden', 'norway', 'ireland', 'belgium', 'austria', 'denmark',
    'finland', 'russia', 'ukraine', 'iceland', 'czech republic|czechia', 'hungary', 'croatia', 'romania', 'scotland',
    'turkey|turkiye', 'serbia', 'bulgaria', 'slovakia', 'slovenia', 'wales', 'luxembourg', 'monaco', 'estonia', 'latvia',
    'lithuania', 'belarus', 'albania', 'bosnia|bosnia and herzegovina', 'montenegro', 'north macedonia|macedonia',
    'moldova', 'malta', 'cyprus', 'andorra', 'liechtenstein', 'san marino', 'vatican city|vatican|holy see', 'kosovo', 'georgia', 'armenia', 'azerbaijan'
  ]},
  { id: 'color', q: 'Name a color', answers: [
    'blue', 'red', 'green', 'yellow', 'purple', 'orange', 'pink', 'black', 'white', 'brown', 'gray|grey', 'violet',
    'turquoise', 'teal', 'magenta', 'cyan', 'indigo', 'gold', 'silver', 'maroon', 'navy', 'beige', 'lavender', 'crimson',
    'scarlet', 'lime', 'aqua', 'tan', 'coral', 'salmon', 'olive', 'burgundy', 'mint', 'peach', 'ivory', 'cream', 'khaki',
    'lilac', 'mauve', 'fuchsia', 'amber', 'emerald', 'ruby', 'sapphire', 'jade', 'cerulean', 'chartreuse', 'vermilion',
    'periwinkle', 'ochre', 'sienna', 'umber', 'taupe', 'puce', 'mahogany', 'plum', 'charcoal', 'azure', 'cobalt', 'sepia', 'aquamarine', 'eggshell'
  ]},
  { id: 'carbrand', q: 'Name a car brand', answers: [
    'toyota', 'ford', 'honda', 'BMW', 'chevrolet|chevy', 'mercedes|mercedes benz', 'tesla', 'audi', 'nissan', 'ferrari',
    'lamborghini', 'volkswagen|vw', 'porsche', 'hyundai', 'kia', 'jeep', 'dodge', 'subaru', 'mazda', 'lexus', 'volvo',
    'bugatti', 'mclaren', 'jaguar', 'land rover|range rover', 'rolls royce', 'bentley', 'aston martin', 'cadillac', 'GMC',
    'buick', 'chrysler', 'ram', 'mitsubishi', 'fiat', 'mini', 'acura', 'infiniti', 'lincoln', 'genesis', 'alfa romeo',
    'maserati', 'peugeot', 'renault', 'citroen', 'skoda', 'seat', 'suzuki', 'rivian', 'lucid', 'polestar', 'pagani',
    'koenigsegg', 'lotus', 'BYD', 'opel', 'dacia', 'tata', 'pontiac', 'saturn', 'hummer', 'smart', 'cupra', 'saab', 'datsun', 'plymouth', 'oldsmobile', 'delorean'
  ]},
  { id: 'pizza', q: 'Name a pizza topping', answers: [
    'pepperoni', 'cheese', 'mushroom', 'sausage', 'pineapple', 'olive', 'onion', 'pepper|bell pepper|green pepper', 'ham',
    'bacon', 'chicken', 'jalapeno', 'tomato', 'spinach', 'basil', 'anchovy', 'beef|ground beef', 'mozzarella', 'garlic',
    'salami', 'feta', 'artichoke', 'broccoli', 'parmesan', 'ricotta', 'meatball', 'prosciutto', 'arugula|rocket',
    'pesto', 'egg', 'corn', 'shrimp|prawn', 'tuna', 'chorizo', 'goat cheese', 'eggplant|aubergine', 'zucchini|courgette',
    'banana pepper', 'capers', 'sundried tomato|sun dried tomato', 'buffalo chicken', 'BBQ sauce|bbq sauce|barbecue sauce', 'gorgonzola',
    'truffle', 'honey', 'hot honey', 'figs', 'pear', 'potato', 'clam', 'kale', 'cauliflower', 'nduja', 'pastrami', 'cilantro', 'oregano'
  ]},
  { id: 'sport', q: 'Name a sport', answers: [
    'soccer|football', 'basketball', 'baseball', 'tennis', 'hockey|ice hockey', 'golf', 'volleyball', 'swimming',
    'american football', 'cricket', 'rugby', 'boxing', 'badminton', 'table tennis|ping pong', 'track|track and field|athletics',
    'wrestling', 'skiing', 'snowboarding', 'surfing', 'skateboarding', 'cycling', 'lacrosse', 'softball', 'gymnastics',
    'bowling', 'archery', 'fencing', 'rowing', 'MMA', 'karate', 'judo', 'taekwondo', 'handball', 'water polo', 'curling',
    'figure skating', 'polo', 'squash', 'racquetball', 'pickleball', 'dodgeball', 'climbing|rock climbing', 'diving',
    'triathlon', 'darts', 'snooker', 'billiards|pool', 'equestrian|horse riding', 'sailing', 'kayaking', 'canoeing',
    'bobsled|bobsleigh', 'luge', 'skeleton', 'biathlon', 'sumo', 'kabaddi', 'hurling', 'netball', 'sepak takraw',
    'jai alai', 'ultimate frisbee|ultimate', 'disc golf', 'motocross', 'Formula 1|f1', 'NASCAR', 'weightlifting', 'powerlifting', 'parkour', 'cornhole', 'quidditch'
  ]},
  { id: 'instrument', q: 'Name a musical instrument', answers: [
    'guitar', 'piano', 'drums', 'violin', 'flute', 'trumpet', 'saxophone|sax', 'cello', 'clarinet', 'bass|bass guitar',
    'ukulele', 'harp', 'trombone', 'tuba', 'keyboard', 'harmonica', 'xylophone', 'french horn|horn', 'banjo', 'viola',
    'oboe', 'tambourine', 'triangle', 'recorder', 'accordion', 'bagpipes', 'bassoon', 'double bass|upright bass',
    'piccolo', 'mandolin', 'organ', 'cymbals', 'sitar', 'marimba', 'glockenspiel', 'synthesizer', 'kazoo', 'bongos',
    'maracas', 'cowbell', 'didgeridoo', 'theremin', 'harpsichord', 'lute', 'zither', 'koto', 'shamisen', 'erhu', 'tabla',
    'djembe', 'steel drum|steelpan', 'ocarina', 'pan flute|panpipes', 'bugle', 'cornet', 'euphonium', 'sousaphone',
    'celesta', 'timpani', 'castanets', 'vibraphone', 'balalaika', 'bouzouki', 'kalimba', 'hurdy gurdy', 'melodica', 'washboard'
  ]},
  { id: 'vegetable', q: 'Name a vegetable', answers: [
    'carrot', 'broccoli', 'potato', 'lettuce', 'spinach', 'cucumber', 'tomato', 'corn', 'onion', 'pea', 'celery',
    'pepper|bell pepper', 'cabbage', 'cauliflower', 'green bean|bean', 'zucchini|courgette', 'kale', 'asparagus',
    'sweet potato', 'brussels sprout|brussel sprout', 'eggplant|aubergine', 'beet|beetroot', 'radish', 'mushroom',
    'garlic', 'squash', 'pumpkin', 'artichoke', 'leek', 'turnip', 'parsnip', 'okra', 'bok choy|pak choi', 'arugula',
    'chard|swiss chard', 'collard greens|collards', 'fennel', 'kohlrabi', 'rutabaga|swede', 'shallot', 'scallion|green onion|spring onion',
    'jicama', 'daikon', 'yam', 'cassava|yuca', 'taro', 'watercress', 'endive', 'radicchio', 'bamboo shoot', 'bean sprout',
    'edamame', 'snap pea|snow pea', 'chickpea', 'lentil', 'celeriac', 'romanesco', 'horseradish', 'ginger', 'jerusalem artichoke|sunchoke', 'salsify', 'fiddlehead', 'bitter melon', 'water chestnut', 'lotus root'
  ]},
  { id: 'ocean', q: 'Name a sea creature', answers: [
    'shark', 'whale', 'dolphin', 'octopus', 'jellyfish', 'fish', 'starfish|sea star', 'crab', 'turtle|sea turtle',
    'squid', 'seahorse', 'lobster', 'shrimp', 'seal', 'clownfish', 'stingray|ray', 'eel', 'orca|killer whale',
    'sea urchin', 'manta ray', 'sea lion', 'walrus', 'clam', 'oyster', 'coral', 'pufferfish|blowfish', 'swordfish',
    'tuna', 'salmon', 'narwhal', 'barracuda', 'anemone|sea anemone', 'sea cucumber', 'krill', 'plankton', 'anglerfish',
    'hammerhead', 'blue whale', 'beluga', 'manatee', 'dugong', 'mussel', 'scallop', 'cuttlefish', 'nautilus', 'barnacle',
    'sea slug|nudibranch', 'lionfish', 'marlin', 'sailfish', 'mackerel', 'cod', 'halibut', 'flounder', 'grouper', 'moray eel',
    'sea otter', 'sponge', 'conch', 'hermit crab', 'king crab', 'mantis shrimp', 'sunfish|mola', 'oarfish', 'blobfish',
    'sea dragon', 'parrotfish', 'triggerfish', 'wrasse', 'sea snake', 'vampire squid', 'isopod', 'coelacanth', 'goblin shark', 'axolotl'
  ]},
  { id: 'dogbreed', q: 'Name a dog breed', answers: [
    'golden retriever', 'labrador|lab|labrador retriever', 'german shepherd', 'poodle', 'bulldog', 'husky|siberian husky',
    'beagle', 'chihuahua', 'pug', 'rottweiler', 'dachshund|wiener dog', 'pit bull|pitbull', 'corgi', 'french bulldog|frenchie',
    'shih tzu', 'border collie', 'doberman', 'great dane', 'yorkshire terrier|yorkie', 'boxer', 'pomeranian', 'australian shepherd|aussie',
    'maltese', 'cocker spaniel', 'dalmatian', 'saint bernard|st bernard', 'chow chow', 'shiba inu', 'akita', 'bernese mountain dog',
    'greyhound', 'collie', 'mastiff', 'bloodhound', 'basset hound', 'jack russell|jack russell terrier', 'schnauzer',
    'samoyed', 'newfoundland', 'cavalier king charles spaniel|cavalier', 'bichon frise', 'whippet', 'weimaraner',
    'vizsla', 'malamute|alaskan malamute', 'shar pei', 'boston terrier', 'goldendoodle', 'labradoodle', 'papillon',
    'havanese', 'pekingese', 'lhasa apso', 'irish wolfhound', 'afghan hound', 'basenji', 'borzoi', 'saluki', 'bull terrier',
    'cane corso', 'rhodesian ridgeback', 'great pyrenees', 'leonberger', 'keeshond', 'xoloitzcuintli|xolo', 'puli', 'komondor', 'otterhound', 'lagotto romagnolo'
  ]},
  { id: 'usstate', q: 'Name a US state', answers: [
    'california', 'texas', 'florida', 'new york', 'alaska', 'hawaii', 'washington', 'ohio', 'colorado', 'georgia',
    'arizona', 'nevada', 'oregon', 'michigan', 'illinois', 'pennsylvania', 'massachusetts', 'virginia', 'north carolina',
    'tennessee', 'louisiana', 'new jersey', 'utah', 'montana', 'idaho', 'kentucky', 'alabama', 'mississippi', 'missouri',
    'kansas', 'oklahoma', 'minnesota', 'wisconsin', 'iowa', 'indiana', 'maine', 'vermont', 'new hampshire', 'connecticut',
    'rhode island', 'delaware', 'maryland', 'west virginia', 'south carolina', 'arkansas', 'nebraska', 'wyoming',
    'new mexico', 'north dakota', 'south dakota'
  ]},
  { id: 'body', q: 'Name a part of the human body', answers: [
    'hand', 'head', 'arm', 'leg', 'eye', 'nose', 'heart', 'foot', 'finger', 'brain', 'mouth', 'ear', 'knee', 'toe',
    'elbow', 'shoulder', 'stomach', 'lung', 'liver', 'neck', 'chest', 'back', 'hair', 'teeth|tooth', 'tongue', 'lip',
    'kidney', 'skin', 'wrist', 'ankle', 'hip', 'thumb', 'chin', 'cheek', 'forehead', 'eyebrow', 'eyelash', 'nail|fingernail',
    'heel', 'thigh', 'calf', 'shin', 'spine', 'rib', 'skull', 'pancreas', 'spleen', 'appendix', 'bladder', 'intestine',
    'esophagus', 'trachea', 'larynx', 'tonsil', 'uvula', 'gallbladder', 'thyroid', 'femur', 'tibia', 'fibula', 'patella|kneecap',
    'clavicle|collarbone', 'sternum', 'scapula|shoulder blade', 'diaphragm', 'pupil', 'iris', 'retina', 'cornea', 'eardrum',
    'cochlea', 'hamstring', 'achilles|achilles tendon', 'bicep|biceps', 'tricep|triceps', 'navel|belly button', 'armpit', 'earlobe', 'nostril', 'knuckle', 'pinky', 'philtrum', 'hypothalamus'
  ]},
  { id: 'bird', q: 'Name a bird', answers: [
    'eagle', 'parrot', 'penguin', 'owl', 'pigeon', 'robin', 'crow', 'flamingo', 'hawk', 'chicken', 'duck', 'blue jay',
    'cardinal', 'hummingbird', 'ostrich', 'swan', 'peacock', 'seagull|gull', 'sparrow', 'falcon', 'toucan', 'goose',
    'turkey', 'pelican', 'woodpecker', 'raven', 'dove', 'vulture', 'emu', 'stork', 'heron', 'crane', 'kiwi', 'magpie',
    'finch', 'canary', 'cockatoo', 'macaw', 'albatross', 'puffin', 'kingfisher', 'starling', 'swallow', 'wren', 'osprey',
    'condor', 'parakeet|budgie|budgerigar', 'quail', 'pheasant', 'cassowary', 'roadrunner', 'mockingbird', 'oriole',
    'egret', 'ibis', 'kookaburra', 'lyrebird', 'hornbill', 'cormorant', 'loon', 'grouse', 'nightingale', 'lark', 'kestrel',
    'warbler', 'bluebird', 'chickadee', 'nuthatch', 'shoebill', 'dodo', 'kakapo', 'secretary bird', 'booby', 'frigatebird', 'tern', 'sandpiper', 'plover'
  ]},
  { id: 'fastfood', q: 'Name a fast food chain', answers: [
    "McDonald's|mcdonalds", 'burger king', "Wendy's", 'taco bell', 'KFC', 'subway', 'Chick-fil-A', 'popeyes', 'In-N-Out', 'five guys',
    'chipotle', "Domino's", 'pizza hut', "Arby's", 'sonic', 'jack in the box', 'dairy queen', "Carl's Jr.", "Hardee's",
    'whataburger', 'panda express', 'shake shack', 'wingstop', "Raising Cane's|canes", "Jimmy John's", 'little caesars',
    "Papa John's", 'white castle', "Culver's", 'del taco', 'el pollo loco', "Church's Chicken|churchs", 'bojangles',
    "Zaxby's", 'qdoba', "Moe's", 'panera|panera bread', 'dunkin|dunkin donuts', 'starbucks', 'tim hortons', 'checkers|rallys',
    'krystal', "Steak 'n Shake|steak n shake", 'A&W', 'long john silvers', "Captain D's", "Jersey Mike's", 'firehouse subs',
    'potbelly', 'el pollo', "Nando's", 'greggs', 'jollibee', 'smashburger', "Freddy's", 'wienerschnitzel', "Portillo's", 'cook out', 'krispy kreme', 'blaze pizza', 'sbarro', "Auntie Anne's", 'cava', 'sweetgreen', 'pret|pret a manger'
  ]},
  { id: 'planet', q: 'Name something you can find in space', answers: [
    'star', 'moon', 'sun', 'planet', 'mars', 'earth', 'asteroid', 'comet', 'jupiter', 'saturn', 'black hole', 'galaxy',
    'meteor', 'satellite', 'nebula', 'venus', 'mercury', 'neptune', 'uranus', 'pluto', 'astronaut', 'space station|iss|international space station',
    'rocket', 'alien', 'milky way', 'supernova', 'quasar', 'pulsar', 'neutron star', 'white dwarf', 'red giant',
    'dust', 'space junk|debris', 'telescope|hubble|james webb', 'rover', 'exoplanet', 'dwarf planet', 'ceres', 'eris',
    'europa', 'titan', 'io', 'ganymede', 'callisto', 'phobos', 'deimos', 'enceladus', 'kuiper belt', 'oort cloud',
    'asteroid belt', 'dark matter', 'radiation', 'cosmic rays', 'magnetar', 'wormhole', 'andromeda', 'constellation',
    'orion', 'big dipper', 'gamma ray burst', 'solar flare', 'solar wind', 'voyager', 'tesla roadster', 'laika', 'brown dwarf', 'blazar'
  ]},
  { id: 'kitchen', q: 'Name a kitchen appliance or tool', answers: [
    'fridge|refrigerator', 'oven', 'microwave', 'toaster', 'stove', 'blender', 'knife', 'spoon', 'fork', 'pan|frying pan',
    'pot', 'spatula', 'dishwasher', 'kettle', 'coffee maker|coffee machine', 'mixer|stand mixer', 'whisk', 'air fryer',
    'freezer', 'cutting board', 'ladle', 'tongs', 'grater', 'peeler', 'colander|strainer', 'rolling pin', 'measuring cup',
    'can opener', 'food processor', 'slow cooker|crockpot', 'instant pot|pressure cooker', 'rice cooker', 'toaster oven',
    'juicer', 'waffle maker|waffle iron', 'skillet', 'wok', 'baking sheet|sheet pan', 'mixing bowl|bowl', 'timer',
    'thermometer', 'scale', 'sieve', 'mortar and pestle|mortar', 'zester', 'garlic press', 'salad spinner', 'mandoline',
    'dutch oven', 'pizza cutter', 'corkscrew', 'bottle opener', 'oven mitt', 'apron', 'immersion blender', 'sous vide',
    'dehydrator', 'griddle', 'panini press', 'popcorn maker', 'espresso machine', 'french press', 'kitchen torch|blowtorch', 'meat tenderizer', 'mallet', 'trivet', 'spider', 'bench scraper', 'pastry brush', 'melon baller', 'egg slicer', 'cleaver'
  ]},
  { id: 'dinosaur', q: 'Name a dinosaur', answers: [
    'T. rex|t rex|tyrannosaurus|tyrannosaurus rex', 'triceratops', 'velociraptor|raptor', 'stegosaurus', 'brachiosaurus',
    'spinosaurus', 'pterodactyl|pteranodon', 'diplodocus', 'ankylosaurus', 'brontosaurus', 'allosaurus', 'parasaurolophus',
    'dilophosaurus', 'pachycephalosaurus', 'iguanodon', 'apatosaurus', 'carnotaurus', 'giganotosaurus', 'gallimimus',
    'compsognathus', 'indominus rex', 'mosasaurus', 'plesiosaurus', 'archaeopteryx', 'argentinosaurus', 'baryonyx',
    'deinonychus', 'oviraptor', 'protoceratops', 'styracosaurus', 'therizinosaurus', 'utahraptor', 'troodon',
    'microraptor', 'edmontosaurus', 'maiasaura', 'corythosaurus', 'kentrosaurus', 'suchomimus', 'ceratosaurus',
    'megalosaurus', 'coelophysis', 'herrerasaurus', 'eoraptor', 'plateosaurus', 'dreadnoughtus', 'patagotitan',
    'sauropelta', 'nodosaurus', 'euoplocephalus', 'albertosaurus', 'gorgosaurus', 'tarbosaurus', 'yutyrannus', 'dracorex',
    'stygimoloch', 'amargasaurus', 'nigersaurus', 'mamenchisaurus', 'sinosauropteryx', 'pachyrhinosaurus', 'quetzalcoatlus', 'dimetrodon', 'majungasaurus', 'concavenator'
  ]},
  { id: 'consoles', q: 'Name a video game console', answers: [
    'PlayStation|ps1|psx', 'xbox', 'nintendo switch|switch', 'PlayStation 5|ps5', 'PlayStation 4|ps4', 'Xbox Series X', 'wii',
    'xbox 360', 'Nintendo 64|n64', 'GameCube', 'PlayStation 2|ps2', 'NES|nintendo entertainment system', 'SNES|super nintendo',
    'game boy|gameboy', 'Nintendo DS|ds', 'PlayStation 3|ps3', 'xbox one', 'Wii U', 'Nintendo 3DS|3ds', 'PSP',
    'switch 2|nintendo switch 2', 'Game Boy Advance|gba', 'game boy color|gbc', 'PS Vita|vita', 'sega genesis|mega drive',
    'dreamcast', 'atari 2600|atari', 'steam deck', 'sega saturn|saturn', 'master system', 'game gear', 'Xbox Series S',
    'switch lite', 'virtual boy', 'neo geo', 'turbografx|turbografx 16|pc engine', 'intellivision', 'colecovision',
    'atari jaguar|jaguar', 'atari lynx|lynx', '3DO', 'magnavox odyssey|odyssey', 'ouya', 'wonderswan', 'N-Gage', 'ROG Ally', 'meta quest|oculus quest', 'playdate', 'pippin', 'evercade', 'vectrex', 'Sega CD', '32X'
  ]},
  { id: 'superhero', q: 'Name a superhero', answers: [
    'Spider-Man|spiderman', 'batman', 'superman', 'iron man', 'captain america', 'wonder woman', 'hulk', 'thor',
    'black panther', 'the flash|flash', 'wolverine', 'aquaman', 'black widow', 'deadpool', 'doctor strange', 'green lantern',
    'Ant-Man', 'hawkeye', 'captain marvel', 'scarlet witch', 'vision', 'Star-Lord', 'groot', 'rocket', 'cyborg',
    'green arrow', 'shazam', 'storm', 'cyclops', 'jean grey', 'daredevil', 'falcon', 'winter soldier', 'robin',
    'nightwing', 'supergirl', 'batgirl', 'invisible woman', 'mr fantastic', 'human torch', 'the thing', 'silver surfer',
    'moon knight', 'ms marvel', 'She-Hulk', 'Shang-Chi', 'blue beetle', 'martian manhunter', 'hawkgirl', 'beast',
    'rogue', 'gambit', 'nightcrawler', 'colossus', 'iceman', 'luke cage', 'iron fist', 'jessica jones', 'punisher',
    'ghost rider', 'blade', 'quicksilver', 'wasp', 'war machine', 'hellboy', 'spawn', 'invincible', 'Omni-Man', 'atom eve', 'static shock', 'booster gold', 'zatanna', 'raven', 'beast boy', 'starfire', 'squirrel girl'
  ]},
  { id: 'boardgame', q: 'Name a board game', answers: [
    'monopoly', 'chess', 'scrabble', 'checkers', 'clue|cluedo', 'sorry', 'risk', 'candy land', 'trouble', 'battleship',
    'life|the game of life', 'connect four|connect 4', 'catan|settlers of catan', 'operation', 'chutes and ladders|snakes and ladders',
    'guess who', 'jenga', 'backgammon', 'pictionary', 'trivial pursuit', 'yahtzee', 'mouse trap', 'hungry hungry hippos',
    'twister', 'stratego', 'go', 'mancala', 'parcheesi|ludo', 'aggravation', 'ticket to ride', 'pandemic', 'carcassonne',
    'codenames', 'azul', 'wingspan', 'splendor', 'dominion', 'gloomhaven', 'terraforming mars', 'cranium', 'boggle',
    'othello|reversi', 'mastermind', 'pente', 'blokus', 'dixit', 'taboo', 'apples to apples', 'scattergories', 'kingdomino',
    '7 wonders|seven wonders', 'small world', 'dead of winter', 'betrayal at house on the hill|betrayal', 'mysterium',
    'cosmic encounter', 'twilight imperium', 'brass', 'root', 'spirit island', 'everdell', 'cascadia', 'patchwork', 'agricola', 'puerto rico', 'shogi', 'xiangqi', 'go fish', 'mahjong'
  ]},
  { id: 'cereal', q: 'Name a breakfast food', answers: [
    'eggs|egg', 'pancakes|pancake', 'bacon', 'cereal', 'waffles|waffle', 'toast', 'oatmeal', 'french toast', 'sausage',
    'bagel', 'yogurt', 'hash browns|hash brown', 'muffin', 'omelet|omelette', 'croissant', 'fruit', 'granola', 'donut|doughnut',
    'biscuits and gravy|biscuit', 'breakfast burrito', 'smoothie', 'avocado toast', 'grits', 'crepe|crepes', 'scrambled eggs',
    'eggs benedict', 'porridge', 'english muffin', 'cinnamon roll', 'danish', 'quiche', 'frittata', 'shakshuka', 'congee',
    'chilaquiles', 'huevos rancheros', 'kedgeree', 'black pudding', 'baked beans', 'kippers', 'scone', 'dosa', 'idli',
    'poha', 'paratha', 'arepa', 'tamale', 'menemen', 'natto', 'miso soup', 'dim sum', 'Pop-Tart|pop tart|pop tarts', 'toaster strudel',
    'muesli', 'chia pudding', 'acai bowl', 'cream of wheat', 'corned beef hash', 'scrapple', 'kolache', 'beignet', 'shrimp and grits', 'pain au chocolat', 'bubble and squeak', 'full english', 'tortilla'
  ]}
];
