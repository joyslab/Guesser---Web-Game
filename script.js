const WORD_GROUPS = [
  [
    "Animals",
    "Lion, Tiger, Elephant, Giraffe, Zebra, Kangaroo, Penguin, Dolphin, Crocodile, Panda",
  ],
  [
    "Birds",
    "Eagle, Parrot, Owl, Flamingo, Peacock, Sparrow, Falcon, Swan, Penguin, Hummingbird",
  ],
  [
    "Sea life",
    "Shark, Octopus, Jellyfish, Seahorse, Whale, Lobster, Starfish, Stingray, Clownfish, Seal",
  ],
  [
    "Fruits",
    "Mango, Pineapple, Watermelon, Papaya, Guava, Lychee, Orange, Strawberry, Coconut, Pomegranate",
  ],
  [
    "Vegetables",
    "Carrot, Broccoli, Spinach, Potato, Pumpkin, Cucumber, Eggplant, Cauliflower, Radish, Cabbage",
  ],
  [
    "Food",
    "Pizza, Burger, Sushi, Sandwich, Pancake, Lasagna, Dumpling, Biryani, Omelette, Noodles",
  ],
  [
    "Drinks",
    "Coffee, Tea, Lemonade, Smoothie, Milkshake, Espresso, Hot chocolate, Coconut water, Soda, Juice",
  ],
  [
    "Sports",
    "Football, Cricket, Basketball, Tennis, Volleyball, Badminton, Rugby, Hockey, Baseball, Golf",
  ],
  [
    "Board games",
    "Chess, Monopoly, Scrabble, Checkers, Ludo, Cluedo, Backgammon, Catan, Risk, Mahjong",
  ],
  [
    "Musical instruments",
    "Guitar, Piano, Violin, Drums, Flute, Trumpet, Cello, Harp, Saxophone, Accordion",
  ],
  [
    "Professions",
    "Doctor, Engineer, Pilot, Chef, Architect, Detective, Firefighter, Photographer, Scientist, Astronaut",
  ],
  [
    "School items",
    "Notebook, Pencil, Eraser, Ruler, Compass, Backpack, Blackboard, Calculator, Textbook, Marker",
  ],
  [
    "Office items",
    "Stapler, Printer, Keyboard, Monitor, Desk, Scanner, Projector, Clipboard, Shredder, Headset",
  ],
  [
    "Electronics",
    "Smartphone, Laptop, Tablet, Camera, Speaker, Microphone, Router, Television, Drone, Gamepad",
  ],
  [
    "Computer parts",
    "Processor, Motherboard, Graphics card, RAM, SSD, Hard drive, Fan, Power supply, Keyboard, Mouse",
  ],
  [
    "Vehicles",
    "Bicycle, Motorcycle, Bus, Truck, Train, Helicopter, Airplane, Submarine, Tractor, Scooter",
  ],
  [
    "Transport places",
    "Airport, Railway station, Harbor, Bus stop, Metro, Garage, Bridge, Tunnel, Runway, Dock",
  ],
  [
    "Travel items",
    "Passport, Suitcase, Compass, Backpack, Map, Sunglasses, Tent, Binoculars, Ticket, Camera",
  ],
  [
    "Buildings",
    "Hospital, Library, Museum, Stadium, Lighthouse, Skyscraper, Factory, Mosque, Castle, School",
  ],
  [
    "Rooms",
    "Kitchen, Bedroom, Bathroom, Balcony, Garage, Attic, Basement, Office, Library, Dining room",
  ],
  [
    "Furniture",
    "Sofa, Armchair, Wardrobe, Bookshelf, Cabinet, Stool, Desk, Mattress, Bench, Drawer",
  ],
  [
    "Clothing",
    "Jacket, Hoodie, Jeans, Trousers, Sweater, Scarf, Gloves, Sneakers, Sandals, Raincoat",
  ],
  [
    "Accessories",
    "Watch, Necklace, Bracelet, Ring, Wallet, Belt, Umbrella, Sunglasses, Backpack, Tie",
  ],
  [
    "Weather",
    "Thunderstorm, Tornado, Blizzard, Hail, Fog, Rainbow, Heatwave, Drizzle, Monsoon, Drought",
  ],
  [
    "Landforms",
    "Mountain, Valley, Volcano, Canyon, Glacier, Waterfall, Island, Desert, Plateau, Cave",
  ],
  [
    "Space",
    "Planet, Comet, Asteroid, Galaxy, Nebula, Meteor, Black hole, Satellite, Moon, Star",
  ],
  [
    "Science tools",
    "Microscope, Telescope, Thermometer, Beaker, Microscope slide, Stopwatch, Barometer, Pipette, Spectrometer, Scale",
  ],
  [
    "Chemistry",
    "Oxygen, Hydrogen, Carbon, Nitrogen, Helium, Sodium, Calcium, Copper, Iron, Silver",
  ],
  [
    "Human body",
    "Skeleton, Heart, Brain, Lung, Kidney, Liver, Retina, Muscle, Spine, Stomach",
  ],
  [
    "Medical items",
    "Stethoscope, Syringe, Bandage, Thermometer, Crutch, Wheelchair, Mask, Scalpel, Defibrillator, Cast",
  ],
  [
    "Nature",
    "Forest, River, Ocean, Waterfall, Meadow, Jungle, Reef, Swamp, Glacier, Canyon",
  ],
  [
    "Plants",
    "Sunflower, Cactus, Bamboo, Fern, Orchid, Rose, Tulip, Bonsai, Oak, Pine",
  ],
  [
    "Insects",
    "Butterfly, Ant, Bee, Dragonfly, Beetle, Grasshopper, Mosquito, Firefly, Ladybug, Moth",
  ],
  [
    "Reptiles",
    "Snake, Gecko, Iguana, Turtle, Chameleon, Python, Komodo dragon, Alligator, Cobra, Tortoise",
  ],
  [
    "Mythical beings",
    "Dragon, Phoenix, Mermaid, Unicorn, Griffin, Centaur, Pegasus, Kraken, Minotaur, Sphinx",
  ],
  [
    "Toys",
    "Yo-yo, Kite, Puzzle, Teddy bear, Robot toy, Marble, Doll, Toy car, Spinning top, Blocks",
  ],
  [
    "Household appliances",
    "Refrigerator, Microwave, Blender, Toaster, Dishwasher, Vacuum cleaner, Fan, Oven, Kettle, Washing machine",
  ],
  [
    "Tools",
    "Hammer, Screwdriver, Wrench, Pliers, Drill, Saw, Chisel, Level, Tape measure, Clamp",
  ],
  [
    "Musical genres",
    "Jazz, Rock, Pop, Classical, Reggae, Blues, Hip-hop, Folk, Metal, Techno",
  ],
  [
    "Art supplies",
    "Paintbrush, Canvas, Easel, Palette, Charcoal, Crayon, Pastel, Sketchbook, Marker, Ink",
  ],
  [
    "Photography",
    "Tripod, Lens, Shutter, Flash, Aperture, Filter, Viewfinder, Monopod, Gimbal, Darkroom",
  ],
  [
    "Games and play",
    "Hide-and-seek, Tag, Hopscotch, Bowling, Darts, Billiards, Skateboarding, Surfing, Archery, Climbing",
  ],
  [
    "Ocean features",
    "Coral reef, Tide, Wave, Current, Trench, Atoll, Lagoon, Estuary, Whirlpool, Seamount",
  ],
  [
    "Geography",
    "Equator, Peninsula, Border, Hemisphere, Delta, Strait, Isthmus, Archipelago, Meridian, Latitude",
  ],
  [
    "Communication",
    "Telephone, Radio, Email, Letter, Walkie-talkie, Telegraph, Podcast, Newspaper, Magazine, Bulletin",
  ],
  [
    "Security",
    "Padlock, Keycard, Password, Firewall, CCTV, Alarm, Safebox, Scanner, Turnstile, Vault",
  ],
  [
    "Kitchen tools",
    "Spatula, Whisk, Ladle, Grater, Colander, Peeler, Tongs, Rolling pin, Sieve, Cleaver",
  ],
  [
    "Desserts",
    "Ice cream, Brownie, Cupcake, Cheesecake, Pudding, Donut, Waffle, Macaron, Sorbet, Tiramisu",
  ],
  [
    "Celebrations",
    "Birthday, Wedding, Festival, Carnival, Parade, Anniversary, Graduation, Picnic, Reunion, Ceremony",
  ],
  [
    "More objects",
    "Lantern, Telescope mount, Sundial, Anchor, Parachute, Windmill, Fountain, Chandelier, Telescope dome, Hammock, Turntable, Hourglass stand, Snow globe, Thermos, Corkscrew, Padlock chain, Binocular case, Telescope eyepiece, Periscope tube, Astrolabe",
  ],
  [
    "Timekeeping",
    "Clock, Calendar, Sundial, Hourglass, Stopwatch, Metronome, Timer, Chronometer, Alarm clock, Watch",
  ],
];
const WORD_BANK = [
  ...new Map(
    WORD_GROUPS.flatMap(([category, words]) =>
      words.split(",").map((w) => {
        const word = w.trim();
        return [
          word.toLowerCase(),
          { word, hint: "Related to " + category.toLowerCase() },
        ];
      }),
    ),
  ).values(),
];
let players = ["Player1", "Player2", "Player3", "Player4"],
  secret = null,
  imposter = -1,
  phase = "deal",
  current = 0,
  opened = false,
  completed = [];
