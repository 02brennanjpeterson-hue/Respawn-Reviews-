# Respawn Reviews

**Good games. Honest takes.**

Respawn Reviews is a video game review website with a dark, retro-arcade look and neon purple and pink colors. It gives short, easy-to-read reviews, a list of top picks, and a contact form where visitors can suggest games.

I built this site as the course-long project for my HTML course at Rasmussen University. It grows a little with each module.

## Pages

| Page | File | What's on it |
| --- | --- | --- |
| Home | `respawnReviews.html` | Hero banner, a featured review (*The Witcher 3: Wild Hunt*), an About section, and a link to suggest a game |
| Top Picks | `topPicks.html` | My favorite games with scores: *The Witcher 3* (10/10), *Red Dead Redemption 2* (9.8/10), and *God of War (2018)* (9/10) |
| Contact | `contact.html` | A form with name, email, message, platform choice, game title, and a 1–10 rating |

Every page shares the same header, navigation bar, and footer, so moving between pages feels the same everywhere.

## Features

- **Retro neon theme:** dark background, grid pattern, glowing purple and pink colors
- **CSS variables:** all colors and fonts live in one place at the top of `styles.css`, so the whole theme can be changed from one spot
- **Review cards:** each game gets a score badge, genre label, and write-up. The 10/10 game also gets a "HIGH SCORE" sticker
- **Scroll animations:** sections slide into view as you scroll (`scroll-reveal.js`)
- **Responsive layout:** the pages adjust for tablets and phones
- **Accessibility:** image alt text, labeled form fields, ARIA labels on the navigation and scores, and animations turn off for visitors who have "reduce motion" set on their device

## Built With

- HTML5
- CSS3 (custom properties, flexbox, grid, media queries)
- JavaScript (a small script for the scroll animations)
- SVG (the monitor graphic on the home page)

## Project Structure

```
website_files/
├── respawnReviews.html   # Home page
├── topPicks.html         # Top Picks page
├── contact.html          # Contact page
├── styles.css            # All styling for the site
├── scroll-reveal.js      # Scroll-in animations
└── game-monitor.svg      # Home page graphic
```

## How to View It

1. Download or clone this repository:
   ```
   git clone https://github.com/02brennanjpeterson-hue/RespawnRevives.git
   ```
2. Open `respawnReviews.html` in any web browser.

Nothing needs to be installed. It's a plain HTML, CSS, and JavaScript site.

## Notes

- The contact form is for practice only. It doesn't send messages anywhere yet.
- Review scores are based on sites like IGN, PC Gamer, and Game Informer, mixed with my own opinion.

## Credits

- Site foundation and the home page monitor graphic were set up with help from GitHub Copilot.
- Claude (Anthropic) helped with the Top Picks page structure and walked me through new CSS concepts for the retro theme. The theme idea was my own.
- Top Picks image from [StockCake](https://stockcake.com).
- Game details referenced from IGN.

## Author

**Brennan Peterson** — Student at Rasmussen University, working toward becoming a software engineer.

© 2026 Respawn Reviews
