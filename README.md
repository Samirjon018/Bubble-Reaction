<div align="center">

# 🫧 Bubble Reaction

**A fast-paced browser reaction game — pop fast, beat the clock, keep the screen clear.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Storage](https://img.shields.io/badge/localStorage-Persistent-7C3AED?style=for-the-badge)

<br>

<!-- Main preview image (replace with your screenshot path or URL) -->
<img src="./assets/preview.png" alt="Bubble Reaction gameplay preview" width="820" />

</div>

---

## ✨ Highlights

- 🎯 **5 Difficulty Modes** — `Easy`, `Medium`, `Hard`, `Insane`, and `Extreme` speed multipliers.
- 🏆 **Persistent High Score** — Automatically saves your best run using `localStorage` (`bubbleReactionHighScore`).
- 📊 **Real-Time HUD** — Tracks player name, popped bubbles, best score, active level, on-screen count (`0/10`), and timer.
- 🔊 **Smart Audio Fallback** — Uses `pop.mp3` when present, with a zero-dependency **Web Audio API** pop synthesizer built in.
- 🎨 **Reactive Visual States** — Glassmorphic header, radial-gradient bubbles, spring-like spawn animation, and win/lose backdrop shifts.

---

## 🖼️ Screenshots

| Start / Game Over Panel | Active Gameplay | Victory / Lose State |
| :---: | :---: | :---: |
| <img src="./assets/panel.png" alt="Start and summary panel" width="260" /> | <img src="./assets/gameplay.png" alt="Popping bubbles on screen" width="260" /> | <img src="./assets/result.png" alt="Win or lose state screen" width="260" /> |

> **Tip:** Create an `assets/` folder next to `index.html` and save your images as `preview.png`, `panel.png`, `gameplay.png`, and `result.png` (or paste direct image URLs).

---

## 🕹️ How to Play

| Mechanic | Details |
| :--- | :--- |
| **Objective** | Click/tap bubbles to pop them and score as high as possible within **60 seconds**. |
| **Victory** | Reach `0s` on the timer while keeping active bubbles below **10**. |
| **Game Over** | Allow **10 bubbles** to remain on screen at the same time. |
| **Scaling Speed** | Spawn delay tightens from `1200ms` down to `700ms`, scaled by the selected difficulty. |

---

## 📁 Project Structure

```text
bubble-reaction/
├── assets/
│   ├── preview.png    # README hero screenshot
│   ├── panel.png      # Start/end modal screenshot
│   ├── gameplay.png   # Mid-game screenshot
│   └── result.png     # Win/lose screen screenshot
├── index.html         # Semantic layout, HUD stats, and modal panel
├── style.css          # Theme, glassmorphism, gradients, and animations
└── app.js             # Game state, timers, Web Audio API, and storage
