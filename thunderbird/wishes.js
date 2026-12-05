// All wishes are original text written for this extension.
// {name} is replaced with the name the user types (or removed if empty).
const SITE = "https://happybirthdaywishes.my/";

const CATEGORIES = [
  {
    id: "friend",
    label: "Friend",
    more: SITE + "happy-birthday-wishes-for-friend/",
    wishes: [
      "Happy birthday, {name}! Thanks for being the friend who picks up on the first ring and laughs at all my bad jokes.",
      "Another year of you, {name}, is the best news this calendar has had all year. Have a loud, happy, cake-filled day!",
      "To my partner in late-night talks and last-minute plans: happy birthday, {name}. Here's to more stories we can't tell our parents.",
      "Happy birthday, {name}! May this year bring you easy Mondays, full fridges and friends who show up, like you always do.",
      "You make ordinary days feel like weekends, {name}. Wishing you a birthday as bright as the way you light up a room.",
      "Cheers to you, {name}! I hope your birthday is full of the same warmth you hand out to everyone around you."
    ]
  },
  {
    id: "brother",
    label: "Brother",
    more: SITE + "happy-birthday-wishes-for-brother/",
    wishes: [
      "Happy birthday, {name}! Growing up with you meant fighting over the remote and always having someone in my corner.",
      "To the brother who still steals my snacks but never lets me down: have the best birthday, {name}.",
      "Happy birthday, bro! {name}, may your year be stronger, calmer and luckier than the last one.",
      "{name}, you were my first teammate and you're still my favourite. Wishing you a birthday full of wins.",
      "Happy birthday to the guy who taught me how to ride a bike and how to take a joke. Love you, {name}!",
      "No matter how old we get, {name}, you'll always be my backup plan. Have an amazing birthday, brother."
    ]
  },
  {
    id: "sister",
    label: "Sister",
    more: SITE + "happy-birthday-wishes-for-sister/",
    wishes: [
      "Happy birthday, {name}! You're my built-in best friend, my style advisor and my favourite person to gossip with.",
      "To the sister who knows all my secrets and keeps every one of them: happy birthday, {name}. I'm so lucky.",
      "{name}, may your birthday be as kind, funny and beautiful as you are. Love you more than borrowed clothes!",
      "Happy birthday, sis! Thank you for every hug, every lecture and every time you took my side, {name}.",
      "Wishing my amazing sister {name} a year of big dreams coming true and small joys every single day.",
      "You turn every family gathering into a party, {name}. Today it's your turn to be celebrated. Happy birthday!"
    ]
  },
  {
    id: "husband",
    label: "Husband",
    more: SITE + "happy-birthday-wishes-for-husband/",
    wishes: [
      "Happy birthday, {name}! Building a life with you is my favourite adventure. I love you more every year.",
      "To my husband, my safe place and my best friend: happy birthday, {name}. Thank you for choosing us every day.",
      "{name}, you make the hard days lighter and the good days better. Wishing you the happiest birthday, my love.",
      "Happy birthday to the man who still makes me laugh before coffee. Here's to many more years together, {name}.",
      "Every year with you feels like a gift, {name}. Today I hope you feel as loved as you make me feel.",
      "Happy birthday, my love! {name}, may this year bring you rest, success and plenty of reasons to smile."
    ]
  },
  {
    id: "wife",
    label: "Wife",
    more: SITE + "happy-birthday-wishes-for-wife/",
    wishes: [
      "Happy birthday, {name}! You are the heart of our home and the best decision I ever made.",
      "To my beautiful wife {name}: thank you for your patience, your laughter and your love. Happy birthday, darling.",
      "{name}, every morning with you is a small blessing. I hope your birthday feels as special as you are to me.",
      "Happy birthday to the woman who makes ordinary days feel like a celebration. I love you, {name}.",
      "My wish for you today, {name}: a year full of peace, good health and every dream you've been quietly holding.",
      "Happy birthday, my love! {name}, you're my favourite hello and the reason I smile for no reason."
    ]
  },
  {
    id: "mom",
    label: "Mom",
    more: SITE,
    wishes: [
      "Happy birthday, Mom! Everything good in me started with your love. Thank you for everything, {name}.",
      "To the woman who never missed a moment of my life: happy birthday, Mom. May today give back some of the care you give.",
      "Mom, your hugs still fix almost everything. Wishing you the happiest, healthiest birthday ever.",
      "Happy birthday to my first teacher, my biggest fan and my forever home. Love you, Mom!",
      "Mom, may your year be filled with rest, laughter and all the little things that make you happy. Happy birthday!",
      "Thank you for every packed lunch, every prayer and every late-night talk. Happy birthday, Mom. You deserve the world."
    ]
  },
  {
    id: "dad",
    label: "Dad",
    more: SITE,
    wishes: [
      "Happy birthday, Dad! You showed me what hard work and a kind heart look like. I'm proud to be your kid.",
      "To the man who fixed my toys, my bike and my bad days: happy birthday, Dad. Love you!",
      "Dad, thank you for every lesson, even the ones I pretended not to hear. Wishing you a wonderful birthday.",
      "Happy birthday to my hero in everyday clothes. May this year treat you as well as you've treated us, Dad.",
      "Dad, your jokes are still terrible and your advice is still the best. Have an amazing birthday!",
      "Wishing my dad good health, peaceful days and plenty of his favourite food today. Happy birthday!"
    ]
  },
  {
    id: "funny",
    label: "Funny",
    more: SITE,
    wishes: [
      "Happy birthday, {name}! Don't count the candles, just make sure someone has a fire extinguisher nearby.",
      "{name}, you're not getting older, you're just levelling up. The graphics are a bit slower, that's all. Happy birthday!",
      "Happy birthday, {name}! Today the calories don't count. I checked. Mostly.",
      "Age is just a number, {name}. In your case, a fairly big one. Have a fantastic birthday anyway!",
      "Happy birthday, {name}! I got you the best gift of all: a friend who won't post your real age online.",
      "{name}, may your cake be big, your phone be full of wishes and your back not hurt when you blow the candles. Happy birthday!"
    ]
  }
];
