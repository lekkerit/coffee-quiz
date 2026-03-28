# Coffee Personality Quiz — Requirements

## Overview
A "What's Your Coffee Personality?" quiz for Basecamp Coffee's loyalty program. Customers answer 6 fun questions and receive a personality type + drink recommendation. Designed to give members an identity and make the app worth opening.

---

## Personality → Coffee Pairings

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Social Butterfly | Cappuccino | "Coffee is better with company" |
| Health Nut | Oat Milk Americano | "Wellness in every sip" |
| Practical Pragmatist | Large Drip, Whatever's Fresh | "Just make it work" |

---

## Result Display

**Single recommendation** — show the top personality result only.

Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

No percentages. Clean, decisive result.

---

## Visual Style

**Warm & Cozy** (Style 4)
- Background: soft warm gradient (cream/tan tones)
- Card: off-white (#fffaf6) with subtle warm border
- Typography: serif for headings (Lora), sans-serif for body (Inter)
- Colors: earth tones — warm brown (#3d2b1f), sienna (#c8956c), cream
- Border radius: rounded (14-20px on cards)
- Progress indicator: coffee bean icons ☕
- Overall feel: inviting, warm, like a coffee shop

---

## Images

Yes — one coffee photo per result, shown on the result screen.

| Personality | Image file | Subject |
|-------------|-----------|---------|
| Bold Adventurer | bold-adventurer.jpg | Double espresso shot |
| Social Butterfly | social-butterfly.jpg | Cappuccino with latte art |
| Health Nut | health-nut.jpg | Oat milk americano |
| Practical Pragmatist | practical-pragmatist.jpg | Large drip coffee in a mug |

Images stored in `/public/`

---

## Icons

Yes — emoji icons next to each answer option. (Already defined per question below.)

---

## Quiz Questions

### Q1: It's Sunday morning. What are you doing?
- 🏔️ Hiking before most people wake up → **Bold Adventurer**
- 🥐 Brunch with friends, the more the merrier → **Social Butterfly**
- 🧘 Yoga and a green smoothie → **Health Nut**
- 📋 Ticking off errands so the week runs smoothly → **Practical Pragmatist**

### Q2: Pick a Netflix show to binge:
- 🧗 Alone or some survival documentary → **Bold Adventurer**
- 💃 Love Island or a reality show with drama → **Social Butterfly**
- 🌿 A nature doc or something educational → **Health Nut**
- 🔍 A crime series you can solve before the reveal → **Practical Pragmatist**

### Q3: You have a free afternoon. You:
- 🚵 Try something you've never done before → **Bold Adventurer**
- 📱 Text the group chat — something is happening tonight → **Social Butterfly**
- 🛁 Decompress. Quietly. Alone. → **Health Nut**
- ✅ Catch up on the list that's been nagging at you → **Practical Pragmatist**

### Q4: What's your bag or pocket situation?
- 🔦 Minimal — I carry what I need and nothing else → **Bold Adventurer**
- 👜 Chaotic — snacks, lip balm, something for everyone → **Social Butterfly**
- 💧 Water bottle, supplements, probably a resistance band → **Health Nut**
- 🗂️ Organised. A place for everything. → **Practical Pragmatist**

### Q5: Your friend group would describe you as:
- ⚡ The one who suggests the wild idea at midnight → **Bold Adventurer**
- 🎉 The one who makes sure everyone's included → **Social Butterfly**
- 🥗 The one who brought homemade snacks and knows why → **Health Nut**
- 🗓️ The one who actually planned the whole thing → **Practical Pragmatist**

### Q6: You're at a coffee shop. You:
- ☕ Order whatever sounds most intense on the menu → **Bold Adventurer**
- 🗣️ End up chatting to the barista for 10 minutes → **Social Butterfly**
- 🌱 Ask if the oat milk is the good kind → **Health Nut**
- 📝 Order your usual, open your laptop, get to work → **Practical Pragmatist**

---

## Scoring Logic

Each answer maps to one personality. After 6 questions, tally which personality got the most votes. Display that personality's result page with:
- Personality name
- Tagline
- Coffee recommendation
- Coffee image
- Short description (2-3 sentences about this personality type)

Tiebreaker: if tied, show the first personality in order (Bold Adventurer > Social Butterfly > Health Nut > Practical Pragmatist).

---

## Tech Stack

- Next.js (React framework)
- JavaScript
- Tailwind CSS or inline styles matching the warm/cozy aesthetic
- Images served from /public/
