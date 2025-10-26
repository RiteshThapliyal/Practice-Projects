"""
This program runs till 100 times

You have to guess same number as system have.
"""

import random

chances = 0

while True:
    generate_random_number = random.randint(0, 100)

    user_input = int(input("Guess any number between 0 to 100: "))

    if generate_random_number == user_input:
        print(f"Your guess {user_input} is same as system - {generate_random_number}")
        print("You take",chances,"chances to guess the number.")
        print("Your score is:", 100 - chances)
        break
    if chances == 100:
        print("You lost the game, Try next Time.")
        break
    else:
        print(f"Your guess {user_input} is not same as system - {generate_random_number}")

    chances += 1

    result = ("You have", 100 - chances, "chances.")
    print(result)