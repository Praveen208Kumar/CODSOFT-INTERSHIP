import random

def get_computer_choice():
    choices = ['rock', 'paper', 'scissors']
    return random.choice(choices)

def determine_winner(user_choice, computer_choice):
    if user_choice == computer_choice:
        return "tie"
    
    if (user_choice == 'rock' and computer_choice == 'scissors') or \
       (user_choice == 'scissors' and computer_choice == 'paper') or \
       (user_choice == 'paper' and computer_choice == 'rock'):
        return "user"
    
    return "computer"

def main():
    user_score = 0
    computer_score = 0
    
    print("--- Rock-Paper-Scissors Game ---")
    print("Instructions: Enter 'rock', 'paper', or 'scissors' to play.")
    print("To stop playing, you can type 'exit' at any time.")

    while True:
        print(f"\nScore - You: {user_score} | Computer: {computer_score}")
        user_choice = input("Your choice: ").lower().strip()

        if user_choice == 'exit':
            break

        if user_choice not in ['rock', 'paper', 'scissors']:
            print("Invalid choice. Please choose rock, paper, or scissors.")
            continue

        computer_choice = get_computer_choice()
        print(f"Computer chose: {computer_choice}")

        winner = determine_winner(user_choice, computer_choice)

        if winner == "tie":
            print(f"It's a tie! Both chose {user_choice}.")
        elif winner == "user":
            print(f"You win! {user_choice.capitalize()} beats {computer_choice}.")
            user_score += 1
        else:
            print(f"You lose! {computer_choice.capitalize()} beats {user_choice}.")
            computer_score += 1

        play_again = input("\nDo you want to play another round? (yes/no): ").lower().strip()
        if play_again != 'yes' and play_again != 'y':
            break

    print("\n--- Final Score ---")
    print(f"You: {user_score} | Computer: {computer_score}")
    print("Thanks for playing! Goodbye!")

if __name__ == "__main__":
    main()
