import random
import string

def generate_password(length):
    
    characters = string.ascii_letters + string.digits + string.punctuation
    
    
    password = ''.join(random.choice(characters) for _ in range(length))
    return password

def main():
    print("--- Password Generator ---")
    
    while True:
        try:
            
            length_input = input("\nEnter the desired length of the password (or 'q' to quit): ")
            
            if length_input.lower() == 'q':
                print("Exiting Password Generator. Goodbye!")
                break
                
            length = int(length_input)
            
            if length < 4:
                print("For security, password length should be at least 4. Please try again.")
                continue
                
            
            password = generate_password(length)
            print(f"Generated Password: {password}")
            
        except ValueError:
            print("Invalid input. Please enter a whole number for the length.")

if __name__ == "__main__":
    main()
