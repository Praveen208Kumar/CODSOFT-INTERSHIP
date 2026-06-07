import java.util.Scanner;
import java.util.List;


public class Main {
    private static StudentManagementSystem sms = new StudentManagementSystem();
    private static Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {
        while (true) {
            displayMenu();
            String choice = getNonEmptyInput("Select an option: ");

            switch (choice) {
                case "1": addStudent(); break;
                case "2": editStudent(); break;
                case "3": removeStudent(); break;
                case "4": searchStudent(); break;
                case "5": displayAll(); break;
                case "6": 
                    System.out.println("Exiting System. Goodbye!");
                    System.exit(0);
                default: 
                    System.out.println("Invalid option. Please try again.");
            }
        }
    }

    private static void displayMenu() {
        System.out.println("\n--- STUDENT MANAGEMENT SYSTEM ---");
        System.out.println("1. Add New Student");
        System.out.println("2. Edit Student Information");
        System.out.println("3. Remove Student");
        System.out.println("4. Search Student");
        System.out.println("5. Display All Students");
        System.out.println("6. Exit");
    }

    private static void addStudent() {
        System.out.println("\n--- Add New Student ---");
        String name = getNonEmptyInput("Enter Name: ");
        String roll = getNonEmptyInput("Enter Roll Number: ");
        
        if (sms.searchStudent(roll) != null) {
            System.out.println("Error: A student with this roll number already exists.");
            return;
        }

        String grade = getNonEmptyInput("Enter Grade: ");
        String email = getNonEmptyInput("Enter Email: ");

        sms.addStudent(new Student(name, roll, grade, email));
        System.out.println("Student added successfully!");
    }

    private static void editStudent() {
        System.out.println("\n--- Edit Student Information ---");
        String roll = getNonEmptyInput("Enter Roll Number of student to edit: ");
        Student s = sms.searchStudent(roll);

        if (s == null) {
            System.out.println("Student not found.");
            return;
        }

        System.out.println("Editing: " + s);
        System.out.println("Press Enter to keep current value.");

        System.out.print("New Name [" + s.getName() + "]: ");
        String name = scanner.nextLine();
        if (!name.isEmpty()) s.setName(name);

        System.out.print("New Grade [" + s.getGrade() + "]: ");
        String grade = scanner.nextLine();
        if (!grade.isEmpty()) s.setGrade(grade);

        System.out.print("New Email [" + s.getEmail() + "]: ");
        String email = scanner.nextLine();
        if (!email.isEmpty()) s.setEmail(email);

        sms.updateStudent();
        System.out.println("Student information updated!");
    }

    private static void removeStudent() {
        System.out.println("\n--- Remove Student ---");
        String roll = getNonEmptyInput("Enter Roll Number to remove: ");
        if (sms.removeStudent(roll)) {
            System.out.println("Student removed successfully.");
        } else {
            System.out.println("Student not found.");
        }
    }

    private static void searchStudent() {
        System.out.println("\n--- Search Student ---");
        String roll = getNonEmptyInput("Enter Roll Number: ");
        Student s = sms.searchStudent(roll);
        if (s != null) {
            System.out.println("Student Found: " + s);
        } else {
            System.out.println("Student not found.");
        }
    }

    private static void displayAll() {
        System.out.println("\n--- All Students ---");
        List<Student> students = sms.getAllStudents();
        if (students.isEmpty()) {
            System.out.println("No students registered.");
        } else {
            for (Student s : students) {
                System.out.println(s);
            }
        }
    }

    
    private static String getNonEmptyInput(String prompt) {
        String input;
        do {
            System.out.print(prompt);
            input = scanner.nextLine().trim();
            if (input.isEmpty()) {
                System.out.println("Error: This field cannot be empty.");
            }
        } while (input.isEmpty());
        return input;
    }
}
