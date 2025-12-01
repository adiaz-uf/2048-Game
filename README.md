# 🎮 2048 Game

A classic 2048 puzzle game built with vanilla JavaScript, HTML, and CSS. Slide tiles on a 4x4 grid to combine them and reach the 2048 tile!

![2048 Game](https://img.shields.io/badge/Game-2048-FFC72C?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)

## 📖 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [How to Play](#-how-to-play)
- [Project Structure](#-project-structure)
- [Technical Details](#-technical-details)
- [Author](#-author)

## ✨ Features

- **Classic 2048 Gameplay**: Slide tiles in four directions to combine matching numbers
- **Smooth Animations**: 
  - Pop-in animation when new tiles appear
  - Bounce effect when tiles merge
- **Score Tracking**: 
  - Current game score display
  - Best score saved in localStorage (persists across sessions)
- **Responsive Design**: Works on desktop and mobile devices
- **New Game Button**: Start fresh anytime
- **Game Over Detection**: Alerts when no more moves are available
- **Dockerized**: Easy deployment with Docker and Docker Compose

## 🎯 Demo

The game features a clean, modern UI with:
- Yellow-themed color palette
- Gradient tile colors based on values (2, 4, 8... up to 2048)
- Header with score display
- Centered game board with shadow effects

<p align="left">
  <img width="68%" alt="Desktop view" src="https://github.com/user-attachments/assets/dc9fb574-aadc-4ffb-a8d7-9d24b151549c" />
  <img width="18%" alt="Mobile view" src="https://github.com/user-attachments/assets/4bdfc730-465e-44c1-8cd1-a92d4ab84fa3" />
</p>


## 🚀 Getting Started

### Prerequisites

- [Docker](https://www.docker.com/get-started) and [Docker Compose](https://docs.docker.com/compose/install/) installed on your machine

**OR**

- Any modern web browser (for running locally without Docker)

### Installation

#### Using Docker

1. **Clone the repository**
   ```bash
   git clone https://github.com/adiaz-uf/2048-Game.git
   cd 2048-Game
   ```

2. **Start the application**
   ```bash
   make up
   ```
   Or directly with Docker Compose:
   ```bash
   docker-compose up -d --build
   ```

3. **Open your browser**
   Navigate to [http://localhost:8080](http://localhost:8080)

4. **Stop the application**
   ```bash
   make down
   ```


### Makefile Commands

| Command | Description |
|---------|-------------|
| `make` or `make up` | Build and start the container |
| `make down` | Stop the container |
| `make restart` | Restart the container |
| `make logs` | View container logs |
| `make fclean` | Remove containers, images, and volumes |
| `make re` | Clean and rebuild |

## 🎮 How to Play

1. Use the **arrow keys** to slide all tiles in a direction:
   - ⬆️ **Up Arrow**: Slide up
   - ⬇️ **Down Arrow**: Slide down
   - ⬅️ **Left Arrow**: Slide left
   - ➡️ **Right Arrow**: Slide right

2. When two tiles with the **same number** touch, they **merge into one** with their sum

3. After each move, a new tile (2 or 4) appears randomly on the board

4. The goal is to create a tile with the number **2048**

5. The game ends when no more moves are possible

6. Click **"New Game"** to start over at any time

## 📁 Project Structure

```
2048/
├── index.html          # Main HTML file
├── css/
│   ├── styles.css      # General styles (layout, header, footer)
│   └── board.css       # Game board and tile styles with animations
├── js/
│   ├── constants.js    # Game constants (grid size, directions, keys)
│   ├── game_logic.js   # Core game logic (board, scoring, game over)
│   ├── game_render.js  # DOM rendering functions
│   ├── handle_movement.js  # Movement and merge logic
│   └── event_handler.js    # Keyboard and button event handlers
├── Dockerfile          # Docker image configuration
├── docker-compose.yml  # Docker Compose configuration
├── Makefile            # Build automation commands
└── README.md           # This file
```

## 🔧 Technical Details

### Architecture

- **Modular JavaScript**: ES6 modules for clean code separation
- **No Dependencies**: Pure vanilla JavaScript, HTML, and CSS
- **State Management**: Game board represented as a 2D array
- **Movement Logic**: All movements transformed to "left" logic for simplicity
- **Persistence**: Best score saved to `localStorage`

### Animations

- **New Tile**: Scale animation from 0 → 1.2 → 1 with opacity fade-in
- **Merged Tile**: Bounce animation scaling to 1.3 and back

### Docker Setup

- **Base Image**: `nginx:alpine` (lightweight web server)
- **Port**: Exposed on `8080` (maps to nginx's port 80)
- **Restart Policy**: `always`

## 👤 Author

Built with 💛 by **adiaz-uf**

---

*Enjoy the game! Can you reach 2048?* 🏆
