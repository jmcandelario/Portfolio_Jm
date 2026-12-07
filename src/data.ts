// ✏️ Everything on the page comes from this file. Replace the placeholder text, links and images with your own.
import { AboutMeData, Featured, Game, GameEngine, Link, MediaItem, MediaType, Platform } from "./types";

// Helpers: shots("folder", ["file1.jpg", ...]) for images in public/images/games/folder, video("YouTube id")
const shots = (folder: string, files: string[]): MediaItem[] =>
  files.map((f) => ({ source: `/images/games/${folder}/${f}`, type: MediaType.Image }));
const video = (id: string): MediaItem => ({ source: `https://www.youtube-nocookie.com/embed/${id}`, type: MediaType.YouTube });

export const PersonalInfo: AboutMeData = {
  name: "Jm Candelario",
  role: "Augma Verse",
  logo: "/images/Augma.png", // optional, e.g. "/images/logo.png". Without one, your initials are shown
  headline: "Hi, I'm Jm.",
  headlineHighlight: "Connecting the digital world with the real world.",
  introduction: "Hi! I'm Jm, a developer passionate about building interactive worlds and connecting digital experiences with the real world.",
  image: "/images/Mello_PFP.png",
  aboutImage: undefined, // optional second photo for the About section, defaults to image
  cvUrl: "/files/Jm_Resume.pdf", // set to undefined to hide the CV buttons
  aboutTitle: "Beyond the Screen",
  bio: [
    "My journey into game development started with my curiosity about how games work and how interactive worlds are created. What began as an interest grew into a passion for programming, designing gameplay mechanics.",
    "I've worked on different Game dev projects, including a roguelike game inspired by Philippine folklore, and I also hands-on experience as an AR / Game Programmer. These experiences helped me explore game development and immersive AR technology.",
    "I'm always looking to learn, and explore new possibilities in game and AR development. I'm interested in creating immersive experiences and working with people who share the same passion for building something meaningful.",
  ],
  skills: [
    { title: "Game development", items: ["Unity (2D / 3D)", "Gameplay programming", "AR Developement", "Game Design", "Level design", "Game Mechanics", "ScriptableObjects", "Pathfinding", ] },
    { title: "Engineering", items: ["C#", "C++", "Git", "WebAR", "Java", "Python", "Luau"] },
  ],
  stats: [
    { value: "7+", label: "Years making games" },
    { value: "2", label: "Games released" },
    { value: "PC · WebAR", label: "Platforms" },
  ],
  contactText: "I'm open to game development roles and collaborations. If you're hiring or building something cool, or just want to talk games, reach out.",
};

