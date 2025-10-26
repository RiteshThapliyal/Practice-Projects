# advanced calculartor now i am going to make :

def add():
    print("Attention : This program add only Two Numbers")
    a = int(input("Enter number: "))
    b = int(input("Enter another: "))
    result = a + b
    print("Addition is: ",result)


def sub():
    print("Attention : This Program Subtract only Two Numbers")
    a = int(input("Enter number: "))
    b = int(input("Enter another: "))
    result = a - b
    print("Subtraction is: ",result)


def multi():
    print("Attention : This Program Multiply only Two Numbers")
    a = int(input("Enter number: "))
    b = int(input("Enter another: "))
    result = a * b
    print("Multiplication is: ",result)


def divide(): 
    a = int(input("Enter divident: "))
    b = int(input("Enter divisor: "))
    result = a / b
    print("Quotient is: ",result)


# now using the data structures for program further :        

while True:
    num = int(input("Enter 1 for 'Addition', 2 for 'Subtract', 3 for 'Multiply', 4 for 'Divide' and 5 for Exit: "))
    if num == 1:
        add()
    if num == 2:
        sub()
    if num == 3:
        multi()
    if num == 4:
        divide()
    if num == 5:
        print("Exited the Program")
        break  