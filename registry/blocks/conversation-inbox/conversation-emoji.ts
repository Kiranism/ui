import type { TriggerDefinition } from "@ui-sdk/react/trigger-menu"

// Curated for conversation replies. The shortcode also supplies searchable
// words, so "chart_up" is discoverable by typing either "chart" or "up".
const replies: [emoji: string, shortcode: string, searchTerms: string][] = [
  // Decisions and follow-ups
  ["👍", "thumbsup", "yes approved like agree +1"],
  ["👎", "thumbsdown", "no reject disagree -1"],
  ["✅", "check", "white_check_mark done resolved complete verified"],
  ["❌", "cross", "cancel failed remove nope"],
  ["☑️", "checked_box", "selected task finished"],
  ["🔄", "refresh", "retry sync reload again"],
  ["⏳", "hourglass", "pending wait processing"],
  ["⏸️", "pause", "hold postponed stop"],
  ["👀", "eyes", "looking review watching seen"],
  ["🫡", "salute", "saluting_face acknowledged understood noted"],
  ["🎯", "target", "accurate goal bullseye dart"],
  ["❓", "question", "help clarify unsure"],
  ["❗", "exclamation", "attention important bang"],
  ["⚠️", "warning", "caution risk alert"],
  ["🚧", "construction", "blocked wip maintenance"],
  ["🚨", "siren", "urgent incident emergency rotating_light"],
  ["🐛", "bug", "defect issue regression debug"],
  ["🛠️", "tools", "repair fix patch maintenance"],
  ["🚀", "rocket", "deploy launch ship release"],
  ["📦", "package", "delivery parcel build shipped"],
  ["🧪", "test_tube", "experiment qa lab"],
  ["📊", "bar_chart", "report analytics metrics"],
  [
    "📈",
    "chart_up",
    "chart_with_upwards_trend growth increase trending profit",
  ],
  ["📉", "chart_down", "chart_with_downwards_trend drop decrease decline loss"],

  // Team messages
  ["👋", "wave", "hello hi bye welcome"],
  ["🤝", "handshake", "deal agreement partners"],
  ["🙏", "pray", "thank thanks please grateful"],
  ["👏", "clap", "applause congrats bravo praise"],
  ["🎉", "tada", "party celebrate congratulations confetti"],
  ["🥳", "celebrate", "partying_face birthday celebration festivities"],
  ["🙌", "raised_hands", "hooray yay success cheer"],
  ["🫶", "heart_hands", "appreciation support gratitude"],
  ["💪", "muscle", "strong effort flex strength"],
  ["✋", "raised_hand", "volunteer stop highfive"],
  ["👌", "ok_hand", "perfect okay sounds_good"],
  ["✌️", "victory", "peace win v_sign"],
  ["🤞", "crossed_fingers", "hope luck fingers_crossed"],
  ["🤘", "metal", "rock horns concert"],
  ["✊", "fist", "solidarity power raise"],
  ["👊", "fist_bump", "punch team nice"],
  ["👉", "point_right", "there next forward"],
  ["👈", "point_left", "back previous there"],
  ["👆", "point_up", "point_up_2 above earlier this"],
  ["👇", "point_down", "below following here"],
  ["💯", "hundred", "100 absolutely correct score"],
  ["🏆", "trophy", "winner award champion"],
  ["🥇", "gold_medal", "first best champion"],
  ["👑", "crown", "royalty queen king leader"],
  ["🔥", "fire", "hot amazing streak lit"],
  ["✨", "sparkles", "shine new magic clean"],
  ["⭐", "star", "favorite rating featured"],
  ["⚡", "zap", "fast lightning energy quick"],
  ["💥", "boom", "impact explosion collision"],

  // Expressions
  ["😄", "smile", "happy delighted cheerful"],
  ["😂", "joy", "lol laugh tears hilarious"],
  ["🤣", "rofl", "rolling funny laughing lmao"],
  ["😀", "grinning", "happy bright smile"],
  ["😃", "smiley", "happy excited cheerful"],
  ["😁", "grin", "beaming smile teeth"],
  ["😆", "laughing", "haha giggle squint"],
  ["😅", "sweat_smile", "phew relief nervous"],
  ["🙂", "slight_smile", "slightly_smiling_face friendly fine okay"],
  ["🙃", "upside_down", "upside_down_face ironic sarcasm silly"],
  ["😉", "wink", "joking kidding hint"],
  ["😊", "blush", "pleased shy happy"],
  ["😇", "innocent", "angel halo good"],
  ["🥰", "smiling_hearts", "smiling_face_with_hearts adorable affection loved"],
  ["😍", "heart_eyes", "love adore beautiful"],
  ["🤩", "star_struck", "impressed amazed excited"],
  ["😘", "kiss", "kissing_heart blowing_kiss affection mwah"],
  ["😋", "yum", "tasty hungry delicious"],
  ["😛", "tongue", "stuck_out_tongue playful tease silly"],
  ["🤪", "zany", "zany_face goofy wild silly"],
  ["🤗", "hug", "hugs comfort embrace welcome"],
  ["🤫", "shush", "shushing_face quiet secret silence"],
  ["🤔", "thinking", "hmm consider curious"],
  ["🤨", "raised_eyebrow", "skeptical doubt really"],
  ["😐", "neutral", "neutral_face meh blank speechless"],
  ["😏", "smirk", "knowing smug clever"],
  ["😒", "unamused", "annoyed bored unimpressed"],
  ["🙄", "roll_eyes", "eyeroll sarcasm seriously"],
  ["😬", "grimace", "grimacing awkward oops yikes"],
  ["😌", "relieved", "calm content relaxed"],
  ["😔", "pensive", "sad sorry disappointed"],
  ["😴", "sleeping", "tired zzz bedtime"],
  ["😷", "mask", "ill sick health"],
  ["🤯", "mind_blown", "wow exploding_head unbelievable"],
  ["😎", "sunglasses", "cool confident shades"],
  ["🤓", "nerd", "nerd_face smart geek glasses"],
  ["😕", "confused", "lost puzzled unsure"],
  ["😟", "worried", "concerned anxious nervous"],
  ["😮", "open_mouth", "wow surprised oh"],
  ["😲", "astonished", "shocked surprised gasp"],
  ["😳", "flushed", "embarrassed shy startled"],
  ["🥺", "pleading", "pleading_face please puppy cute"],
  ["😢", "cry", "sad tear upset"],
  ["😭", "sob", "crying tears devastated"],
  ["😱", "scream", "fear scared panic"],
  ["😤", "huff", "triumph frustrated steam determined"],
  ["😠", "angry", "mad annoyed upset"],
  ["😡", "rage", "furious angry red"],
  ["💀", "skull", "dead dying spooky"],
  ["💩", "poop", "mess pile stinks"],
  ["👻", "ghost", "boo halloween invisible"],

  // Personal reactions
  ["❤️", "heart", "love red like care"],
  ["💛", "yellow_heart", "friendship sunshine warmth"],
  ["💚", "green_heart", "nature support healthy"],
  ["💙", "blue_heart", "trust loyalty calm"],
  ["💜", "purple_heart", "kindness admiration violet"],
  ["🧡", "orange_heart", "warmth encouragement amber"],
  ["🩷", "pink_heart", "sweet affection cute"],
  ["💔", "broken_heart", "heartbreak hurt sad"],
  ["💕", "two_hearts", "affection romance love"],

  // Work and planning
  ["📌", "pin", "remember important pushpin"],
  ["📅", "calendar", "meeting date schedule deadline"],
  ["📝", "memo", "notes write draft pencil"],
  ["💬", "speech_balloon", "chat message comment talk"],
  ["📣", "megaphone", "announcement broadcast news"],
  ["🔔", "bell", "reminder notification ping"],
  ["📧", "email", "mail inbox contact"],
  ["📎", "paperclip", "attachment file document"],
  ["🔗", "link", "url share reference"],
  ["🔒", "lock", "secure private protected"],
  ["🔑", "key", "access login password"],
  ["💡", "bulb", "idea tip insight light"],
  ["🧠", "brain", "think brainstorm knowledge"],
  ["🤖", "robot", "ai assistant bot automation"],
  ["💻", "laptop", "computer code desktop"],
  ["📱", "phone", "iphone mobile smartphone device"],
  ["🏠", "house", "home remote wfh"],
  ["✈️", "airplane", "flight trip travel away"],
  ["🏖️", "beach", "vacation holiday leave"],

  // Breaks and interests
  ["☕", "coffee", "break morning cafe espresso"],
  ["🍵", "tea", "drink matcha break"],
  ["🍕", "pizza", "lunch slice food"],
  ["🍔", "burger", "hamburger dinner lunch"],
  ["🍿", "popcorn", "movie watching cinema"],
  ["🍪", "cookie", "snack dessert biscuit"],
  ["🎂", "cake", "birthday dessert anniversary"],
  ["🎁", "gift", "present surprise reward"],
  ["🍺", "beer", "drink pint pub"],
  ["🥂", "cheers", "clinking_glasses toast champagne glasses"],
  ["🎵", "musical_note", "music song tune"],
  ["🎮", "video_game", "play gaming controller"],
  ["🐶", "dog", "pet puppy woof"],
  ["🐱", "cat", "pet kitten meow"],
  ["🦄", "unicorn", "magic rare fantasy"],
  ["🙈", "see_no_evil", "monkey hide embarrassed"],
  ["🌈", "rainbow", "color pride sky"],
  ["☀️", "sun", "sunny bright weather"],
  ["❄️", "snowflake", "cold winter snow"],
  ["🌱", "seedling", "growth plant start"],
]

const emojiByShortcode = new Map(replies.map(([emoji, name]) => [name, emoji]))

const suggestions = replies.map(([emoji, value, searchTerms]) => ({
  item: { value, label: `${emoji} :${value}:` },
  terms: [...value.split("_"), ...searchTerms.split(" ")],
}))

// Prefer complete names, then prefixes. Ties retain the curated reply order.
function relevance(name: string, terms: string[], query: string) {
  if (name === query) return 5
  if (name.startsWith(query)) return 4
  if (terms.includes(query)) return 3
  if (terms.some((term) => term.startsWith(query))) return 2
  return Number(
    name.includes(query) || terms.some((term) => term.includes(query))
  )
}

export const chatEmojiTrigger: TriggerDefinition = {
  char: ":",
  items(input) {
    const query = input.trim().toLowerCase().replace(/\s+/g, "_")
    if (query.length < 2) return []

    return suggestions
      .map(({ item, terms }) => ({
        item,
        score: relevance(item.value, terms, query),
      }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map(({ item }) => item)
  },
  insert({ value }) {
    return `${emojiByShortcode.get(value) ?? value} `
  },
}
