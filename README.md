# Bubble Reaction

A fast-paced browser reaction game. Pop the colorful bubbles that appear on the screen within 60 seconds — if 10 bubbles pile up on the screen at once, the game is over.

## Features

- **5 Difficulty Levels:** `Easy`, `Medium`, `Hard`, `Insane`, and `Extreme`.
- **High Score (`localStorage`):** Saves your best score in the browser (`bubbleReactionHighScore`).
- **Live Stats:** Tracks player name, popped bubbles, best score, current level, bubbles on screen (`0/10`), and remaining time.
- **Sound Effects:** Plays `pop.mp3` if available, with a built-in **Web Audio API** fallback pop sound.
- **Win / Lose Feedback:** Smooth green or red background transitions and a summary panel at the end of each round.

## Project Structure

```text
bubble-reaction/
├── index.html   # Page layout, stats bar, and start/end panel
├── style.css    # Styling, gradients, and bubble animations
└── app.js       # Game loop, timers, audio, and localStorage logic
