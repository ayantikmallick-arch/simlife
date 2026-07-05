import { Job, MCQQuestion } from "./types";

export const MALE_NAMES = [
  "James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles",
  "Christopher", "Daniel", "Matthew", "Anthony", "Mark", "Donald", "Steven", "Paul", "Andrew", "Joshua",
  "Kenneth", "Kevin", "Brian", "George", "Timothy", "Ronald", "Edward", "Jason", "Jeffrey", "Ryan",
  "Jacob", "Gary", "Nicholas", "Eric", "Jonathan", "Stephen", "Larry", "Justin", "Scott", "Brandon",
  "Benjamin", "Samuel", "Gregory", "Alexander", "Frank", "Patrick", "Raymond", "Jack", "Dennis", "Jerry"
];

export const FEMALE_NAMES = [
  "Mary", "Patricia", "Jennifer", "Linda", "Elizabeth", "Barbara", "Susan", "Jessica", "Sarah", "Karen",
  "Lisa", "Nancy", "Betty", "Margaret", "Sandra", "Ashley", "Kimberly", "Emily", "Donna", "Michelle",
  "Carol", "Amanda", "Dorothy", "Melissa", "Deborah", "Stephanie", "Rebecca", "Sharon", "Laura", "Cynthia",
  "Kathleen", "Amy", "Angela", "Shirley", "Anna", "Ruth", "Brenda", "Pamela", "Virginia", "Katherine",
  "Nicole", "Catherine", "Christine", "Samantha", "Debra", "Janet", "Rachel", "Carolyn", "Emma", "Maria"
];

export const LAST_NAMES = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson"
];

export const QUALITIES = [
  "Funny", "Loyal", "Ambitious", "Kind", "Creative", "Athletic", "Intellectual", 
  "Adventurous", "Romantic", "Witty", "Caring", "Confident", "Mysterious", "Easygoing"
];

export const JOBS: Job[] = [
  { id: "j1", title: "Janitor", salary: 18000, requiredEducation: "none", icon: "🧹" },
  { id: "j2", title: "Fast Food Worker", salary: 20000, requiredEducation: "none", icon: "🍔" },
  { id: "j3", title: "Retail Worker", salary: 22000, requiredEducation: "none", icon: "🏪" },
  { id: "j4", title: "Driver", salary: 28000, requiredEducation: "none", icon: "🚗" },
  { id: "j5", title: "Hairdresser", salary: 30000, requiredEducation: "high", icon: "💇" },
  { id: "j6", title: "Call Center Agent", salary: 32000, requiredEducation: "high", icon: "📞" },
  { id: "j7", title: "Construction Worker", salary: 35000, requiredEducation: "high", icon: "🏗️" },
  { id: "j8", title: "Junior Analyst", salary: 55000, requiredEducation: "university", icon: "📊" },
  { id: "j9", title: "Marketing Executive", salary: 60000, requiredEducation: "university", icon: "📢" },
  { id: "j10", title: "Researcher", salary: 75000, requiredEducation: "Biology", icon: "🔬" },
  { id: "j11", title: "Business Manager", salary: 80000, requiredEducation: "Business", icon: "💼" },
  { id: "j12", title: "Civil Engineer", salary: 85000, requiredEducation: "Engineering", icon: "🔧" },
  { id: "j13", title: "Cybersecurity Analyst", salary: 90000, requiredEducation: "Computer Science", icon: "🔐" },
  { id: "j14", title: "Scientist", salary: 95000, requiredEducation: "Biology", icon: "🧪" },
  { id: "j15", title: "Software Developer", salary: 95000, requiredEducation: "Computer Science", icon: "👨‍💻" },
  { id: "j16", title: "Financial Advisor", salary: 100000, requiredEducation: "Business", icon: "📈" },
  { id: "j17", title: "Aerospace Engineer", salary: 110000, requiredEducation: "Engineering", icon: "🚀" },
  { id: "j18", title: "Lawyer", salary: 150000, requiredEducation: "Law", icon: "⚖️" },
  { id: "j19", title: "Doctor", salary: 180000, requiredEducation: "Medicine", icon: "🩺" },
  { id: "j20", title: "Judge", salary: 200000, requiredEducation: "Law", yearsRequired: 10, icon: "👨‍⚖️" },
  { id: "j21", title: "Surgeon", salary: 250000, requiredEducation: "Medicine", yearsRequired: 5, icon: "🏥" },
];

