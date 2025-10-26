import random

capital_text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
small_text = "abcdefghijklmnopqrstuvwxyz"
number = "0123456789"
special_character = "@#%&!"

length = int(input("Enter the length of the Password: "))
combine = capital_text + small_text + number + special_character

password = random.sample(combine, length)
final_password = "".join(password)
print(f"Your {length} Digit Password is:",final_password)