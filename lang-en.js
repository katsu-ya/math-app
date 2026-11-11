// えいご の もじ。index.html の t("key", "にほんご") と data-i18n="key" から よむ。
// にほんご は index.html の その ばしょ に かいて ある（ここ には かかない）。
// {n} の ように かいた ところ は、よぶ ときに いれかえる。たんすう・ふくすう で かわる もの は かんすう に する。
// えいご は 1つ（math / maths の ように、くに で つづり が ちがう ことば は つかわない）。
// こども むけ は やさしい えいご に して、せかす ことば（hurry・quick・don't miss など）は つかわない。
(() => {
  const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  // なまえ の あと に つづける とき は 1もじめ を こもじ に する（「Sam, great!」）
  const low = (w) => w.charAt(0).toLowerCase() + w.slice(1);
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const MON = MONTHS.map((m) => m.slice(0, 3));

  window.KEISAN_EN = {
    // ---- つき の なまえ（ほか の ところ でも つかう）----
    months: MONTHS,
    monthsShort: MON,

    // ---- はじめ の がめん ----
    "start.title": "🧮 Tamago Math",
    "start.ask": "🏠 Ask your grown-up",
    "start.restNote": "You can look at your calendar and badges any time 🌟",
    "start.taste": "🎁 Try your first round!",
    "start.restBefore": "That was your first round!<br>Did you have fun?<br>Let's start again<br>with your grown-up!",
    "start.restAfter": "Let's practice<br>together again soon!",
    "mode.calc": '<span class="mode-ico">🔢</span> Numbers',
    "mode.story": '<span class="mode-ico">📖</span> Word<wbr> Problems',
    "mode.hissan": '<span class="mode-ico">✏️</span> Columns',
    "mode.clock": '<span class="mode-ico">🕐</span> Clock',
    "step1.calc": "① What do you want to do?",
    "step1.clock": "① How do you want to answer?",
    "op.plus": '<span class="mark">＋</span>Add',
    "op.minus": '<span class="mark">－</span>Subtract',
    "op.times": '<span class="mark">×</span>Multiply',
    "op.divide": '<span class="mark">÷</span>Divide',
    "clockKind.choose": '<span class="mark">👉</span>Pick<small>from 4</small>',
    "clockKind.input": '<span class="mark">🔢</span>Type<small>hour and minute</small>',
    "clockKind.set": '<span class="mark">🕐</span>Set<small>move the hands</small>',
    "clockKind.mix": '<span class="mark">🎲</span>Mix<small>a bit of each</small>',
    "step2": "② How hard?",
    "level.1e": '<span class="stars">⭐</span>1 digit<small>easy</small>',
    "level.1h": '<span class="stars">⭐⭐</span>1 digit<small>harder</small>',
    "level.2e": '<span class="stars">⭐⭐⭐</span>2 digits<small>easy</small>',
    "level.2h": '<span class="stars">⭐⭐⭐⭐</span>2 digits<small>harder</small>',
    "clockLevel.1": "<span class=\"stars\">⭐</span>O'clock<small>half past</small>",
    "clockLevel.2": '<span class="stars">⭐⭐</span>5 minutes<small>at a time</small>',
    "clockLevel.3": '<span class="stars">⭐⭐⭐</span>1 minute<small>at a time</small>',
    "clockLevel.4": '<span class="stars">⭐⭐⭐⭐</span>Later<small>and earlier</small>',
    "hsLevels": {
      "+": [["2 digits", "no carrying"], ["2 digits", "with carrying"], ["3 digits", "no carrying"], ["3 digits", "with carrying"]],
      "-": [["2 digits", "no borrowing"], ["2 digits", "with borrowing"], ["3 digits", "no borrowing"], ["3 digits", "with borrowing"]],
      "×": [["2-digit × 1-digit", "no carrying"], ["2-digit × 1-digit", "with carrying"], ["3-digit × 1-digit", "a little carrying"], ["3-digit × 1-digit", "with carrying"]],
    },
    "start.go": "Start!",
    "start.buddyAria": "Your growing buddy",
    "start.badgeAria": "See badges",
    "start.badge": "Badges",
    "start.settings": "⚙️ Settings",
    "start.parent": "For Parents",
    "greet": "Hi, {c}! Let's have fun today!",

    // ---- そだつ なかま ----
    stages: ["Egg", "Wiggly Egg", "Chick", "Lively Chick", "Chicken"],
    "buddy.next": ({ n }) => `${n} more XP to the next level`,
    "buddy.max": "XP {xp} · Top level!",

    // ---- カレンダー ----
    "cal.prev": "Last month",
    "cal.next": "Next month",
    weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    "cal.title": ({ y, m }) => `${MONTHS[m - 1]} ${y}`,
    "cal.label": ({ m, d, today, future, n, mark }) => `${MONTHS[m - 1]} ${d}${today ? " (today)" : ""}, ` +
      (future ? "not yet" : pl(n, "problem", "problems") + (mark === 2 ? ", flower" : mark === 1 ? ", circle" : "")),
    "cal.today2": ({ n }) => `Today: ${pl(n, "problem", "problems")}! Flower 🎉`,
    "cal.today1": ({ n, left }) => `Today: ${pl(n, "problem", "problems")}! ${left} more for a flower`,
    "cal.today0": ({ n, left }) => `Today: ${pl(n, "problem", "problems")}. ${left} more for a circle`,
    "cal.future": ({ m, d }) => `${MON[m - 1]} ${d} hasn't come yet`,
    "cal.day": ({ m, d, n, mark }) => `${MON[m - 1]} ${d}: ${pl(n, "problem", "problems")}` + (mark === 2 ? " · flower" : mark === 1 ? " · circle" : ""),
    "cal.legend": ({ maru, hana, MARU, HANA }) =>
      `<span>${MARU}<span class="sr-only">circle, </span> ${maru}+ problems</span><span>${HANA}<span class="sr-only">flower, </span> ${hana}+ problems</span>`,

    // ---- かけざん の ひょう（Times Tables）----
    "dan.title": "✖️ Which times table?",
    "dan.lead": "Pick one",
    "dan.btn": ({ d }) => `<b>${d}</b>× table`,
    "dan.all": "<b>🌈</b>All 1–9",
    "dan.order": "What order?",
    "dan.seq": '<span class="mark">🔢</span>In order<small id="seqExample">3×1, 3×2…</small>',
    "dan.rand": '<span class="mark">🔀</span>Mixed up<small>any order</small>',
    "dan.seqEx": ({ d }) => `${d}×1, ${d}×2…`,
    "dan.pick": "Pick a times table",
    "dan.info": ({ list, all, n }) => `${all ? "All tables" : list.map((d) => `${d}× table`).join(", ")} (${n} problems)`,
    "dan.start": "Start!",
    "dan.back": "Back",
    "dan.foot": "For 2-digit multiplying, tap “Back” and pick how hard.",
    "dan.name": ({ d }) => `${d}× table`,
    "dan.miss": "Let's look at these again: ",
    "dan.more": ({ n }) => `  and ${n} more`,

    // ---- なまえ ----
    "name.title": "What's your name?",
    "name.label": "Name",
    "name.ph": "e.g. Sam",
    "name.ok": "OK!",
    "name.later": "Later",
    "name.back": "Back",
    "name.foot": "Your name stays on this device. It is never sent anywhere.",
    "name.preview": "Hi, {n}! Let's have fun today!",
    "name.empty": "Type your name",
    "name.none": "We'll go without a name",

    // ---- はじめて ガイド ----
    "guide.skip": "Skip ▶▶",
    "guide.done": "Done",
    "guide.speak": "🔊 Read to me",
    "guide.prev": "◀ Back",
    "guide.next": "Next ▶",
    "guide.go": "Let's go!",
    guide: [
      "Hello! I'm inside this egg. Let's practice math together!",
      "First, pick what to do in ①, and how hard in ②. Then tap “Start!”.",
      "There are 10 problems. Tap the number buttons to answer, then tap “Check”. There are 📖 word problems, ✏️ columns and 🕐 clocks, too.",
      "When you get answers right, you earn XP and I grow. What will hatch from the egg?",
      "Collect badges and fill your calendar with flowers. A little each day is plenty.",
      "If you need help, ask a grown-up at home. Let's begin!",
    ],
    "guide.hi": "Nice to meet you!",
    "guide.links": "⚙️ Settings · For Parents",
    "guide.parent": "For parents: records, names and settings are saved only on this device and are never sent anywhere. The learning report, name changes and backups are under “For Parents” at the bottom of the start screen (protected by a parent passcode).",

    // ---- せってい ----
    "set.title": "⚙️ Settings",
    "set.name": "Name",
    "set.nameChange": "✏️ Change name",
    "set.noName": "None yet",
    "set.soundText": "Sound and text",
    "set.sound": "🔔 Sound effects",
    "set.speech": "🔊 Read aloud",
    "set.size": "🔤 Text size",
    "set.on": "On",
    "set.off": "Off",
    "set.normal": "Normal",
    "set.big": "Big",
    "set.back": "Back",

    // ---- よみあげ ----
    "speech.call": "{c}, here's your problem. ",
    "speech.clockAns": "The answer is {time}.",
    "voice.title": "Reading voice",
    "voice.try": "🔊 Try it",
    "voice.auto": "Automatic ({v})",
    "voice.sample": ({ c }) => `Hello${c ? `, ${c}` : ""}! Let's solve a word problem together. There are 3 apples and 1 pencil.`,
    "voice.none": "No English voice was found. Add an English voice in your device settings to use read aloud.",
    "voice.noDevice": "Read aloud isn't available on this device.",
    "voice.noBrowser": "Read aloud isn't available in this browser.",
    "voice.star": "★ marks voices that sound more natural. “Automatic” picks the most natural voice on this device. ",
    "voice.net": "🌐 marks voices that use the internet. To keep your child's name private, 🌐 voices don't read the name. ",
    "voice.netNow": "(The voice you picked won't read the name. To hear the name, pick a voice without 🌐.) ",
    "voice.more": ({ app }) => `Available voices depend on your ${app ? "device" : "device and browser"}. On iPhone and iPad, you can download higher-quality voices in Settings → Accessibility → Spoken Content → Voices → English.`,

    // ---- ぶんしょうだい（Word Problems）----
    // cur：おかね の きごう（US・CA・AU は "$"、GB は "£"）。おかね は せいすう だけ
    // なまえ は いろいろ な ルーツ の なまえ。he・she を つかわず、なまえ で よぶ
    story: ({ cur }) => {
      const NAMES = ["Emma", "Liam", "Noah", "Olivia", "Mateo", "Aisha", "Kenji", "Priya", "Leo", "Zoe", "Omar", "Mia", "Sofia", "Ethan", "Amara", "Lucas", "Hana", "Isla"];
      const pick = (list) => list[Math.floor(Math.random() * list.length)];
      const two = () => { const a = pick(NAMES); let b = pick(NAMES); while (b === a) b = pick(NAMES); return [a, b]; };
      // 1 なら たんすう、それ いがい は ふくすう（"1 apple"・"3 apples"）
      const cnt = (n, x, adj = "") => `${n} ${adj}${n === 1 ? x.one : x.many}`;
      const money = (n) => `${cur}${n}`;
      const items = [
        { one: "apple", many: "apples", emoji: "🍎", food: true },
        { one: "orange", many: "oranges", emoji: "🍊", food: true },
        { one: "strawberry", many: "strawberries", emoji: "🍓", food: true },
        { one: "cookie", many: "cookies", emoji: "🍪", food: true },
        { one: "balloon", many: "balloons", emoji: "🎈" },
        { one: "sticker", many: "stickers", emoji: "⭐" },
        { one: "pencil", many: "pencils", emoji: "✏️" },
        { one: "crayon", many: "crayons", emoji: "🖍️" },
        { one: "flower", many: "flowers", emoji: "🌷", flower: true },
        { one: "book", many: "books", emoji: "📕" },
      ];
      const coin = { one: "coin", many: "coins", emoji: "🪙" };
      // ans：こたえ の かきかた（"12 apples"・"$12"・"4 children"）
      const kids = (n) => `${n} ${n === 1 ? "child" : "children"}`;
      const stories = {
        "+": [
          { hint: () => "“In all” means you add.",
            text: (a, b, x) => `There are ${cnt(a, x, "big ")} and ${cnt(b, x, "small ")}. How many ${x.many} are there in all?` },
          { hint: () => "When you get more, you add.",
            text: (a, b, x) => { const [n] = two(); return `${n} has ${cnt(a, x)}. A friend gives ${n} ${b} more. How many ${x.many} does ${n} have now?`; } },
          { hint: () => "When more are put in, you add.",
            text: (a, b, x) => `A box has ${cnt(a, x)} in it. ${b} more ${b === 1 ? "is" : "are"} put in. How many ${x.many} are in the box now?` },
          { money: true, hint: () => "To find the total cost, you add.",
            text: (a, b) => { const [n] = two(); return `${n} buys a book for ${money(a)} and a pen for ${money(b)}. How much is that in all?`; } },
        ],
        "-": [
          { hint: () => "“How many are left” means you subtract.",
            text: (a, b, x) => { const [n] = two(); return `${n} has ${cnt(a, x)}. ${n} gives ${b} to a friend. How many ${x.many} are left?`; } },
          { hint: () => "To find the difference, take the smaller number away from the bigger number.",
            text: (a, b, x) => `There are ${cnt(a, x, "big ")} and ${cnt(b, x, "small ")}. What is the difference?` },
          { hint: () => "“How many more” means you take the smaller number away from the bigger number.",
            text: (a, b, x) => { const [n, m] = two(); return `${n} has ${cnt(a, x)}. ${m} has ${cnt(b, x)}. How many more ${x.many} does ${n} have?`; } },
          { money: true, hint: () => "To find how much is left, you subtract.",
            text: (a, b) => { const [n] = two(); return `${n} has ${money(a)} and spends ${money(b)} on a toy. How much money is left?`; } },
        ],
        "×": [
          { only: (x) => x.food,
            hint: (a, b) => `${a} on each plate, ${b} plates: you multiply. ${a} × ${b} or ${b} × ${a}, either order is fine!`,
            text: (a, b, x) => `There are ${cnt(a, x)} on each plate. How many ${x.many} are on ${b} plates?` },
          { only: (x) => !x.flower,
            hint: (a, b) => `${a} in each bag, ${b} bags: you multiply. ${a} × ${b} or ${b} × ${a}, either order is fine!`,
            text: (a, b, x) => `Each bag has ${cnt(a, x)}. How many ${x.many} are in ${b} bags?` },
          { hint: (a, b) => `${a} for each friend, ${b} friends: you multiply. ${a} × ${b} or ${b} × ${a}, either order is fine!`,
            text: (a, b, x) => { const [n] = two(); return `${n} gives ${cnt(a, x)} to each friend. How many ${x.many} does ${n} need for ${b} friends?`; } },
          { money: true, hint: (a, b) => `${money(a)} each, ${b} of them: you multiply. Either order is fine!`,
            text: (a, b) => `One sheet of stickers costs ${money(a)}. How much do ${b} sheets cost?` },
        ],
        "÷": [
          { who: "🧒", hint: () => "Sharing equally means you divide.",
            text: (a, b, x) => `There are ${cnt(a, x)}. ${b} children share them equally. How many ${x.many} does each child get?` },
          { kids: true, hint: (a, b) => `To find how many groups of ${b} you can make, you divide.`,
            text: (a, b, x) => `There are ${cnt(a, x)}. Each child gets ${b}. How many children can get ${x.many}?` },
          { who: "👜", only: (x) => !x.flower, hint: () => "Putting the same number into each bag means you divide.",
            text: (a, b, x) => `There are ${cnt(a, x)}. They are put equally into ${b} bags. How many ${x.many} go in each bag?` },
          { money: true, who: "🧒", hint: () => "Sharing money equally means you divide.",
            text: (a, b) => { const [n] = two(); return `${n} shares ${money(a)} equally among ${b} friends. How much does each friend get?`; } },
        ],
      };
      // こたえ の かきかた
      const ans = (story, n, x) => story.money ? money(n) : story.kids ? kids(n) : cnt(n, x);
      return { items, stories, coin, ans, cur };
    },
    "story.pick": "① Pick the right one",
    "story.prompt": "Pick one in ① first",
    "story.shikiOk": "You picked the right one! Let's check the numbers.",
    "story.right": "The right one: ",
    "story.either": ({ b, a }) => ` (or ${b} × ${a})`,

    // ---- とけい ----
    // region：US・CA は「3 15」、GB・AU は「quarter past 3」の よみかた。ひょうじ は どちらも「3:15」
    clock: (region) => {
      const uk = region === "GB" || region === "AU";
      const pad = (m) => String(m).padStart(2, "0");
      const next = (h) => (h % 12) + 1;
      // ひょうじ：「3 o'clock」「half past 3」（⭐ の とき）「3:15」
      const text = (h, m, han = false) => m === 0 ? `${h} o'clock` : han && m === 30 ? `half past ${h}` : `${h}:${pad(m)}`;
      // よみあげ
      const say = (h, m, han = false) => {
        if (m === 0) return `${h} o'clock`;
        if (m === 30 && (han || uk)) return `half past ${h}`;
        if (!uk) return `${h} ${m < 10 ? `oh ${m}` : m}`;
        if (m === 15) return `quarter past ${h}`;
        if (m === 45) return `quarter to ${next(h)}`;
        const unit = (n) => n % 5 === 0 ? "" : n === 1 ? " minute" : " minutes";
        return m < 30 ? `${m}${unit(m)} past ${h}` : `${60 - m}${unit(60 - m)} to ${next(h)}`;
      };
      const mins = (n) => `${n} ${n === 1 ? "minute" : "minutes"}`;
      // もんだい：[ひょうじ, よみあげ]
      const question = ({ kind, h, m, d, ah, am, han }) => {
        if (d) {
          const span = mins(Math.abs(d));
          if (kind === "set") {
            const w = d > 0 ? "later" : "earlier";
            return [`It's ${text(h, m)} now. Set the hands to ${span} ${w}.`, `It's ${say(h, m)} now. Set the hands to ${span} ${w}.`];
          }
          const q = d > 0 ? `What time will it be in ${span}?` : `What time was it ${span} ago?`;
          return [`The clock shows ${text(h, m)}. ${q}`, `The clock shows ${say(h, m)}. ${q}`];
        }
        if (kind === "set") return [`Set the hands to ${text(ah, am, han)}.`, `Set the hands to ${say(ah, am, han)}.`];
        return ["What time does this clock show?", "What time does this clock show?"];
      };
      // まちがえた とき の ヒント
      const hints = ({ h, m, d, ah, am, ans, level }) => {
        const out = [];
        if (d) {
          out.push(`From ${text(h, m)}, move the long hand ${mins(Math.abs(d))} ${d > 0 ? "forward" : "back"} to get ${ans}.` +
            (ah !== h ? ` When the long hand passes 12, the hour ${d > 0 ? "goes up" : "goes back"} by 1.` : ""));
        }
        out.push(am === 0 ? `The short hand points to ${ah}, so the hour is ${ah}.`
          : `The short hand is between ${ah} and ${next(ah)}, so the hour is ${ah}.`);
        if (am === 0) out.push("The long hand points to 12, so it's o'clock.");
        else if (am % 5 === 0) out.push(`The long hand points to ${am / 5}, so it's ${mins(am)}` + (level === 1 ? " (30 minutes is “half past”)." : "."));
        else {
          const base5 = am - (am % 5);
          out.push(`The long hand is ${am % 5} small ${am % 5 === 1 ? "mark" : "marks"} past ${base5 ? `${base5} (the ${base5 / 5})` : "12"}, so it's ${mins(am)}.`);
        }
        return out;
      };
      return { text, say, question, hints, minShort: (n) => `${n} min` };
    },
    "clock.legendH": "● short hand (hour)",
    "clock.legendM": "● long hand (minutes)",
    "clock.hour": "hour",
    "clock.min": "minutes",
    "clock.hourBack": "◀ 1 hour",
    "clock.hourFwd": "1 hour ▶",
    "clock.mine": "Your answer: ",
    "clock.ans": "Answer: ",

    // ---- ひっさん（Columns）----
    places: ["ones", "tens", "hundreds", "thousands"],
    "hs.memoAria": "{pn} carry box",
    // まちがえた くらい の ヒント（index.html の hissanHint と おなじ わけかた）。しき は「＋ − × ＝」で かく（おりかえさない ため）
    hsHint: ({ op, pn, ak, bk, c, want, mine, top, outer, last }) => {
      const P = pn.charAt(0).toUpperCase() + pn.slice(1);
      if (op === "+") {
        if (outer) return `Write the carried 1 in the ${pn} place.`;
        if (c && mine === (ak + bk) % 10) return `${P}: did you add the carried 1? ${ak} ＋ ${bk} ＋ 1 ＝ ${ak + bk + 1}`;
        return `${P}: ${ak} ＋ ${bk}${c ? " ＋ 1 (carried)" : ""} ＝ ${ak + bk + c}` +
          (ak + bk + c >= 10 ? `. Write ${want} and carry the 1 to the next place.` : "");
      }
      if (op === "-") {
        if (top < bk) {
          if (ak === 0 && c) return `${P}: you can't borrow from 0, so it borrows 10 from the next place too. After lending 1, the 0 becomes 9. 9 − ${bk} ＝ ${want}`;
          if (mine === Math.abs(top - bk)) return `${P}: you can't take ${bk} away from ${top}. Borrow 10 from the next place: ${top + 10} − ${bk} ＝ ${want}`;
          return `${P}: borrow 10 from the next place: ${top + 10} − ${bk} ＝ ${want}`;
        }
        if (c && mine === ak - bk) return `${P}: this place lent 10 to the place next to it, so ${ak} is now ${top}. ${top} − ${bk} ＝ ${want}`;
        return `${P}: ${top} − ${bk} ＝ ${want}`;
      }
      if (outer) return `Write the carried ${c} in the ${pn} place.`;
      if (c && mine === (ak * bk) % 10) return `${P}: did you add the carried ${c}? ${ak} × ${bk} ＋ ${c} ＝ ${ak * bk + c}`;
      return `${P}: ${ak} × ${bk}${c ? ` ＋ ${c} (carried)` : ""} ＝ ${ak * bk + c}` +
        (ak * bk + c >= 10 && !last ? `. Write ${want} and carry the ${Math.floor((ak * bk + c) / 10)}.` : "");
    },

    // ---- バッジ ----
    "badges.title": "🏅 Badges",
    "badges.tab1": "Stage 1",
    "badges.tab3": "🕐 Clock · ✏️ Columns",
    "badges.tab2": "✨ Stage 2",
    "badges.secret": "??? There might be secret badges…",
    "badges.dan": "✖️ Times table masters<small>Get all 9 right in one table</small>",
    "badges.back": "Back",
    "badges.got": ({ m, d }) => `Got ${MON[m - 1]} ${d}`,
    "badges.notYet": "not yet",
    "badges.locked": "Not yet earned",
    "badges.danAria": ({ d, got }) => `${d}× table master, ${got}`,
    "badge.dan": ({ d }) => [`${d}× Table Master`, `Get all 9 problems in the ${d}× table right`],
    "badge.first10": () => ["First Steps", "Solve 10 problems for the first time"],
    "badge.total100": () => ["100 Problems", "Solve 100 problems in all"],
    "badge.total500": () => ["500 Problems", "Solve 500 problems in all"],
    "badge.total1000": () => ["1000 Problems", "Solve 1000 problems in all"],
    "badge.streak3": () => ["3 Days in a Row", "Practice 3 days in a row"],
    "badge.streak7": () => ["7 Days in a Row", "Practice 7 days in a row"],
    "badge.streak14": () => ["14 Days in a Row", "Practice 14 days in a row"],
    "badge.perfect1": () => ["First All Correct", "Get every problem right"],
    "badge.perfect10": () => ["All Correct ×10", "Get every problem right 10 times"],
    "badge.hanamaru1": ({ HANA }) => ["First Flower", `Solve ${HANA} problems in one day`],
    "badge.hanamaru10": () => ["10 Flowers", "Get 10 flowers on your calendar"],
    "badge.allops": () => ["4 Kinds", "Get a right answer in ＋ − × ÷"],
    "badge.kuku": () => ["Times Table Master", "Get all 81 times table problems right"],
    "badge.speed": ({ TOTAL }) => ["Speed Star", `Get all ${TOTAL} right in 1 minute`],
    "badge.hard": () => ["Challenger", "Get all right in 2 digits, harder"],
    "badge.maxlevel": ({ LAST }) => ["Super Grower", `Grow your buddy into a ${LAST}`],
    "badge.clock10": () => ["First Clock", "Solve 10 clock problems"],
    "badge.clockhands": () => ["Hand Setter", "Get all right in “Set”"],
    "badge.clockminute": () => ["1-Minute Master", "Get all right in clock ⭐⭐⭐ (1 minute at a time)"],
    "badge.clockmaster": () => ["Clock Master", "Get all right in each clock level, ⭐ to ⭐⭐⭐⭐"],
    "badge.hs10": () => ["First Columns", "Solve 10 column problems"],
    "badge.hsplus": () => ["Column Adding Pro", "Get all right in column adding ⭐⭐⭐⭐"],
    "badge.hsminus": () => ["Column Subtracting Pro", "Get all right in column subtracting ⭐⭐⭐⭐"],
    "badge.hstimes": () => ["Column Multiplying Pro", "Get all right in column multiplying ⭐⭐⭐⭐"],
    "badge.hsmaster": () => ["Column Master", "Get all 3 column pro badges"],
    "badge.total2000": () => ["2000 Problems", "Solve 2000 problems in all"],
    "badge.days50": () => ["50 Days", "Practice on 50 days in all"],
    "badge.streak30": () => ["30 Days in a Row", "Practice 30 days in a row"],
    "badge.hanamaru30": () => ["30 Flowers", "Get 30 flowers on your calendar"],
    "badge.hanaweek": () => ["Flower Week", "Get a flower 7 days in a row"],
    "badge.perfect30": () => ["All Correct ×30", "Get every problem right 30 times"],
    "badge.perfrow3": () => ["Triple Perfect", "Get all right 3 times in a row"],
    "badge.perfops": () => ["4 Kinds Pro", "Get all right in each of ＋ − × ÷"],
    "badge.perflv": () => ["Every Level", "Get all right in each level, ⭐ to ⭐⭐⭐⭐"],
    "badge.hard5": () => ["2-Digit Expert", "Get all right in 2 digits, harder, 5 times"],
    "badge.kuku81": () => ["81 in One Go", "Pick all tables and get all 81 right"],
    "badge.kukurand": () => ["Mixed-Up Tables", "Get all right in 5 tables in “Mixed up” order"],
    "badge.danspeed": () => ["Table Speed", "Get all 9 in one table right in 35 seconds"],
    "badge.speed45": ({ TOTAL }) => ["Speed of Light", `Get all ${TOTAL} right in 45 seconds`],
    "badge.speed2": ({ TOTAL }) => ["2-Digit Speed", `Get all ${TOTAL} 2-digit problems right in 2 minutes`],
    "badge.story100": () => ["100 Word Problems", "Get 100 word problems right"],
    "badge.storyops": () => ["Word Problem Wizard", "Get all right in each of ＋ − × ÷ word problems"],
    "badge.allday": () => ["Try Them All", "Do ＋ − × ÷ and word problems in one day"],
    "badge.fix30": () => ["Tricky Ones ×30", "Get 30 tricky problems right"],
    "badge.legend": () => ["Legendary Math Wizard", "Get every other Stage 2 badge"],

    // ---- おいわい ----
    "cele.ok": "Yay!",
    "cele.s2Title": "New badges<br>appeared!",
    "cele.s2Name": "{who}, that's amazing!",
    "cele.s2Text": ({ n }) => `${n} secret badges came out!`,
    "cele.s2Sub": "Take a look in “Stage 2” on the badge screen",
    "cele.levelTitle": "Level up!",
    "cele.levelName": "{who}, great job!",
    "cele.levelText": ({ lv, name }) => `You're now Lv.${lv} “${name}”!`,
    "cele.badgeTitle": "New badge!",
    "cele.badgeName": "{who}, well done!",

    // ---- もんだい ----
    "quiz.num": ({ n, total }) => `${n} of ${total}`,
    "quiz.quit": "Stop",
    "quiz.clearAll": "Clear<br>all",
    "quiz.clearOne": "Erase<br>one",
    "quiz.check": "Check",
    "quiz.speak": "Read aloud",
    "quiz.ok": "correct",
    "quiz.ng": "not right",
    praises: ["Great!", "Correct!", "You did it!", "Nice one!"],
    "quiz.right": "Correct!",
    "quiz.rightName": "{c}, correct!",
    "quiz.praiseName": ({ c, p }) => `${c}, ${low(p)}`,
    "quiz.weak": "Correct! You beat a tricky one! 💪",
    "quiz.weakName": "{c}, you beat a tricky one! 💪",
    "quiz.wrong": "Not quite…",
    "quiz.answerIs": "The answer is",
    "quiz.next": "Next question ▶",
    "quiz.result": "See results ▶",
    "quiz.autoNext": "Here comes the next one…",
    "quiz.autoResult": "Getting your results…",
    "quiz.quitAsk": "Stop here?",
    "quiz.quitSub": "The problems you've done so far are saved",
    "quiz.quitOk": "Stop",
    "quiz.quitNo": "Keep going",
    "time": ({ m, s }) => m > 0 ? `${m} min ${s} sec` : `${s} sec`,

    // ---- けっか ----
    "fin.title": "🎉 Great work!",
    "fin.score": ({ total }) => `<small> / ${total}</small>`,
    "fin.time": "Time: ",
    "fin.xp": "⭐ XP +{n}",
    "fin.bonus": "<small>(all correct bonus +{n})</small>",
    "fin.perfect": "All correct! Amazing!",
    "fin.perfectName": "all correct!",
    "fin.good": "Well done!",
    "fin.ok": "Good work!",
    "fin.try": "You worked hard!",
    "fin.who": ({ icon, who, msg }) => `${icon} ${who}, ${low(msg)}`,
    "fin.answer": "Answer {ans}",
    "fin.retry": "Again",
    "fin.home": "Back to start",

    // ---- おうちのかたへ（おとな むけ の えいご）----
    // ひづけ：US・CA は「Nov 26」「November 26, 2026」、GB・AU は「26 Nov」「26 November 2026」
    date: (d, region, long) => {
      const dayFirst = region === "GB" || region === "AU";
      const m = (long ? MONTHS : MON)[d.getMonth()], n = d.getDate();
      const md = dayFirst ? `${n} ${m}` : `${m} ${n}`;
      return long ? (dayFirst ? `${md} ${d.getFullYear()}` : `${md}, ${d.getFullYear()}`) : md;
    },
    "parent.title": "For Parents<small>Learning report</small>",
    "parent.summary": "This week",
    "parent.ops": "Accuracy by type <span class=\"rp-note\">This week (from Monday) vs. last week</span>",
    "parent.dans": "Times tables: accuracy by table <span class=\"rp-note\">Last 30 days　🏅 = master</span>",
    "parent.weak": "Common mistakes <span class=\"rp-note\">Last 30 days</span>",
    "parent.advice": "A quick tip",
    "parent.storage": "Saving records <span class=\"rp-note\">Records are kept only on this device</span>",
    "parent.backup": "Backup",
    "parent.backupText": "Saves everything (name, character, XP, badges, calendar, learning report and settings) into one file. Use it when you change devices<span id=\"stBackupWeb\"> or add the app to your Home Screen</span>.",
    "parent.backupBtn": "💾 Save records",
    "parent.restoreBtn": "📂 Load records",
    "parent.bioTitle": "Open with <span class=\"bio-name\">Face ID</span>",
    "parent.bioText": "When this is on, you can open “For Parents” with <span class=\"bio-name\">Face ID</span> instead of the passcode. If your child's face or fingerprint is also registered on this device, leave it off (your child could open it).",
    "parent.guideTitle": "Getting-started guide",
    "parent.guideText": "The character's how-to guide that appears the first time the app opens. You can watch it again with your child.",
    "parent.guideBtn": "▶ Watch the guide",
    "parent.privacyTitle": "Privacy policy",
    "parent.privacyText": "This app does not collect any information about your child. Records and names are saved only on this device and are never sent anywhere. There are no ads and no analytics.",
    "parent.privacyBtn": "▶ Read the privacy policy",
    "parent.back": "Back",
    "parent.next": "Next ▶",

    // がくしゅう レポート
    opNames: { "+": "Addition", "-": "Subtraction", "×": "Multiplication", "÷": "Division", h: "Columns", clock: "Clock" },
    // ひょう の なか の みじかい なまえ（スマホ で すうじ と かさならない ように）
    opShort: { "+": "Add", "-": "Subtract", "×": "Multiply", "÷": "Divide", h: "Columns", clock: "Clock" },
    "rp.weekN": "Problems this week",
    "rp.monthN": "Problems this month",
    "rp.weekD": "Days practiced this week",
    "rp.monthD": "Days practiced this month",
    "rp.streak": "Days in a row",
    "rp.avg": "Average per problem this week",
    "rp.unitN": "",
    "rp.unitD": ({ n }) => n === 1 ? " day" : " days",
    "rp.unitS": "s",
    "rp.lastN": ({ n }) => `Last week: ${n}`,
    "rp.lastD": ({ n }) => `Last week: ${n} ${n === 1 ? "day" : "days"}`,
    "rp.lastS": ({ s }) => `Last week: ${s}`,
    "rp.notToday": "Not yet today",
    "rp.secs": ({ s }) => `${s}s`,
    "rp.head": '<span></span><span>This week</span><span>Last week</span><span>Change</span>',
    "rp.opSub": ({ n, avg }) => `This week: ${n} ${n === 1 ? "problem" : "problems"} · ${avg} per problem`,
    "rp.weakSub": ({ miss, n, rate, ex }) => `${miss} wrong out of ${n} (${rate} correct) · e.g. ${ex}`,
    "rp.times": ({ n }) => ` (${n} times)`,
    "rp.noMiss": ({ d }) => `No mistakes in the last ${d} days. Excellent!`,
    "rp.noLog": "No records yet.",
    "rp.places": ({ d, list }) => `Column places with mistakes (last ${d} days): ${list}`,
    "rp.placeN": ({ p, n }) => `${p} ${n}`,
    "rp.dan": ({ d }) => `${d}× table`,
    "rp.danN": ({ n }) => `${n} ${n === 1 ? "problem" : "problems"}`,
    "rp.good": "What's going well",
    "rp.next": "Next step",
    "rp.up": ({ name, d }) => `${name} accuracy went up ${d} points from last week. Be sure to praise what your child can now do.`,
    "rp.stable": ({ r }) => `Accuracy this week is ${r}, which is very steady. It may be a good time to try one level harder.`,
    "rp.streakGood": ({ n }) => `${n} days in a row. Recognizing the habit itself helps motivation last.`,
    "rp.weekGood": ({ n }) => `${n} problems this week. Celebrate the right answers together.`,
    "rp.top": ({ label, tip }) => `“${label}” seems to be tricky. ${tip}`,
    "rp.down": ({ name, d }) => `${name} accuracy went down ${d} points from last week. An easier level for a while can help rebuild confidence.`,
    "rp.low": ({ r }) => `Accuracy this week is ${r}. Try one level easier so your child can enjoy more successes.`,
    "rp.none": ({ n }) => `No practice yet this week. Aiming for ${n} problems a day (a circle on the calendar) can help build a daily habit.`,
    "rp.keep": "Keep it up, a little at a time.",
    "rp.foot": ({ first, keep, away, days, miss, rate, total, mix, app }) =>
      (first ? `* Accuracy, time and common mistakes are based on records since ${first} (the last ${keep} days are kept).`
        : "* Accuracy, time and common mistakes will be based on the problems solved from now on.") +
      `<br>* Problems that took ${away} minutes or more are treated as time away and left out of the average.` +
      `<br>* In practice, tricky areas (missed ${miss}+ times and ${rate}%+ of the time in the last ${days} days, for the chosen type and level) are mixed in for about ${mix} of every ${total} problems (half are the same problems, half are new ones of the same kind).` +
      `<br>* Records are saved only ${app ? "in this app on this device" : "in this browser"}.`,

    // よく まちがえる もんだい の なかま（[なまえ, おうち で できる ひとこと]）
    "tag.story": ({ name, op }) => [`Word problems: choosing the operation (${name})`, ({
      "+": "Words like “in all”, “altogether” and “more” are clues for addition. Try reading the problem together and underlining them.",
      "-": "Words like “left”, “difference” and “how many more” are clues for subtraction. Try reading the problem together and underlining them.",
      "×": "Drawing “how many in each group” and “how many groups” makes it easier to see the multiplication.",
      "÷": "“Sharing equally” is a clue for division. Sharing real objects, like counters, can help.",
    })[op]],
    "tag.c4": ({ later, cross }) => [`Clock: minutes ${later ? "later" : "earlier"} (${cross ? "crossing the hour" : "within the hour"})`,
      cross ? "Turn the hands on a toy clock together to show that the hour changes when the long hand passes 12."
        : "Practice moving the long hand forward (or back) 5 minutes at a time."],
    "tag.c": ({ lv, late }) => [`Clock: ${["", "o'clock and half past", "5 minutes at a time", "1 minute at a time"][lv]} (${late ? "after half past" : "up to half past"})`,
      late ? "Check together that even when the short hand is close to the next number, it's still the earlier hour (2:50 is often read as 3:50)."
        : lv === 3 ? "Practice counting the small marks one by one from the nearest 5-minute mark."
        : "Check together that the number the long hand points to × 5 gives the minutes."],
    "tag.h+": ({ c, k }) => [`Columns: addition, ${["no carrying", "carrying once", "carrying 2+ times"][c]} (${k})`,
      c ? "Practice writing the carried 1 small and remembering to add it in the next place."
        : "Check that the digits are lined up and added starting from the ones place."],
    "tag.h-z": ({ k }) => [`Columns: subtraction, borrowing across 0 (${k})`,
      "You can't borrow from a 0, so it borrows from the next place up and “the 0 becomes 9”. Try it together on paper."],
    "tag.h-": ({ c, k }) => [`Columns: subtraction, ${["no borrowing", "borrowing once", "borrowing 2+ times"][c]} (${k})`,
      c ? "Crossing out the digit you borrow from and writing the new number small helps avoid mistakes."
        : "Check together that you always take the bottom number from the top number (not the other way round)."],
    "tag.h×": ({ c, k }) => [`Columns: multiplication, ${c ? "with carrying" : "no carrying"} (${k})`,
      c ? "Check the order: write the carried number small, then add it to the next place's product."
        : "Check the steps: multiply the ones, then the tens, and so on, using the times tables."],
    "tag.+": ({ c, k }) => [`Addition, ${c ? "with carrying" : "no carrying"} (${k})`,
      c ? "Try “making 10” together (7 + 8 → 7 + 3 + 5)." : "Build the habit of lining up places and starting from the ones."],
    "tag.-": ({ c, k }) => [`Subtraction, ${c ? "with borrowing" : "no borrowing"} (${k})`,
      c ? "Try “subtracting from 10” together (13 − 8 → 10 − 8 + 3)." : "Build the habit of lining up places and starting from the ones."],
    "tag.×1": ({ a }) => [`Multiplication: ${a}× table`, `Saying the ${a}× table out loud is a good way to practice.`],
    "tag.×2": ({ c }) => [`Multiplication: 2-digit × 1-digit (${c ? "with carrying" : "no carrying"})`,
      c ? "Practice writing the carried number small before working out the tens."
        : "Check the idea of splitting by place (34 × 2 → 30 × 2 and 4 × 2)."],
    "tag.÷1": ({ b }) => [`Division: ÷ ${b} (the ${b}× table backwards)`, `Division is the times tables backwards. Reviewing the ${b}× table makes it easier.`],
    "tag.÷2": ({ c }) => [`Division: 2-digit ÷ 1-digit (${c ? "remainder in the tens" : "each place divides evenly"})`,
      c ? "Write it out on paper to see how the remainder in the tens moves down to the ones."
        : "Check the idea of dividing the tens, then the ones (68 ÷ 2 → 60 ÷ 2 and 8 ÷ 2)."],
    keta: { "1": "1 digit", "2": "2 digits", "3": "3 digits", "2x1": "2-digit × 1-digit", "3x1": "3-digit × 1-digit" },
    "entry.clock": ({ t, n, later }) => `${n} minutes ${later ? "after" : "before"} ${t}`,

    "rp.sep": ", ",

    // ---- ごりよう の プラン ----
    // price：「$1.99 a month」など（App Store の ねだん）
    "plan.title": "Your plan",
    "plan.terms1": ({ price }) => `If you subscribe, it costs ${price} and renews automatically every month. It renews for the next month unless you cancel at least 24 hours before the renewal date. Payment is charged to your Apple ID.`,
    "plan.terms2": "You can check or cancel your subscription in iPhone/iPad Settings → your name → Subscriptions, or with “Manage or cancel” on this screen.",
    "plan.privacy": "Privacy Policy",
    "plan.termsBtn": "Terms of Use",
    "plan.tokushoho": "特定商取引法に基づく表記 (Japan)",
    "plan.restore": "Restore purchases",
    "plan.subscribe": ({ price }) => `Subscribe for ${price}`,
    "plan.beforeState": "30-day free trial<small>Not started yet</small>",
    "plan.before1": ({ end }) => `If you start today, you can use every feature for free for 30 days, <b>until ${end}</b>.`,
    "plan.before2": "The trial is free. <b>You won't be charged automatically</b> when it ends.",
    "plan.before3": "After the trial ends, practice stops. You can still view records (character, badges, calendar, report) and make backups.",
    "plan.before4": ({ price }) => `To keep using the app, subscribe for ${price} (cancel any time).`,
    "plan.trialBtn": "Start the 30-day free trial",
    "plan.beforeEarly": "You can also subscribe right away without the trial. Your subscription starts that day (the trial is only for first-time users).",
    "plan.trialState": ({ n, end }) => `Free trial: ${n} ${n === 1 ? "day" : "days"} left<small>Every feature is available until ${end}</small>`,
    "plan.trialEarly": "If you subscribe, your subscription starts that day and any remaining trial days end.",
    "plan.notice": ({ end, price }) => `Your trial ends on ${end}. To keep practicing, subscribe for ${price}. If you don't subscribe, your records stay, and you can still view them and make backups.`,
    "plan.noticeLater": "We'll let you know here 3 days before the trial ends. You won't be charged automatically when it ends.",
    "plan.subState": "Subscribed<small>Every feature is available</small>",
    "plan.manage": "Manage or cancel",
    "plan.lapsedState": "Your subscription has ended",
    "plan.lapsedText": "You can still view records (character, badges, calendar, report) and make backups. To practice again, please subscribe again.",
    "plan.firstOnly": "The free trial is only for first-time users.",
    "plan.endedState": ({ end }) => `The free trial has ended<small>${end ? `Ended ${end}` : ""}</small>`,
    "plan.endedText": "You can still view records (character, badges, calendar, report) and make backups. To keep practicing, please subscribe.",
    // ねだん が わからない とき（はじめて ひらいて まだ App Store に つながって いない とき）
    "plan.priceUnknown": "a monthly price",
    "plan.price": ({ p }) => `${p} a month`,

    // こうにゅう の しらせ
    "buy.noStore": "Not available on this device",
    "buy.noStoreSub": "You can start the trial or subscribe in the App Store version of the app.",
    "buy.fail": "Something went wrong",
    "buy.failSub": "Please check your internet connection and try again.",
    "buy.noTrial": "The free trial isn't available",
    "buy.trialDone": "Your free trial has started",
    "buy.trialDoneSub": ({ end }) => `Every feature is available until ${end}. You won't be charged automatically when the trial ends.`,
    "buy.subDone": "You're subscribed",
    "buy.subDoneSub": "Every feature is available.",
    "buy.pending": "Waiting for approval",
    "buy.pendingSub": "It will become available once approved, for example through Family Sharing “Ask to Buy”.",
    "buy.restored": "Purchases checked",
    "buy.rSub": "You're subscribed. Every feature is available.",
    "buy.rTrial": ({ end }) => `You're on the free trial (until ${end}).`,
    "buy.rLapsed": "Your subscription has ended.",
    "buy.rEnded": "Your free trial has ended.",
    "buy.rNone": "No trial or subscription was found for this Apple ID.",
    "buy.termsAsk": "Open the Terms of Use?",
    "buy.termsSub": "Apple's standard Terms of Use (an outside web page) will open in Safari.",
    "buy.open": "Open",
    "buy.cancel": "Cancel",

    // ---- この 30にちかん の ふりかえり ----
    "rv.title": ({ span }) => `Your 30-day look back <span class="rp-note">${span}</span>`,
    "rv.today": "today",
    "rv.solved": "Problems solved",
    "rv.studied": "Days practiced",
    "rv.best": ({ n }) => `Longest run: ${n} ${n === 1 ? "day" : "days"}`,
    "rv.hana": ({ n }) => `Flowers (${n}+ problems)`,
    "rv.maru": ({ n }) => `Circles (${n}+ problems)`,
    "rv.few": "There aren't enough records yet to show changes in accuracy.",
    "rv.next": "(next goal)",
    "rv.growth": ({ wk }) => `Accuracy change <span class="rp-note">First ${wk} days vs. last ${wk} days</span>`,
    "rv.noRows": "No type has enough records to compare yet.",
    "rv.weak": "Tricky areas that improved",
    "rv.keepAt": ({ label }) => `“${label}” is worth practicing a little at a time.`,
    "rv.noWeak": "There were no big stumbling blocks.",
    "rv.buddy": "Character and badges",
    "rv.grew": ({ from, to }) => `Grew from ${from} to <b>${to}</b>`,
    "rv.badges": ({ n }) => `<br>Earned ${n} ${n === 1 ? "badge" : "badges"} in these 30 days`,

    // ---- バックアップ ----
    "bk.last": ({ d }) => `Last saved: <b>${d}</b>`,
    "bk.never": "Not saved yet.",
    "bk.due": ({ last }) => `<br>⚠️ ${last ? "It's been over a month since the last save. " : ""}Making a new file with “Save records” is a good idea.`,
    "bk.noteIOS": "iPhone/iPad: “Save records” → “Save to Files” → choose “iCloud Drive” → “Save”. To load, tap “Load records” and pick that file.",
    "bk.ok": "✓ Saved. The last-saved date has been updated.",
    "bk.ng": "⚠ Couldn't save. Your current records are unchanged.",
    "bk.ngMobile": "Tap “Save records” again. When the share menu appears, choose “Save to Files” or a cloud drive.",
    "bk.cancel": "Saving was cancelled. Your current records are unchanged.",
    "bk.noFs": "This app can't save files yet.",
    "bk.storageApp": "Deleting the app also deletes the records. Use “💾 Save records” from time to time, and before changing devices.",
    "bk.back": "If you reinstall the app, load the saved file with “📂 Load records” to continue where you left off (your plan comes back automatically from your Apple ID).",
    "bk.loadFail": "Couldn't load the file",
    "bk.other": "This isn't a Tamago Math records file.\nPlease choose a file made with “Save records”.",
    "bk.newer": "This file was saved by a newer version of the app.\nPlease update the app, then load it.",
    "bk.broken": "This file couldn't be loaded (it isn't a Tamago Math records file, or it's damaged).\nYour current records are unchanged.",
    "bk.whose": ({ who }) => `${who}'s records`,
    "bk.savedOn": ({ d }) => `saved ${d}`,
    "bk.overwrite": "Your current records will be replaced. Continue?",
    "bk.load": "Load",
    "bk.stop": "Cancel",
    "bk.failed": "Loading failed",
    "bk.same": "Your current records are unchanged.",

    // ---- おうちのかた の あんしょうばんごう ----
    "pin.title": "For Parents",
    "pin.forgot": "Forgot passcode",
    "pin.back": "Back",
    "pin.enter": "Enter the parent passcode",
    "pin.new1": "Choose a 4-digit parent passcode",
    "pin.new2": "Enter it again to confirm",
    "pin.forgotLead": "To choose a new passcode,<br>answer the question below",
    "pin.setup": "Before choosing a parent passcode,<br>answer the question below",
    asks: [
      "Type the digits above from largest to smallest",
      "Type the digits above from smallest to largest",
      "Type the digits above in reverse order",
      "Type only the 1st, 3rd, 5th… digits",
      "Type the last three digits in reverse order",
      "Type each digit plus one",
    ],
    "pin.wrongQ": ({ n }) => `⚠ That's not right. Here's a new question (after ${n} more ${n === 1 ? "mistake" : "mistakes"}, you'll need to wait 1 minute).`,
    "pin.okSetup": "Confirmed. Choose a 4-digit passcode.",
    "pin.okForgot": "Choose a new passcode (your records are unchanged).",
    "pin.weak": "⚠ That passcode is too easy (repeated digits or a sequence like 1234).",
    "pin.mismatch": "⚠ The two entries didn't match. Please start again.",
    "pin.wrong": ({ n }) => `⚠ Wrong passcode (after ${n} more ${n === 1 ? "mistake" : "mistakes"}, you'll need to wait 1 minute).`,
    "pin.locked": ({ n, s }) => `${n} wrong tries. Please wait ${s} seconds, then try again.`,

    // ---- Face ID・Touch ID ----
    "bio.generic": "biometrics",
    "bio.usePin": "Use passcode",
    "bio.open": "Open “For Parents”",
    "bio.on": ({ b }) => `On: you can open it with ${b} (or the passcode if that fails)`,
    "bio.off": "Off: opens with the passcode",
    "bio.stop": ({ b }) => `Stop using ${b}`,
    "bio.start": ({ b }) => `Use ${b}`,
    "bio.enable": ({ b }) => `Allow ${b} to open “For Parents”`,
    "bio.failed": ({ b }) => `${b} couldn't confirm it, so it's still off`,

    // ---- プライバシーポリシー の がめん ----
    "legal.privacy": "Privacy Policy",
    "legal.loading": "Loading…",
    "legal.fail": ({ title, file }) => `<p>Couldn't load the ${title}.</p><p>The same content is at katsu-ya.github.io/keisan-renshu/${file}.</p>`,
    "legal.sub": "For Parents",

    // ---- さいしょ に ひらいた とき の、おうちのかた むけ の せつめい ----
    "wl.title": "For Parents",
    "wl.lead": "Thank you for downloading Tamago Math.<br>It's an app for practicing math with your child, a little each day, in a fun way.",
    "wl.trial": "<b>Try it free for 30 days.</b><br>You won't be charged automatically when the trial ends.",
    "wl.price": ({ price, known }) => (known ? `To keep using it after that: <b>${price}</b>.` : "To keep using it after that: <b>a monthly subscription</b> (the price is shown before you pay).") +
      " Cancel any time (iPhone/iPad Settings → your name → Subscriptions).",
    "wl.privacy": "No ads. Records and names are saved only on this device.",
    "wl.taste": "Even before the trial starts, your child can try <b>one round (10 problems)</b>.",
    "wl.note": "Start the trial from “For Parents” (behind the parent passcode).",
    "wl.trialBtn": "Set up the trial",
    "wl.later": "Later",

    // ---- おうちのかたへ：ことば ----
    "parent.langNote": "“Auto” shows the app in Japanese when your iPhone or iPad is set to Japanese, and in English otherwise. Changing this takes you back to the start screen.",
    "parent.langAuto": "Auto",

    // ---- そのほか ----
    "dialog.cancel": "Cancel",
    "update": "✨ A new version is ready<small>Tap to update</small>",
  };
})();
