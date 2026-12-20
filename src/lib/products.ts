export type Plan = {
  name: string;
  price: string;
  period: string;
  blurb: string;
  features: string[];
  highlight?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  accent: string; // tailwind gradient classes
  icon: string;
  features: { title: string; body: string }[];
  steps: string[];
  plans: Plan[];
  faqs: { q: string; a: string }[];
  stats: { value: string; label: string }[];
  quote: { text: string; name: string; role: string };
  demo?: string; // path to a live interactive demo (embedded on the product page)
  demoText?: string; // one-line intro shown above the live demo
};

export const company = {
  name: "Kestrel Works",
  tagline: "Sharp tools for small teams.",
  mission:
    "We build focused software that helps small teams, cities and students keep things running — without enterprise complexity or enterprise prices.",
  email: "hello@kestrelworks.app",
  founded: 2026,
};

const catalog: Product[] = [
  {
    slug: "pulse",
    name: "Kestrel Pulse",
    tagline: "Know your site is down before your customers do.",
    description:
      "Pulse watches your websites, APIs and cron jobs around the clock from multiple regions, and alerts you the moment something breaks — by email, SMS, Slack or webhook.",
    accent: "from-sky-400 to-indigo-500",
    icon: "M3 12h4l3-8 4 16 3-8h4",
    features: [
      { title: "1-minute checks", body: "HTTP, keyword, SSL and ping checks every 60 seconds from 6 global regions." },
      { title: "Instant alerts", body: "Email, SMS, Slack, Discord and webhooks — with smart retries to cut false alarms." },
      { title: "Public status pages", body: "A branded status page on your own domain, updated automatically." },
      { title: "Cron heartbeats", body: "Get notified when a scheduled job silently stops running." },
      { title: "Performance history", body: "Response-time charts and 90-day uptime reports you can share." },
      { title: "SSL & domain expiry", body: "Reminders 30, 14 and 3 days before certificates or domains lapse." },
    ],
    stats: [{ value: "99.99%", label: "Platform uptime" }, { value: "6", label: "Global regions" }, { value: "<60s", label: "Alert delivery" }, { value: "12k+", label: "Monitors running" }],
    quote: { text: "Pulse caught a checkout outage at 2am and pinged us before a single customer complained. It paid for itself in a week.", name: "Maya Okafor", role: "CTO, Acme Store" },
    steps: ["Add your URL", "Choose alert channels", "Sleep soundly"],
    plans: [
      { name: "Starter", price: "$0", period: "forever", blurb: "For side projects.", features: ["5 monitors", "5-minute checks", "Email alerts", "1 status page"] },
      { name: "Pro", price: "$19", period: "/month", blurb: "For growing businesses.", features: ["50 monitors", "1-minute checks", "SMS, Slack & webhooks", "Custom-domain status pages", "Cron heartbeats"], highlight: true },
      { name: "Team", price: "$49", period: "/month", blurb: "For agencies and teams.", features: ["200 monitors", "30-second checks", "5 team seats", "On-call schedules", "Priority support"] },
    ],
    faqs: [
      { q: "Do I need to install anything?", a: "No. Pulse checks your services from the outside, exactly like your visitors do." },
      { q: "Can I cancel anytime?", a: "Yes. Plans are month-to-month and you can downgrade to Starter at any time." },
      { q: "How do you avoid false alarms?", a: "A failure is confirmed from a second region before any alert is sent." },
    ],
  },
  {
    slug: "learn",
    name: "Kestrel Learn",
    tagline: "Sharp practice for student coders.",
    description:
      "Learn C, Python, Java and Node.js topic by topic: read a short lesson, predict the output of real code, and get an instant explanation of every answer, right or wrong.",
    accent: "from-emerald-400 to-teal-500",
    icon: "M12 3L2 8l10 5 10-5-10-5zM6 10.5V16c0 1 2.7 3 6 3s6-2 6-3v-5.5",
    demo: "/demos/learn.html",
    demoText: "The real practice app, running right here. Pick a language, open a topic and answer a question.",
    features: [
      { title: "Four languages", body: "C, Python, Java and Node.js in one place. Switch any time and each keeps its own score." },
      { title: "Topic by topic", body: "Variables, loops, arrays, pointers, functions, classes, async and more, one short lesson each." },
      { title: "Predict the output", body: "Real code snippets with multiple-choice answers, just like exam questions." },
      { title: "Instant explanations", body: "See why a wrong answer is wrong and why the right one works, the moment you click." },
      { title: "\"Teach me\" notes", body: "One click opens what it is, how it works, where it is used and how to write it." },
      { title: "Live score", body: "A score per topic and overall, in light or dark mode, so you know what to revise next." },
    ],
    stats: [{ value: "4", label: "Languages" }, { value: "25", label: "Topics" }, { value: "80", label: "Practice questions" }, { value: "Instant", label: "Explanations" }],
    quote: { text: "I finally understood pointers after the teach-me note and a few wrong answers explained properly. It feels like exam practice without the stress.", name: "Hira Ahmed", role: "CS student (sample)" },
    steps: ["Pick a language", "Read the lesson", "Answer and learn why"],
    plans: [
      { name: "Student", price: "$0", period: "forever", blurb: "For self-study.", features: ["All 4 languages", "Lessons and teach-me notes", "Instant explanations", "Live score"] },
      { name: "Plus", price: "$4", period: "/month", blurb: "For serious exam prep.", features: ["Saved progress", "Weak-topic review", "New topics every month", "Printable cheat sheets"], highlight: true },
      { name: "Classroom", price: "$19", period: "/month", blurb: "For teachers and study groups.", features: ["Up to 40 students", "Assign topics", "Class progress view", "Custom question sets", "Email support"] },
    ],
    faqs: [
      { q: "Do I need to sign up?", a: "No. Open the demo on this page, pick a language and start practising." },
      { q: "Which languages are covered?", a: "C, Python, Java and Node.js today, with more planned." },
      { q: "Are wrong answers explained?", a: "Yes. Every answer shows why it is right or why it is wrong, with the correct result." },
    ],
  },
  {
    slug: "bus-route",
    name: "Kestrel Bus Route",
    tagline: "Plan the smartest bus journey across the city.",
    description:
      "Bus Route finds the fewest-stop or lowest-fare journey across your transit network, shows every transfer and zone charge, and reroutes instantly when a stop closes.",
    accent: "from-orange-400 to-rose-500",
    icon: "M5 17h14M6 4h12a2 2 0 012 2v11H4V6a2 2 0 012-2zM4 11h16M8 19v2m8-2v2",
    demo: "/demos/bus-route.html",
    demoText: "The real planner, running right here. Pick stops, change modes, close a stop.",
    features: [
      { title: "Two smart modes", body: "Choose the fewest stops or the lowest fare — the planner ranks every option for you." },
      { title: "Clear fare breakdown", body: "See base fare, zone charges and transfer fees add up before you board." },
      { title: "Avoid a stop", body: "Skip a stop you don't want to use and get a new route instantly." },
      { title: "Live stop closures", body: "Close or reopen any stop and every journey updates in real time." },
      { title: "Animated live map", body: "A bus drives the chosen route on the map, with stop-by-stop directions." },
      { title: "See how it thinks", body: "A step-by-step search viewer shows the queue, visited stops and parents." },
    ],
    stats: [{ value: "<1s", label: "Route calculation" }, { value: "2", label: "Route modes" }, { value: "4", label: "Fare zones" }, { value: "Live", label: "Stop closures" }],
    quote: { text: "Riders used to ask us the cheapest way across town all day. Now they plan it themselves and the questions have nearly stopped.", name: "Sana Malik", role: "Operations lead, City Transit (sample)" },
    steps: ["Pick start & destination", "Choose fewest stops or lowest fare", "Ride the best route"],
    plans: [
      { name: "Rider", price: "$0", period: "forever", blurb: "For everyday commuters.", features: ["Plan unlimited journeys", "Both route modes", "Fare breakdown", "Live map"] },
      { name: "Operator", price: "$39", period: "/month", blurb: "For small bus operators.", features: ["Up to 50 stops", "Live stop closures", "Embeddable planner", "Custom fare rules", "Email support"], highlight: true },
      { name: "City", price: "$149", period: "/month", blurb: "For city-wide networks.", features: ["Unlimited stops & lines", "Admin dashboard", "API access", "Zone & transfer pricing", "Priority support"] },
    ],
    faqs: [
      { q: "Can I try it before I sign up?", a: "Yes — the live demo on this page is the real planner running on a sample ten-stop network." },
      { q: "Can I use my own stops and fares?", a: "Operator and City plans let you load your own stops, lines, zones and fare rules." },
      { q: "What happens when a stop closes?", a: "Mark it closed in the admin panel and every journey is recalculated instantly." },
    ],
  },
];

// Display order on the site: Bus Route first, then Pulse, then Learn.
const order = ["bus-route", "pulse", "learn"];
export const products: Product[] = order.map((slug) => catalog.find((p) => p.slug === slug)!);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
