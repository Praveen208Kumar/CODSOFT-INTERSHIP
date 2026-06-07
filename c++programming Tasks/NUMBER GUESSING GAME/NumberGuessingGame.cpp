#include <iostream>
#include <cstdlib>
#include <ctime>

int main() {
    
    std::srand(static_cast<unsigned int>(std::time(0)));
    
    
    int randomNumber = std::rand() % 100 + 1;
    int userGuess = 0;
    int attempts = 0;

    std::cout << "--- Number Guessing Game ---" << std::endl;
    std::cout << "I have selected a random number between 1 and 100." << std::endl;
    std::cout << "Can you guess what it is?" << std::endl;

    
    while (userGuess != randomNumber) {
        std::cout << "\nEnter your guess: ";
        
        
        if (!(std::cin >> userGuess)) {
            std::cout << "Invalid input. Please enter a number." << std::endl;
            std::cin.clear(); 
            std::cin.ignore(10000, '\n'); 
            continue;
        }

        attempts++;

        if (userGuess > randomNumber) {
            std::cout << "Too high! Try again." << std::endl;
        } else if (userGuess < randomNumber) {
            std::cout << "Too low! Try again." << std::endl;
        } else {
            std::cout << "\nCongratulations! You guessed the correct number in " << attempts << " attempts!" << std::endl;
        }
    }

    return 0;
}