export const UNIVERSITY_MAJORS = [
  { id: "Law", name: "Law", cost: 50000, icon: "🏛️", years: 6 },
  { id: "Medicine", name: "Medicine", cost: 60000, icon: "🏥", years: 8 },
  { id: "Computer Science", name: "Computer Science", cost: 35000, icon: "💻", years: 4 },
  { id: "Business", name: "Business", cost: 30000, icon: "📊", years: 4 },
  { id: "Fine Arts", name: "Fine Arts", cost: 20000, icon: "🎨", years: 4 },
  { id: "Biology", name: "Biology", cost: 40000, icon: "🔬", years: 4 },
  { id: "Engineering", name: "Engineering", cost: 45000, icon: "🏗️", years: 4 },
  { id: "Literature", name: "Literature", cost: 18000, icon: "📝", years: 4 },
  { id: "Mathematics", name: "Mathematics", cost: 32000, icon: "🧮", years: 4 },
  { id: "Performing Arts", name: "Performing Arts", cost: 22000, icon: "🎭", years: 4 },
  { id: "Political Science", name: "Political Science", cost: 28000, icon: "🌍", years: 4 },
  { id: "Psychology", name: "Psychology", cost: 25000, icon: "🧠", years: 4 },
];

// ─── RANDOM LIFE EVENTS ────────────────────────────────────────────────────
// Each entry: [description, category, icon, healthDelta, happinessDelta, moneyDelta]
// moneyDelta can be a fixed number or a multiplier string like "x0.1" (% of current money)
export type RandomEvent = {
  desc: string;
  cat: 'health' | 'finance' | 'life' | 'career' | 'family' | 'relationship' | 'education';
  icon: string;
  health?: number;
  happiness?: number;
  money?: number;
  minAge?: number;
  maxAge?: number;
  requiresJob?: boolean;
  requiresMoney?: number;
  requiresPartner?: boolean;
  requiresChild?: boolean;
};

