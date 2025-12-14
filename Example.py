import random

# Generate a random number between 1 and 100
secret_number = random.randint(1, 100)

print("Welcome to the Number Guessing Game!")
print("I'm thinking of a number between 1 and 100.")
print("Can you guess what it is?")

# Game loop
while True:
    try:
        # Get user's guess
        guess = int(input("\nEnter your guess: "))
        
        # Check if the guess is correct
        if guess == secret_number:
            print(f"Congratulations! You guessed it! The number was {secret_number}.")
            break
        elif guess < secret_number:
            print("Too low! Try again.")
        else:
            print("Too high! Try again.")
    
    except ValueError:
        print("Please enter a valid number!")