// Shown in the hero and the contact section. Remove the ones you don't use. Icons: see src/iconPaths.ts
export const socials: Link[] = [
  { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/jm-candelario-473985322/" },
  { icon: "github", label: "GitHub", url: "https://github.com/jmcandelario" },
  { icon: "itch", label: "itch.io", url: "https://kazellojm.itch.io/" },
  { icon: "youtube", label: "YouTube", url: "https://www.youtube.com/channel/UChiG6pbTVXtGP31kHEued9g" },
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/mk.gamedev_/" },
  { icon: "x", label: "Twitter", url: "https://x.com/KazuhaMell17005" },
];

// Optional big showcase for your main game. Set to undefined to hide it.
// It plays the game's first YouTube video. poster and logo are optional images.
export const featured: Featured | undefined = {
  game: "Your Main Game",
};

export const games: Game[] = [
  {
    name: "Your Main Game",
    description: "A short pitch for your game. What does the player do, and why is it fun? Two or three sentences are plenty.",
    genres: ["Action", "Shooter", "3D"],
    kind: "original",
    platforms: [Platform.Windows, Platform.Web],
    engine: GameEngine.Unity,
    links: [
      { icon: "steam", label: "Wishlist on Steam", url: "https://store.steampowered.com/" },
      { icon: "itch", label: "Play on itch.io", url: "https://YOUR_NAME.itch.io/YOUR_GAME" },
    ],
    media: [video("eDHgjaKh5f4"), ...shots("GAME_NAME", ["Screenshot_1.jpg", "Screenshot_2.jpg", "Screenshot_3.jpg", "Screenshot_4.jpg"])],
  },
  {
    name: "Game Jam Entry",
    description: "Made in 48 hours for a game jam. Mention the theme and what you built.",
    genres: ["Puzzle", "2D"],
    kind: "jam",
    platforms: [Platform.Web],
    engine: GameEngine.Godot,
    links: [{ icon: "itch", label: "Play on itch.io", url: "https://YOUR_NAME.itch.io/YOUR_GAME" }],
    source: { name: "Global Game Jam", url: "https://globalgamejam.org/" },
    media: shots("GAME_NAME", ["Screenshot_2.jpg", "Screenshot_1.jpg"]),
  },
  {
    name: "Mobile Game",
    description: "A mobile game with its store links and source code.",
    genres: ["Casual", "Idle"],
    kind: "original",
    platforms: [Platform.iOS, Platform.Android],
    engine: GameEngine.Unity,
    links: [
      { icon: "googleplay", label: "Google Play", url: "https://play.google.com/" },
      { icon: "appstore", label: "App Store", url: "https://www.apple.com/app-store/" },
      { icon: "github", label: "Source code", url: "https://github.com/YOUR_NAME/YOUR_REPO" },
    ],
    media: shots("GAME_NAME", ["Screenshot_3.jpg", "Screenshot_4.jpg"]),
  },
  {
    name: "Gravity Shift",
    description: "single-player, side-scrolling endless runner game.",
    genres: ["Endless Runner", "Action"],
    kind: "original",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [{ icon: "github", label: "Source code", url: "https://github.com/jmcandelario/Gravity_Shift" }],
    source: { name: "Course name (Udemy)", url: "https://www.udemy.com/" },
    media: [video("utvPxK5g8zc"), ...shots("GAME_NAME", ["GravityS2.png", "GravityS1.png"])],
  },
  {
    name: "Monkey Math",
    description: "Use your math skills to attack enemies with the correct number types.",
    genres: ["Educational", "Puzzle"],
    kind: "course",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [{ icon: "github", label: "Source code", url: "https://github.com/jmcandelario/Monkey_Math" }],
    source: { name: "Course name (Udemy)", url: "https://www.udemy.com/" },
    media: shots("GAME_NAME", ["MonkeyM1.png", "MonkeyM2.png", "MonkeyM3.png", "MonkeyM4.png"]),
  },
  {
    name: "Robo Strike",
    description: "Fight through enemy space platforms and survive intense robot battles.",
    genres: ["Shooter", "Action"],
    kind: "course",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [{ icon: "github", label: "Source code", url: "https://github.com/jmcandelario/Robo-Strike" }],
    source: { name: "Course name (Udemy)", url: "https://www.udemy.com/" },
    media: shots("GAME_NAME", ["RoboS1.png", "RoboS2.png", "RoboS3.png"]),
  },
  {
    name: "Void Survivor",
    description: "Survive against terrifying creatures in a dangerous forest by using weapons.",
    genres: ["Survival", "First-Person", "Action"],
    kind: "course",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [{ icon: "github", label: "Source code", url: "https://github.com/jmcandelario/Void-Survivor" }],
    source: { name: "Course name (Udemy)", url: "https://www.udemy.com/" },
    media: shots("GAME_NAME", ["VoidS1.png", "VoidS2.png", "VoidS3.png", "VoidS4.png"]),
  },
  {
    name: "Meow Jump",
    description: "Guide a cute cat across floating platforms as long as possible without falling into the water.",
    genres: ["Platformer", "Casual"],
    kind: "course",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [{ icon: "github", label: "Source code", url: "https://github.com/jmcandelario/Meow-Jump" }],
    source: { name: "Course name (Udemy)", url: "https://www.udemy.com/" },
    media: shots("GAME_NAME", ["MeowJ1.png", "MeowJ2.png", "MeowJ3.png",]),
  },

];
