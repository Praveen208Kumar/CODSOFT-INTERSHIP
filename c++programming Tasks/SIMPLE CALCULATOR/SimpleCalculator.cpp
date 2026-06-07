#include <iostream>

int main() {
    double num1, num2;
    char operation;

    std::cout << "--- Simple Calculator ---" << std::endl;
    std::cout << "Enter first number: ";
    if (!(std::cin >> num1)) {
        std::cout << "Invalid input. Please enter a numeric value." << std::endl;
        return 1;
    }

    std::cout << "Enter an operator (+, -, *, /): ";
    std::cin >> operation;

    std::cout << "Enter second number: ";
    if (!(std::cin >> num2)) {
        std::cout << "Invalid input. Please enter a numeric value." << std::endl;
        return 1;
    }

    std::cout << "\nResult: ";
    switch (operation) {
        case '+':
            std::cout << num1 << " + " << num2 << " = " << num1 + num2 << std::endl;
            break;
        case '-':
            std::cout << num1 << " - " << num2 << " = " << num1 - num2 << std::endl;
            break;
        case '*':
            std::cout << num1 << " * " << num2 << " = " << num1 * num2 << std::endl;
            break;
        case '/':
            if (num2 != 0) {
                std::cout << num1 << " / " << num2 << " = " << num1 / num2 << std::endl;
            } else {
                std::cout << "Error! Division by zero is not allowed." << std::endl;
            }
            break;
        default:
            std::cout << "Invalid operator! Please use +, -, *, or /." << std::endl;
            break;
    }

    return 0;
}