const $ = (id) => document.getElementById(id),
  game = $("game");
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function esc(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
}
function newRound() {
  secret = pick(WORD_BANK);
  imposter = Math.floor(Math.random() * players.length);
  phase = "deal";
  current = 0;
  opened = false;
  completed = [];
  render();
}
function render() {
  let n = players.length;
  if (phase === "deal") {
    game.innerHTML = `<div class="center"><span class="pill cyan">SECRET CARD · ${current + 1} OF ${n}</span><h2 class="heading">Pass the phone to ${esc(players[current])}</h2><p class="sub">Everyone else should look away.</p></div><div class="divider"></div>${!opened ? `<button class="btn primary full" id="openCard"><span class="big-icon">▣</span><br>OPEN MY SECRET CARD</button>` : `<div class="secret-card">${current === imposter ? `<div class="pill red">YOU HAVE TO GUESS</div><div class="secret-word">GUESSER</div><p class="sub"></p><div class="hint">Listen to the clues and figure out the word.</div>` : `<div class="pill green">NORMAL PLAYER</div><p class="eyebrow">YOUR SECRET WORD</p><div class="secret-word">${esc(secret.word)}</div>`}<p style="color:#ff9eaa;font-size:11px;font-weight:800;letter-spacing:.1em">KEEP THIS SECRET. DO NOT SHOW ANYONE.</p></div><button class="btn success full" id="hideCard">▣ HIDE MY CARD & LOCK</button>`}<p class="help center" style="margin-top:12px">After locking, this card cannot be reopened.</p>`;
    $("openCard")?.addEventListener("click", () => {
      opened = true;
      render();
    });
    $("hideCard")?.addEventListener("click", () => {
      completed.push(current);
      opened = false;
      if (current === n - 1) phase = "discussion";
      else current++;
      render();
    });
  } else if (phase === "discussion") {
    game.innerHTML = `<div class="center"><div class="big-icon">◉</div><span class="pill green">ALL PLAYERS READY!</span><h2 class="heading">Discussion phase</h2><p class="sub">Everyone has viewed and locked their secret card.</p></div><div class="notice" style="margin:18px 0">Players who saw the word should give helpful clues without saying it directly. The guesser must listen, discuss, and try to identify the secret word.</div><button class="btn primary full" id="showResult">REVEAL WORD & GUESSER →</button>`;
    $("showResult").onclick = () => {
      phase = "finished";
      render();
    };
  } else {
    game.innerHTML = `<div class="center"><div class="eyebrow">THE GUESSER WAS</div><div class="imposter-name">${esc(players[imposter])}</div></div><div class="secret-card"><p class="eyebrow">THE SECRET WORD</p><div class="secret-word">${esc(secret.word)}</div><p class="sub" style="margin-top:10px">The guesser had to figure out this word from the clues.</p></div><button class="btn success full" id="another" style="margin-top:16px">↻ PLAY ANOTHER ROUND</button>`;
    $("another").onclick = newRound;
  }
}
$("guideBtn").onclick = () => $("guideModal").classList.add("show");
$("editBtn").onclick = () => {
  $("playerInput").value = players.join("\n");
  $("playersModal").classList.add("show");
};
document
  .querySelectorAll(".closeModal")
  .forEach((b) =>
    b.addEventListener("click", () =>
      b.closest(".modal-backdrop").classList.remove("show"),
    ),
  );
["guideModal", "playersModal"].forEach((id) =>
  $(id).addEventListener("click", (e) => {
    if (e.target.id === id) e.currentTarget.classList.remove("show");
  }),
);
$("savePlayers").onclick = () => {
  const next = $("playerInput")
    .value.split(/\n|,/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (next.length < 3) {
    alert("Please enter at least 3 players.");
    return;
  }
  if (next.length > 12) {
    alert("For a smooth game, use 12 players or fewer.");
    return;
  }
  if (new Set(next.map((x) => x.toLowerCase())).size !== next.length) {
    alert("Player names must be unique.");
    return;
  }
  players = next;
  $("playersModal").classList.remove("show");
  newRound();
};
newRound();
