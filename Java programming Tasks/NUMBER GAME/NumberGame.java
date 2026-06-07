import java.util.Scanner;
import java.util.Random;


public class NumberGame {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Random random = new Random();
        
        int totalRounds = 0;
        int roundsWon = 0;
        int totalScore = 0;
        boolean playAgain = true;

        System.out.println("==========================================");
        System.out.println("   WELCOME TO THE NUMBER GUESSING GAME!   ");
        System.out.println("==========================================");
        System.out.println("I've picked a number between 1 and 100.");
        System.out.println("Can you guess it within 7 attempts?");

        while (playAgain) {
            totalRounds++;
            int targetNumber = random.nextInt(100) + 1;
            int maxAttempts = 7;
            int attempts = 0;
            boolean guessedCorrectly = false;

            System.out.println("\n--- Round " + totalRounds + " Start! ---");

            while (attempts < maxAttempts && !guessedCorrectly) {
                System.out.print("Attempt " + (attempts + 1) + "/" + maxAttempts + " - Enter your guess: ");
                
                
                if (!scanner.hasNextInt()) {
                    System.out.println("Oops! That's not a valid number. Please try again.");
                    scanner.next(); 
                    continue;
                }

                int userGuess = scanner.nextInt();
                attempts++;

                if (userGuess == targetNumber) {
                    System.out.println("BINGO! You guessed the correct number: " + targetNumber);
                    guessedCorrectly = true;
                    roundsWon++;
                    
                    int roundPoints = (maxAttempts - attempts + 1) * 10;
                    totalScore += roundPoints;
                    System.out.println("Round Score: " + roundPoints + " points.");
                } else if (userGuess < targetNumber) {
                    System.out.println("Too low! Try a higher number.");
                } else {
                    System.out.println("Too high! Try a lower number.");
                }

                if (!guessedCorrectly && attempts == maxAttempts) {
                    System.out.println("\nGame Over! You've run out of attempts.");
                    System.out.println("The secret number was: " + targetNumber);
                }
            }

            
            System.out.println("\n------------------------------------------");
            System.out.println("SCOREBOARD AFTER ROUND " + totalRounds);
            System.out.println("Rounds Won: " + roundsWon);
            System.out.println("Total Score: " + totalScore);
            System.out.println("------------------------------------------");

            
            System.out.print("\nDo you want to play another round? (yes/no): ");
            String choice = scanner.next().toLowerCase();
            playAgain = choice.startsWith("y");
        }

        System.out.println("\n==========================================");
        System.out.println("   FINAL RESULTS - THANKS FOR PLAYING!   ");
        System.out.println("Total Rounds Played: " + totalRounds);
        System.out.println("Total Rounds Won   : " + roundsWon);
        System.out.println("Final Total Score  : " + totalScore);
        System.out.println("==========================================");

        scanner.close();
    }
}
