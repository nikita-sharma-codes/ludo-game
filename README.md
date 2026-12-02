# ludo-game

# 🎲 Ludo Game

A browser-based **Ludo board game** built with HTML, CSS, and JavaScript. Players take turns rolling the dice and moving their tokens around the board, racing to bring all four tokens home first — a fun front-end project showcasing game logic, DOM manipulation, and interactive UI design.

---

## ✨ Features

- 🎲 **Dice Roll** — Randomized dice with a roll animation
- 👥 **Multiplayer Turns** — Local multiplayer with turn-based gameplay
- 🔴🟢🟡🔵 **Four-Colour Tokens** — Four players, each with their own coloured tokens
- ♟️ **Token Movement Logic** — Moves along the board path, with captures and safe spots
- 🏆 **Win Detection** — Declares the winner when all of a player's tokens reach home
- 📱 **Responsive Design** — Playable across desktop and mobile browsers

> Update this checklist to match the exact functionality implemented (e.g. vs-computer mode, sound effects, restart button, rules screen) so the README accurately reflects the game.

---

## 🧰 Tech Stack

| Layer      | Technology            |
|------------|------------------------|
| Structure  | HTML5                  |
| Styling    | CSS3                   |
| Logic      | JavaScript             |

---

## 📋 Prerequisites

No special tools are required to run this project — just a modern web browser (Chrome, Firefox, Edge, or Safari).

Optional, for local development:
- **Git**
- A code editor (e.g. VS Code)
- A local server extension (e.g. VS Code "Live Server") for auto-reloading

---

## 🚀 Local Setup and Installation

Follow these steps to run the project on your local machine:

### 1. Clone the repository

```bash
git clone https://github.com/nikita-sharma-codes/ludo-game.git
cd ludo-game
```

### 2. Open the project

Simply open `index.html` in your browser:

```bash
# macOS
open index.html

# Windows
start index.html

# Linux
xdg-open index.html
```

Or, for a live-reload experience, run it with a local development server (e.g. the VS Code "Live Server" extension) and open the URL it provides, typically **http://127.0.0.1:5500/**.

---

## 🎮 How to Play

1. Each player takes a turn rolling the dice.
2. Roll a **6** to bring a token out of the home base onto the board.
3. Move tokens along the path according to the dice value.
4. Landing on an opponent's token sends it back to its base (unless on a safe spot).
5. The first player to bring all four tokens home wins.

> Adjust these rules to match the exact rules implemented in your game.

---

## 📁 Project Structure

```
ludo-game/
├── index.html      # Main HTML structure of the game board
├── style.css        # Board layout, tokens, and dice styling
├── script.js         # Game logic, dice rolls, and turn handling
└── README.md          # Project documentation
```

> Adjust file names above to match the actual structure of the repository.

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature-name`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature-name`)
5. Open a Pull Request

---

## 📄 License

This project currently has no license specified. Consider adding one (e.g. MIT) so others know how they may use your code.

---

## 👩‍💻 Author

**Nikita Sharma**
[GitHub](https://github.com/nikita-sharma-codes)
