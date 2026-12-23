// The app catalogue shown on the home page. Edit this file to add an app,
// change a status, or add links (website, App Store) as they go live.
//
// icon: a file in public/apps/. Leave it out to show a coloured monogram.

export type AppStatus = "Available" | "Coming soon" | "In development";

export type AppEntry = {
  name: string;
  tagline: string;
  description: string;
  /** One sentence on what the AI does in this app. */
  ai?: string;
  platforms: string[];
  status: AppStatus;
  icon?: string;
  /** Monogram colours, used only when there's no icon. */
  monogram?: [string, string];
  links?: { label: string; href: string }[];
};

export const apps: AppEntry[] = [
  {
    name: "Posely",
    tagline: "An AI photo coach in your camera",
    description:
      "Point the camera at a scene and Posely suggests three shots: where to stand, how high to hold the phone, which lens to use, and how to pose. It sets up the camera for you, then guides you live until the shot lines up.",
    ai: "A vision model reads the scene and plans each shot. On-device tracking shows a guide silhouette and level while you shoot.",
    platforms: ["iPhone"],
    status: "Coming soon",
    icon: "/apps/posely.png",
  },
  {
    name: "Receipt Tracker",
    tagline: "Scan receipts, see where the money goes",
    description:
      "Scan a paper receipt and the merchant, date, total and tax fill themselves in. Group receipts by trip or project, see spending at a glance, and export reports when tax time comes.",
    ai: "AI reads each receipt's fields, with on-device text recognition and Apple Intelligence as an offline fallback.",
    platforms: ["iPhone"],
    status: "Available",
    icon: "/apps/receipt-tracker.png",
    links: [
      { label: "Website", href: "https://receipttracker.jtechlabs.ca/" },
      { label: "App Store", href: "https://apps.apple.com/app/receipt-tracker/id6754727047" },
    ],
  },
  {
    name: "SnipShelf",
    tagline: "Code snippets, Markdown and a key vault",
    description:
      "A home for the code you reuse, with syntax highlighting, Markdown notes and iCloud sync across Mac, iPad and iPhone. An encrypted vault keeps API keys and tokens safe on the device.",
    ai: "Apple's on-device model suggests a title, summary and tags for each snippet and detects its language.",
    platforms: ["Mac", "iPad", "iPhone"],
    status: "Available",
    icon: "/apps/snipshelf.png",
    links: [
      { label: "Website", href: "https://snipshelf.jtechlabs.ca/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/snipshelf-code-snippets/id6838773711" },
    ],
  },
  {
    name: "Motion Party",
    tagline: "Active camera games for kids",
    description:
      "41 games for ages 4 to 8 where your body is the controller: jump, reach, dance and learn. Two players can play side by side on iPad. No ads and no subscription.",
    ai: "On-device body-pose detection follows every jump and wave through the front camera.",
    platforms: ["iPhone", "iPad"],
    status: "Available",
    icon: "/apps/motion-party.png",
    links: [
      { label: "Website", href: "https://motionparty.jtechlabs.ca/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/motion-party-camera-games/id6836651197" },
    ],
  },
  {
    name: "Mantel",
    tagline: "Photo frame and night clock for iPad",
    description:
      "Give a spare iPad a second life. Mantel plays your albums as a slideshow with an elegant clock on top, and dims at night. Free, with no ads and no tracking.",
    ai: "On-device face detection crops each photo so the people in it stay in frame.",
    platforms: ["iPad"],
    status: "Available",
    icon: "/apps/mantel.png",
    links: [
      { label: "Website", href: "https://mantel.jtechlabs.ca/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/mantel-photo-frame-clock/id6838188092" },
    ],
  },
  {
    name: "Screenshot Inbox",
    tagline: "Turn screenshots into things to do",
    description:
      "Screenshots pile up with tickets, addresses, codes and reminders inside. This app reads each one, sorts it into a category and suggests the to-do hiding in it, so nothing gets lost in the camera roll.",
    ai: "Text recognition and sorting run on the device. Questions about your screenshots are answered by Apple Intelligence.",
    platforms: ["iPhone"],
    status: "In development",
    monogram: ["#6366f1", "#06b6d4"],
  },
  {
    name: "Restock",
    tagline: "Know what you have. Buy what you need.",
    description:
      "Track what's in the pantry and the cupboard, get a shopping list of what's running low, and share it with everyone who shops. Trip history and receipts show where the money went.",
    platforms: ["iPhone"],
    status: "In development",
    monogram: ["#10b981", "#84cc16"],
  },
];
