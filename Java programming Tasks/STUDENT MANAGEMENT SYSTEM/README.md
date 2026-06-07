# Student Management System (Java)

A comprehensive console-based application for managing student records with persistent storage and robust validation.

## Features
- **Add New Students**: Capture name, roll number, grade, and email.
- **Edit Records**: Update existing student information easily.
- **Search Functionality**: Quickly find students by their unique roll number.
- **Remove Students**: Delete outdated or incorrect records.
- **Display All**: View a neatly formatted list of all registered students.
- **Persistent Storage**: All data is automatically saved to and loaded from `students.txt`.
- **Input Validation**: Ensures mandatory fields are provided and prevents data format errors.

## How to Run

### 1. Compile the program
Open your terminal in this folder and run:
```bash
javac *.java
```

### 2. Run the application
Start the system with:
```bash
java Main
```

## System Logic
- **Data Model**: The `Student` class encapsulates student data.
- **Management Logic**: The `StudentManagementSystem` class handles the internal list, searching, and file I/O operations.
- **User Interface**: The `Main` class provides a menu-driven interface with input validation wrappers to ensure data integrity.
- **Storage**: Data is stored in a comma-separated format within `students.txt`, allowing the system to resume from where it left off.

---
*Developed for the CodeSoft Internship Program.*