export const RANDOM_EVENTS: RandomEvent[] = [
  // ── Health ──
  { desc: 'I caught a nasty cold and was bedridden for a week.', cat: 'health', icon: '🤒', health: -10, happiness: -5 },
  { desc: 'I got food poisoning from a sketchy restaurant.', cat: 'health', icon: '🤢', health: -12, happiness: -8 },
  { desc: 'I twisted my ankle tripping over my own feet.', cat: 'health', icon: '🦶', health: -8, happiness: -5 },
  { desc: 'I had a severe allergic reaction to something I ate.', cat: 'health', icon: '😵', health: -15, happiness: -10 },
  { desc: 'I started a new workout routine and feel amazing.', cat: 'health', icon: '💪', health: 10, happiness: 8 },
  { desc: 'I got a full health checkup — everything looks great!', cat: 'health', icon: '✅', health: 5, happiness: 5 },
  { desc: 'I had a minor car accident but walked away unhurt.', cat: 'health', icon: '🚗', health: -5, happiness: -15, money: -800 },
  { desc: 'I started meditating every morning.', cat: 'health', icon: '🧘', health: 5, happiness: 10 },
  { desc: 'I pulled my back moving furniture.', cat: 'health', icon: '😬', health: -10, happiness: -8 },
  { desc: 'I ran my first 5K race!', cat: 'health', icon: '🏃', health: 8, happiness: 12, minAge: 14 },
  { desc: 'I got a seasonal flu shot and stayed healthy all winter.', cat: 'health', icon: '💉', health: 5 },
  { desc: 'I broke my wrist skateboarding.', cat: 'health', icon: '🛹', health: -20, happiness: -10, money: -500, maxAge: 30 },
  { desc: 'I quit junk food and feel much better.', cat: 'health', icon: '🥗', health: 8, happiness: 5, minAge: 16 },
  { desc: 'A mystery rash appeared. The doctor said it was stress.', cat: 'health', icon: '😰', health: -5, happiness: -8 },
  { desc: 'I donated blood and got a free juice box.', cat: 'health', icon: '🩸', health: -3, happiness: 5, minAge: 18 },
  { desc: 'I had a terrible migraine that lasted two days.', cat: 'health', icon: '🤕', health: -8, happiness: -10 },
  { desc: 'I started drinking more water and feel great.', cat: 'health', icon: '💧', health: 6, happiness: 4 },
  { desc: 'I slipped on ice and bruised my pride (and hip).', cat: 'health', icon: '🧊', health: -8, happiness: -5 },
  { desc: 'I had dental surgery. Not fun.', cat: 'health', icon: '🦷', health: -5, happiness: -10, money: -600 },
  { desc: 'I have been getting great sleep lately.', cat: 'health', icon: '😴', health: 7, happiness: 6 },
  { desc: 'I started taking vitamins every day.', cat: 'health', icon: '💊', health: 5 },
  { desc: 'I had a nasty eye infection.', cat: 'health', icon: '👁️', health: -8, happiness: -6, money: -200 },
  { desc: 'I burned my hand cooking and had to go to urgent care.', cat: 'health', icon: '🔥', health: -10, happiness: -8, money: -300 },
  { desc: 'I adopted a morning jog habit and love it.', cat: 'health', icon: '🌅', health: 10, happiness: 8 },
  { desc: 'I got a stress-induced stomach ulcer. Slow down!', cat: 'health', icon: '😣', health: -12, happiness: -10, money: -400, minAge: 30 },
  { desc: 'I got reading glasses — the world is clearer now.', cat: 'health', icon: '👓', health: 3, happiness: 5, money: -200, minAge: 35 },
  { desc: 'I had a suspicious mole removed. Thankfully benign.', cat: 'health', icon: '🔬', health: 2, happiness: -5, money: -400, minAge: 30 },
  { desc: 'I developed a bad posture habit from too much screen time.', cat: 'health', icon: '🪑', health: -6, happiness: -4 },
  { desc: 'I went hiking and it was incredibly refreshing.', cat: 'health', icon: '🏔️', health: 8, happiness: 12, minAge: 12 },
  { desc: 'My cholesterol is high. The doctor told me to watch my diet.', cat: 'health', icon: '🩺', health: -5, minAge: 40 },

  // ── Finance ──
  { desc: 'I found $50 in an old jacket pocket.', cat: 'finance', icon: '💵', money: 50, happiness: 5 },
  { desc: 'I won a small lottery prize — $500!', cat: 'finance', icon: '🎰', money: 500, happiness: 10, minAge: 18 },
  { desc: 'My car broke down and cost a fortune to repair.', cat: 'finance', icon: '🔧', money: -1200, happiness: -10, requiresMoney: 500 },
  { desc: 'I got scammed online and lost $300.', cat: 'finance', icon: '🎣', money: -300, happiness: -15, minAge: 16 },
  { desc: 'I sold some old stuff online and made $400.', cat: 'finance', icon: '📦', money: 400, happiness: 5 },
  { desc: 'I got a tax refund this year!', cat: 'finance', icon: '💰', money: 600, happiness: 8, minAge: 18 },
  { desc: 'I had to pay an unexpected medical bill.', cat: 'finance', icon: '🏥', money: -800, happiness: -8 },
  { desc: 'My stock investment paid off nicely.', cat: 'finance', icon: '📈', money: 1500, happiness: 12, minAge: 18, requiresMoney: 1000 },
  { desc: 'My stock investment tanked.', cat: 'finance', icon: '📉', money: -1000, happiness: -10, minAge: 18, requiresMoney: 1000 },
  { desc: 'I impulse-bought a gadget I didn\'t need.', cat: 'finance', icon: '🛒', money: -250, happiness: 3, minAge: 16 },
  { desc: 'I got a cash gift from a relative.', cat: 'finance', icon: '🎁', money: 300, happiness: 8 },
  { desc: 'My identity was stolen. Spent weeks resolving it.', cat: 'finance', icon: '🪪', money: -500, happiness: -20, minAge: 18 },
  { desc: 'I negotiated a lower rent and saved money.', cat: 'finance', icon: '🏠', money: 400, happiness: 8, minAge: 18 },
  { desc: 'I lent money to a friend and they never paid me back.', cat: 'finance', icon: '🤝', money: -200, happiness: -10, minAge: 16 },
  { desc: 'I found a great deal on a second-hand item.', cat: 'finance', icon: '🛍️', money: 150, happiness: 5 },
  { desc: 'I had to pay a parking fine.', cat: 'finance', icon: '🚔', money: -100, happiness: -5, minAge: 18 },
  { desc: 'I got a surprise bonus from work!', cat: 'finance', icon: '🤑', money: 2000, happiness: 15, requiresJob: true },
  { desc: 'I accidentally overdrafted my bank account.', cat: 'finance', icon: '🏦', money: -150, happiness: -10, minAge: 18 },
  { desc: 'I started a side hustle selling handmade items online.', cat: 'finance', icon: '🎨', money: 600, happiness: 10, minAge: 18 },
  { desc: 'I had to pay for a plumbing emergency.', cat: 'finance', icon: '🪠', money: -900, happiness: -8, minAge: 20 },
  { desc: 'I won a raffle at the local fair.', cat: 'finance', icon: '🎟️', money: 200, happiness: 10 },
  { desc: 'I got a speeding ticket.', cat: 'finance', icon: '🚓', money: -250, happiness: -8, minAge: 18 },
  { desc: 'An anonymous benefactor paid for my coffee for a month.', cat: 'finance', icon: '☕', money: 50, happiness: 10 },
  { desc: 'I found a $100 bill blowing around in a parking lot.', cat: 'finance', icon: '💨', money: 100, happiness: 8 },
  { desc: 'My cryptocurrency doubled in value!', cat: 'finance', icon: '🪙', money: 800, happiness: 12, minAge: 18, requiresMoney: 500 },
  { desc: 'My cryptocurrency lost most of its value.', cat: 'finance', icon: '💸', money: -700, happiness: -12, minAge: 18 },

  // ── Social / Life ──
  { desc: 'I made a new best friend.', cat: 'life', icon: '🤗', happiness: 15 },
  { desc: 'I had a huge argument with my neighbor.', cat: 'life', icon: '😤', happiness: -10 },
  { desc: 'I went on a spontaneous road trip.', cat: 'life', icon: '🚗', happiness: 15, money: -400, minAge: 18 },
  { desc: 'I tried a new cuisine and loved it.', cat: 'life', icon: '🍜', happiness: 5 },
  { desc: 'I binge-watched an entire series in one weekend.', cat: 'life', icon: '📺', happiness: 8 },
  { desc: 'I volunteered at a local shelter and it was fulfilling.', cat: 'life', icon: '🐕', happiness: 12, minAge: 14 },
  { desc: 'I learned to play a new song on guitar.', cat: 'life', icon: '🎸', happiness: 10 },
  { desc: 'I got into a heated argument on social media.', cat: 'life', icon: '📱', happiness: -8 },
  { desc: 'I attended a concert and had an amazing time.', cat: 'life', icon: '🎵', happiness: 15, money: -120, minAge: 14 },
  { desc: 'I took up painting as a hobby.', cat: 'life', icon: '🎨', happiness: 10 },
  { desc: 'I traveled abroad and came back with a new perspective.', cat: 'life', icon: '✈️', happiness: 20, money: -2000, minAge: 18 },
  { desc: 'I moved to a new apartment and love the neighborhood.', cat: 'life', icon: '📦', happiness: 12, money: -800, minAge: 18 },
  { desc: 'I witnessed a minor car accident and had to give a statement.', cat: 'life', icon: '🚨', happiness: -5 },
  { desc: 'I started learning a new language.', cat: 'life', icon: '🌍', happiness: 8, minAge: 12 },
  { desc: 'I stayed up until 4am reading a great book.', cat: 'life', icon: '📚', happiness: 8, health: -3 },
  { desc: 'I got into a hobby of collecting rare things.', cat: 'life', icon: '🧩', happiness: 10, money: -200 },
  { desc: 'I took a cooking class and now I\'m a kitchen wizard.', cat: 'life', icon: '👨‍🍳', happiness: 12, money: -150, minAge: 16 },
  { desc: 'I accidentally started a kitchen fire. No injuries, just shame.', cat: 'life', icon: '🔥', happiness: -10, health: -3 },
  { desc: 'I adopted a daily journaling habit.', cat: 'life', icon: '📔', happiness: 8 },
  { desc: 'I went camping in the woods alone. Peaceful.', cat: 'life', icon: '⛺', happiness: 12, health: 5, money: -100, minAge: 18 },
  { desc: 'I discovered a new hobby: birdwatching. Very relaxing.', cat: 'life', icon: '🦜', happiness: 8 },
  { desc: 'I got tickets to a local sports game and cheered loudly.', cat: 'life', icon: '🏟️', happiness: 12, money: -80, minAge: 10 },
  { desc: 'I had a dream about flying. It was spectacular.', cat: 'life', icon: '🌙', happiness: 5 },
  { desc: 'I organized a house party and everyone had a great time.', cat: 'life', icon: '🥂', happiness: 15, money: -300, minAge: 18 },
  { desc: 'I baked a cake from scratch. It actually tasted good!', cat: 'life', icon: '🎂', happiness: 10 },
  { desc: 'I visited a new city for the weekend.', cat: 'life', icon: '🏙️', happiness: 12, money: -500, minAge: 16 },
  { desc: 'I got lost in a new city and stumbled on something amazing.', cat: 'life', icon: '🗺️', happiness: 10, minAge: 16 },
  { desc: 'I reconnected with an old friend I hadn\'t spoken to in years.', cat: 'life', icon: '📞', happiness: 12, minAge: 16 },
  { desc: 'I tried a new extreme sport and nearly gave myself a heart attack.', cat: 'life', icon: '🪂', happiness: 15, health: -5, money: -200, minAge: 18 },
  { desc: 'I started growing vegetables in my garden.', cat: 'life', icon: '🥦', happiness: 8, minAge: 20 },
  { desc: 'I got super into a new video game for a few months.', cat: 'life', icon: '🎮', happiness: 10 },
  { desc: 'I went fishing and caught absolutely nothing.', cat: 'life', icon: '🎣', happiness: 5 },
  { desc: 'I had a phase of obsessive puzzle-solving. Finished 3 jigsaws.', cat: 'life', icon: '🧩', happiness: 7 },
  { desc: 'I started a blog. Ten people read it.', cat: 'life', icon: '💻', happiness: 5, minAge: 16 },

  // ── Career ──
  { desc: 'My boss gave me excellent feedback at my annual review.', cat: 'career', icon: '⭐', happiness: 12, requiresJob: true },
  { desc: 'I had a terrible performance review and felt demoralized.', cat: 'career', icon: '😔', happiness: -15, requiresJob: true },
  { desc: 'A coworker took credit for my project. Infuriating.', cat: 'career', icon: '😠', happiness: -12, requiresJob: true },
  { desc: 'I was employee of the month!', cat: 'career', icon: '🏆', happiness: 15, money: 300, requiresJob: true },
  { desc: 'There were layoff rumors at work. Nerve-wracking.', cat: 'career', icon: '😰', happiness: -10, requiresJob: true },
  { desc: 'I completed a professional certification online.', cat: 'career', icon: '📜', happiness: 10, money: -200, minAge: 18 },
  { desc: 'I had an awkward incident at the office holiday party.', cat: 'career', icon: '🎄', happiness: -8, requiresJob: true },
  { desc: 'I pitched an idea to my boss and they loved it.', cat: 'career', icon: '💡', happiness: 12, requiresJob: true },
  { desc: 'I got a side project published in an industry newsletter.', cat: 'career', icon: '📰', happiness: 15, money: 200, requiresJob: true },
  { desc: 'I mentored a new colleague and it felt great.', cat: 'career', icon: '🤝', happiness: 10, requiresJob: true },
  { desc: 'I had to work overtime all month. Exhausting.', cat: 'career', icon: '⏰', happiness: -10, money: 500, requiresJob: true },
  { desc: 'My boss retired and a new one was appointed. Uncertain times.', cat: 'career', icon: '🔄', happiness: -5, requiresJob: true },
  { desc: 'I attended a professional conference and made great connections.', cat: 'career', icon: '🎤', happiness: 10, money: -300, requiresJob: true },
  { desc: 'I got a glowing LinkedIn recommendation from a colleague.', cat: 'career', icon: '💼', happiness: 8, requiresJob: true },
  { desc: 'There was a big office drama and I somehow got dragged in.', cat: 'career', icon: '🎭', happiness: -10, requiresJob: true },
  { desc: 'I was headhunted by another company but decided to stay.', cat: 'career', icon: '📧', happiness: 8, requiresJob: true },
  { desc: 'I had a brilliant idea in the shower that helped at work.', cat: 'career', icon: '🚿', happiness: 10, requiresJob: true },
  { desc: 'I lost my wallet and had to cancel all my cards. What a week.', cat: 'career', icon: '👝', money: -100, happiness: -12 },
  { desc: 'I accidentally sent an embarrassing email to the whole company.', cat: 'career', icon: '📧', happiness: -15, requiresJob: true },

  // ── School ──
  { desc: 'I won a science fair with my volcano project.', cat: 'education', icon: '🔬', happiness: 15, maxAge: 15 },
  { desc: 'I was elected class president!', cat: 'education', icon: '🗳️', happiness: 15, maxAge: 18 },
  { desc: 'I failed a major test and felt terrible.', cat: 'education', icon: '📉', happiness: -12, maxAge: 22 },
  { desc: 'I got into a fight at school and served detention.', cat: 'education', icon: '✏️', happiness: -10, maxAge: 18 },
  { desc: 'I was bullied this year and didn\'t know how to handle it.', cat: 'education', icon: '😢', happiness: -15, health: -5, maxAge: 18 },
  { desc: 'I won an academic award and was praised in assembly.', cat: 'education', icon: '🏅', happiness: 15, maxAge: 22 },
  { desc: 'I got caught cheating on a quiz. Embarrassing.', cat: 'education', icon: '🙈', happiness: -12, maxAge: 22 },
  { desc: 'My school put on a play and I had a leading role.', cat: 'education', icon: '🎭', happiness: 12, maxAge: 18 },
  { desc: 'I formed a study group and we all aced the exam.', cat: 'education', icon: '📚', happiness: 10, maxAge: 24 },
  { desc: 'A teacher inspired me in a way I\'ll never forget.', cat: 'education', icon: '👩‍🏫', happiness: 12, maxAge: 22 },
  { desc: 'I skipped class to hang out with friends.', cat: 'education', icon: '🌳', happiness: 8, health: 3, maxAge: 20 },

  // ── Childhood / Teen ──
  { desc: 'I got my first bicycle and rode around the neighborhood all day.', cat: 'life', icon: '🚲', happiness: 15, maxAge: 12 },
  { desc: 'I got grounded for a whole month. The injustice.', cat: 'life', icon: '😤', happiness: -12, maxAge: 16 },
  { desc: 'I had my first sleepover and stayed up all night.', cat: 'life', icon: '🌙', happiness: 12, maxAge: 14 },
  { desc: 'I learned to ride a bike without training wheels!', cat: 'life', icon: '🚲', happiness: 12, maxAge: 10 },
  { desc: 'I got into a water balloon fight and had the best day ever.', cat: 'life', icon: '💦', happiness: 15, maxAge: 13 },
  { desc: 'I discovered my favorite band and listened to them obsessively.', cat: 'life', icon: '🎧', happiness: 12, maxAge: 20 },
  { desc: 'I had my first crush. Terrifying and exhilarating.', cat: 'life', icon: '😍', happiness: 15, minAge: 12, maxAge: 18 },
  { desc: 'I got a part-time job to save up money.', cat: 'life', icon: '🛒', happiness: 8, money: 1200, minAge: 16, maxAge: 22 },
  { desc: 'I attended prom and it was actually magical.', cat: 'life', icon: '💃', happiness: 18, money: -200, minAge: 16, maxAge: 18 },
  { desc: 'I went to summer camp and made lifelong friends.', cat: 'life', icon: '🏕️', happiness: 18, maxAge: 16 },
  { desc: 'I finally beat that impossible video game level.', cat: 'life', icon: '🕹️', happiness: 15, maxAge: 18 },
  { desc: 'I got my driver\'s license!', cat: 'life', icon: '🪪', happiness: 20, minAge: 16, maxAge: 20 },

  // ── Elderly ──
  { desc: 'I retired from work and started enjoying the quiet life.', cat: 'career', icon: '🏖️', happiness: 20, minAge: 60, maxAge: 70 },
  { desc: 'I joined a seniors\' book club and love the discussions.', cat: 'life', icon: '📖', happiness: 10, minAge: 60 },
  { desc: 'My joints ache more often these days.', cat: 'health', icon: '🦴', health: -8, minAge: 60 },
  { desc: 'I got a hearing aid. Sounds like a whole new world.', cat: 'health', icon: '👂', health: 5, happiness: 5, money: -800, minAge: 65 },
  { desc: 'I started writing my memoirs.', cat: 'life', icon: '📝', happiness: 10, minAge: 60 },
  { desc: 'I traveled somewhere I\'d always wanted to see before it was too late.', cat: 'life', icon: '🌍', happiness: 20, money: -3000, minAge: 60 },
  { desc: 'I had a knee replacement surgery and recovered well.', cat: 'health', icon: '🦿', health: 10, money: -5000, minAge: 55 },
  { desc: 'I had a mild heart scare. Doctors say I need to relax more.', cat: 'health', icon: '❤️', health: -15, happiness: -10, money: -2000, minAge: 55 },
  { desc: 'I started bingo night at the community center. Ruthlessly competitive.', cat: 'life', icon: '🎱', happiness: 10, minAge: 60 },

  // ── Relationship ──
  { desc: 'My partner and I had a huge argument but made up and grew closer.', cat: 'relationship', icon: '💬', happiness: -5, requiresPartner: true },
  { desc: 'My partner surprised me with a thoughtful gift.', cat: 'relationship', icon: '🎁', happiness: 15, requiresPartner: true },
  { desc: 'My partner and I went on a lovely weekend trip.', cat: 'relationship', icon: '🌅', happiness: 15, money: -500, requiresPartner: true },
  { desc: 'My partner forgot our anniversary and I was not pleased.', cat: 'relationship', icon: '😤', happiness: -10, requiresPartner: true },
  { desc: 'My partner and I cooked a fancy dinner together.', cat: 'relationship', icon: '🍝', happiness: 12, requiresPartner: true },
  { desc: 'My partner and I went through a rough patch.', cat: 'relationship', icon: '😕', happiness: -12, requiresPartner: true },
  { desc: 'My child did something incredibly sweet that made me cry happy tears.', cat: 'family', icon: '👶', happiness: 18, requiresChild: true },
  { desc: 'My child broke an expensive vase. Proudly denied it.', cat: 'family', icon: '🏺', happiness: -5, money: -200, requiresChild: true },
  { desc: 'My child got into a great school program!', cat: 'family', icon: '🏫', happiness: 15, requiresChild: true },
  { desc: 'My child came to me with a problem and trusted me completely.', cat: 'family', icon: '🤗', happiness: 18, requiresChild: true },

  // ── Misc / Quirky ──
  { desc: 'A pigeon stole my sandwich at lunch. No survivors.', cat: 'life', icon: '🐦', happiness: -5 },
  { desc: 'I locked myself out of my house at midnight.', cat: 'life', icon: '🔑', money: -150, happiness: -8 },
  { desc: 'I accidentally liked a photo from 5 years ago on someone\'s profile. Horror.', cat: 'life', icon: '😱', happiness: -5, minAge: 14 },
  { desc: 'I won an argument on the internet. Completely pointless but satisfying.', cat: 'life', icon: '🏆', happiness: 5 },
  { desc: 'I sneezed while drinking coffee and covered my laptop screen.', cat: 'life', icon: '☕', happiness: -5, money: -100 },
  { desc: 'A fortune cookie gave me suspiciously specific life advice.', cat: 'life', icon: '🥠', happiness: 5 },
  { desc: 'I waved back at someone who wasn\'t waving at me.', cat: 'life', icon: '👋', happiness: -3 },
  { desc: 'I pronounced a word wrong in front of a big group. Still not over it.', cat: 'life', icon: '🗣️', happiness: -5 },
  { desc: 'I thought it was Friday. It was Wednesday.', cat: 'life', icon: '📅', happiness: -8 },
  { desc: 'I sat in wet paint without noticing until I got home.', cat: 'life', icon: '🎨', happiness: -5 },
  { desc: 'I accidentally called my teacher "Mom". She thought it was sweet.', cat: 'education', icon: '🙃', happiness: -3, maxAge: 18 },
  { desc: 'I discovered a secret shortcut to work that saves 20 minutes.', cat: 'life', icon: '🗺️', happiness: 8, requiresJob: true },
  { desc: 'I talked to myself on the bus without realizing it.', cat: 'life', icon: '🚌', happiness: -5 },
  { desc: 'I watched the sunrise after an all-nighter. Worth it.', cat: 'life', icon: '🌄', happiness: 10, health: -5 },
  { desc: 'An elderly stranger gave me life advice I\'ll never forget.', cat: 'life', icon: '👴', happiness: 10 },
  { desc: 'I spent an entire Saturday doing absolutely nothing. Heaven.', cat: 'life', icon: '🛋️', happiness: 10 },
  { desc: 'I got a papercut from an envelope. The worst pain imaginable.', cat: 'health', icon: '✉️', happiness: -3 },
  { desc: 'I sneezed 27 times in a row. Possibly a record.', cat: 'health', icon: '🤧', happiness: 3 },
  { desc: 'I stayed up all night watching documentaries about space.', cat: 'life', icon: '🔭', happiness: 8, health: -4 },
  { desc: 'I found an old photo of myself and cringed hard.', cat: 'life', icon: '📷', happiness: 4 },
  { desc: 'I got rickrolled. The classic.', cat: 'life', icon: '🎵', happiness: 3, minAge: 14 },
];

