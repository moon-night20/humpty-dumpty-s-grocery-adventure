import { Scene, QuizQuestion, FruitItem } from "../types";

export const SCENES: Scene[] = [
  {
    id: 1,
    title: "A Shiny Surprise!",
    description: "Our adventure begins! Lily spots a friendly egg toy high up in the vending machine.",
    image: "/src/assets/images/vending_scene_1782490713876.jpg",
    lyrics: "Humpty Dumpty sat on a wall, waiting for a brand new friend to call...",
    characterDialog: "Look, Mommy! A cute little egg toy in the machine! He's waving at me! Can we get him?",
    safetyTip: "Always stay close to your parents and ask for help when using machines.",
    interactionPrompt: "Tap the shiny golden token to put it in the machine!",
    badge: "🌟 Explorer Badge"
  },
  {
    id: 2,
    title: "Uh-Oh, He's Rolling!",
    description: "The machine cranks... pop! The egg bounces out and starts rolling away down the aisle!",
    image: "/src/assets/images/vending_scene_1782490713876.jpg",
    lyrics: "Out popped the egg with a bouncy bound, rolling quickly along the ground!",
    characterDialog: "Oh no! He bounced right past the basket and is rolling away! Wait for me, little Humpty!",
    safetyTip: "Never run in the store aisles! We walk with our safe-walking feet so we don't slip.",
    interactionPrompt: "Tap Humpty to help him bounce over the slippery puddle!",
    badge: "👟 Safe Walker Badge"
  },
  {
    id: 3,
    title: "Down the Aisles We Go!",
    description: "Lily walks carefully, following Humpty Dumpty as he zips around the shopping carts.",
    image: "/src/assets/images/fruits_scene_1782490730986.jpg",
    lyrics: "Through the aisles, round and round, chasing the rolling egg we found!",
    characterDialog: "Wow, he's super fast! But I am walking carefully, turning corner by corner. Watch out, shopping carts!",
    safetyTip: "Watch out for corners! Always slow down when turning corners to avoid shopping carts.",
    interactionPrompt: "Tap the helper signs to point the safe way for Humpty!",
    badge: "👀 Watchful Eyes Badge"
  },
  {
    id: 4,
    title: "Fruit & Veggie Fiesta!",
    description: "Humpty bounces over colorful crates of fresh apples, sweet oranges, and healthy broccoli.",
    image: "/src/assets/images/fruits_scene_1782490730986.jpg",
    lyrics: "Humpty Dumpty bounced with glee, past apples, grapes, and broccoli!",
    characterDialog: "Oh, look at all the colorful, yummy fruits! They make us so strong. Humpty, watch out for that big fruit tower!",
    safetyTip: "Eating colorful fruits and vegetables keeps our bodies healthy, strong, and ready for adventure!",
    interactionPrompt: "Tap and collect 3 red apples to keep the path clear and safe!",
    badge: "🍎 Fruit Hero Badge"
  },
  {
    id: 5,
    title: "Friendly Helpful Hands!",
    description: "Mr. Bear the helpful cashier and a friendly bunny join in to help steer Humpty safely.",
    image: "/src/assets/images/wall_scene_1782490745937.jpg",
    lyrics: "All the kind workers and animals too, tried to help catch him as he flew!",
    characterDialog: "Mr. Bear says: 'Don't worry, Lily! We can work together to guide him to safety!'",
    safetyTip: "If you ever get separated or need help in a store, look for a friendly store worker with a nametag or uniform.",
    interactionPrompt: "Wave at Mr. Bear to help create a soft safety net!",
    badge: "🤝 Teamwork Badge"
  },
  {
    id: 6,
    title: "The Great Fall",
    description: "Humpty bounces high onto a bread display wall, slips, and falls down to the floor. Crack!",
    image: "/src/assets/images/wall_scene_1782490745937.jpg",
    lyrics: "Humpty Dumpty sat on a wall, Humpty Dumpty had a great fall!",
    characterDialog: "Oh dear! Humpty climbed way too high on the display and tumbled down! Are you okay, Humpty?",
    safetyTip: "Never climb on shelves, display walls, or shopping carts. They are not for climbing and can be very dangerous.",
    interactionPrompt: "Place a soft safety pillow below Humpty to cushion his great fall!",
    badge: "🧠 Safety Thinker Badge"
  },
  {
    id: 7,
    title: "Putting Humpty Together Again!",
    description: "Lily, Mr. Bear, and the friendly bunny gather around. Working together, they mend Humpty's cracks.",
    image: "/src/assets/images/happy_ending_scene_1782490766705.jpg",
    lyrics: "All the king's horses and all the king's men, couldn't put Humpty together again. But caring friends and teamwork can!",
    characterDialog: "We've got colorful band-aids and warm smiles! Working together, we can fix anything. There you go, Humpty!",
    safetyTip: "Showing kindness, comforting those who are hurt, and working as a team can solve any big problem!",
    interactionPrompt: "Tap and place the colorful star band-aids onto Humpty to mend his cracks!",
    badge: "❤️ Kindness Badge"
  },
  {
    id: 8,
    title: "The Celebration Dance!",
    description: "Humpty Dumpty is fully mended, shiny and happy! Everyone sings and dances in celebration.",
    image: "/src/assets/images/happy_ending_scene_1782490766705.jpg",
    lyrics: "Humpty Dumpty is safe and sound, dancing with his happy friends around!",
    characterDialog: "Hooray! Humpty is all put together! Thank you everyone for helping. Let's sing and dance together!",
    safetyTip: "When we follow safety rules and look out for others, everyone stays happy and healthy!",
    interactionPrompt: "Tap the colorful floating music notes to make everyone do a victory dance!",
    badge: "🎉 Grocery Store Superstar!"
  }
];

