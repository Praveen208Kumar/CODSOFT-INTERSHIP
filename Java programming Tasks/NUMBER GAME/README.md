# Number Guessing Game (Java)

A fun, round-based console application where you guess a hidden number!

## Features
- **Random Number Generation**: A new number (1-100) is picked for every round.
- **Limited Attempts**: You only have 7 chances to get it right.
- **Smart Feedback**: The game tells you if your guess is "Too high" or "Too low".
- **Score System**: Earn points based on how quickly you guess the number.
- **Multiple Rounds**: Play as many rounds as you like and track your total wins.
- **Input Safety**: Handles accidental non-numeric inputs without crashing.

## How to Run

### 1. Compile the program
Open your terminal or command prompt in this folder and run:
```bash
javac NumberGame.java
```

### 2. Run the program
After compilation, start the game with:
```bash
java NumberGame
```

## Gameplay Rules
- Guess a number between 1 and 100.
- If you guess correctly within 7 attempts, you win the round.
- Points are awarded: `(8 - attempts_taken) * 10`.
- At the end of each round, you'll see your current scoreboard and can choose to play again.

---
*Created for the CodeSoft Programming Internship Task.*