export const DEATH_CAUSES = [
  "Old age",
  "A sudden heart attack",
  "A tragic car accident",
  "A rare and incurable disease",
  "Complications from an infection",
  "A wild animal attack",
  "A mysterious accident",
  "Natural causes"
];

export const HIGH_SCHOOL_MCQ: MCQQuestion[] = [
  { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correctAnswer: 2 },
  { question: "What is 15 * 12?", options: ["150", "180", "165", "190"], correctAnswer: 1 },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correctAnswer: 1 },
  { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"], correctAnswer: 1 },
  { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Endoplasmic Reticulum"], correctAnswer: 2 },
  { question: "What is the chemical symbol for Gold?", options: ["Go", "Au", "Ag", "Gd"], correctAnswer: 1 },
  { question: "In what year did World War II end?", options: ["1945", "1939", "1918", "1950"], correctAnswer: 0 },
  { question: "What is the largest mammal?", options: ["Elephant", "Blue Whale", "Giraffe", "Orca"], correctAnswer: 1 },
  { question: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correctAnswer: 1 },
  { question: "What is the square root of 144?", options: ["10", "11", "12", "14"], correctAnswer: 2 },
  // Adding more high school level questions
  { question: "Who painted the Mona Lisa?", options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"], correctAnswer: 2 },
  { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Quartz"], correctAnswer: 2 },
  { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correctAnswer: 3 },
  { question: "How many bones are in the adult human body?", options: ["206", "208", "210", "212"], correctAnswer: 0 },
  { question: "What is the boiling point of water in Celsius?", options: ["90°C", "100°C", "110°C", "120°C"], correctAnswer: 1 }
];

export const UNI_MCQ: Record<string, MCQQuestion[]> = {
  "Computer Science": [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Manipulation Language", "Home Tool Markup Language"], correctAnswer: 0 },
    { question: "Which of these is not a programming language?", options: ["Python", "Java", "Cobra", "Ruby"], correctAnswer: 2 },
    { question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], correctAnswer: 1 },
    { question: "What does CPU stand for?", options: ["Central Process Unit", "Computer Personal Unit", "Central Processing Unit", "Central Processor Unit"], correctAnswer: 2 },
    { question: "Which protocol is used for secure web browsing?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], correctAnswer: 2 }
  ],
  "Medicine": [
    { question: "What is the largest organ in the human body?", options: ["Heart", "Liver", "Brain", "Skin"], correctAnswer: 3 },
    { question: "What do white blood cells do?", options: ["Carry oxygen", "Clot blood", "Fight infection", "Produce insulin"], correctAnswer: 2 },
    { question: "Which of these is a viral disease?", options: ["Tuberculosis", "Malaria", "Influenza", "Cholera"], correctAnswer: 2 },
    { question: "What is the medical term for a heart attack?", options: ["Myocardial infarction", "Cardiac arrest", "Stroke", "Aneurysm"], correctAnswer: 0 },
    { question: "Where is the femur located?", options: ["Arm", "Leg", "Spine", "Skull"], correctAnswer: 1 }
  ],
  "Law": [
    { question: "What is a 'tort'?", options: ["A type of cake", "A civil wrong", "A criminal offense", "A legal document"], correctAnswer: 1 },
    { question: "What does 'habeas corpus' mean?", options: ["You have the body", "To speak the truth", "Guilty mind", "Beyond reasonable doubt"], correctAnswer: 0 },
    { question: "Which amendment protects against unreasonable search and seizure?", options: ["First", "Second", "Fourth", "Fifth"], correctAnswer: 2 },
    { question: "What is perjury?", options: ["Stealing", "Lying under oath", "Fleeing police", "Bribery"], correctAnswer: 1 },
    { question: "In a civil case, who bears the burden of proof?", options: ["Defendant", "Judge", "Jury", "Plaintiff"], correctAnswer: 3 }
  ],
  "Business": [
    { question: "What does ROI stand for?", options: ["Return on Investment", "Rate of Interest", "Return on Income", "Revenue on Investment"], correctAnswer: 0 },
    { question: "Which financial statement shows a company's assets and liabilities?", options: ["Income Statement", "Cash Flow Statement", "Balance Sheet", "Retained Earnings"], correctAnswer: 2 },
    { question: "What is 'monopoly'?", options: ["Many sellers", "Two sellers", "One seller", "No sellers"], correctAnswer: 2 },
    { question: "What does B2B mean?", options: ["Business to Bank", "Business to Business", "Bank to Bank", "Buyer to Buyer"], correctAnswer: 1 },
    { question: "What is a bull market?", options: ["Declining prices", "Rising prices", "Stagnant prices", "Unpredictable prices"], correctAnswer: 1 }
  ],
  // Fallback for others
  "Default": [
    { question: "What is the core focus of this discipline?", options: ["Theory", "Practice", "Research", "All of the above"], correctAnswer: 3 },
    { question: "Which skill is most critical here?", options: ["Communication", "Analysis", "Creativity", "Discipline"], correctAnswer: 1 },
    { question: "What does advanced study require?", options: ["Money", "Time", "Dedication", "Books"], correctAnswer: 2 },
    { question: "Who benefits from this field?", options: ["Society", "Individuals", "Corporations", "Everyone"], correctAnswer: 3 },
    { question: "What is the primary method used?", options: ["Observation", "Experimentation", "Review", "Application"], correctAnswer: 3 }
  ]
};

export const getRandomMaleName = () => MALE_NAMES[Math.floor(Math.random() * MALE_NAMES.length)];
export const getRandomFemaleName = () => FEMALE_NAMES[Math.floor(Math.random() * FEMALE_NAMES.length)];
export const getRandomLastName = () => LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
export const getRandomQuality = () => QUALITIES[Math.floor(Math.random() * QUALITIES.length)];