export const SAFETY_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: "How should we move our feet when walking in a grocery store?",
    options: [
      "🏃 Running as fast as a racing car!",
      "👟 Walking safely with quiet, careful feet",
      "🛹 Riding a skateboard through the bakery"
    ],
    correctAnswerIndex: 1,
    explanation: "Walking safely helps prevent slipping, falling, or bumping into other shoppers!",
    emoji: "👟"
  },
  {
    id: 2,
    question: "If you ever lose your mommy or daddy in the store, who should you ask for help?",
    options: [
      "🐻 A friendly store worker with a nametag or uniform",
      "🚪 Run outside to the parking lot alone",
      "🤫 Hide behind a big tower of tissue boxes"
    ],
    correctAnswerIndex: 0,
    explanation: "Store cashiers and workers are helper friends! They will keep you safe and find your parents quickly.",
    emoji: "🐻"
  },
  {
    id: 3,
    question: "Is it safe to climb on shelves or display cases to reach toys or cookies?",
    options: [
      "🧗 Yes, climbing is super fun!",
      "🙅 No, climbing shelves is dangerous and they can fall down",
      "🤷 Only if no one is looking"
    ],
    correctAnswerIndex: 1,
    explanation: "Shelves are for displaying food, not climbing! Always ask an adult to help you reach high things safely.",
    emoji: "🙅"
  }
];

export const HEALTHY_FRUITS: FruitItem[] = [
  { id: "apple", name: "Red Apple", emoji: "🍎", color: "bg-red-100 border-red-400 text-red-600", isHealthy: true },
  { id: "banana", name: "Sweet Banana", emoji: "🍌", color: "bg-yellow-100 border-yellow-400 text-yellow-600", isHealthy: true },
  { id: "broccoli", name: "Green Broccoli", emoji: "🥦", color: "bg-green-100 border-green-400 text-green-600", isHealthy: true },
  { id: "strawberry", name: "Juicy Strawberry", emoji: "🍓", color: "bg-pink-100 border-pink-400 text-pink-600", isHealthy: true },
  { id: "candy", name: "Sticky Candy (Avoid!)", emoji: "🍬", color: "bg-purple-100 border-purple-400 text-purple-600", isHealthy: false },
  { id: "soda", name: "Fizzy Soda (Avoid!)", emoji: "🥤", color: "bg-blue-100 border-blue-400 text-blue-600", isHealthy: false }
];
