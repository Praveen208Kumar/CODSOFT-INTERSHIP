import java.util.Scanner;

public class GradeCalculator {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.println("--- Student Grade Calculator ---");
        System.out.print("Enter the number of subjects: ");
        while (!scanner.hasNextInt()) {
            System.out.println("Please enter a valid number.");
            scanner.next();
        }
        int numSubjects = scanner.nextInt();

        if (numSubjects <= 0) {
            System.out.println("Number of subjects must be greater than zero.");
            return;
        }

        double[] marks = new double[numSubjects];
        double totalMarks = 0;

        for (int i = 0; i < numSubjects; i++) {
            System.out.printf("Enter marks for subject %d (out of 100): ", i + 1);
            double subjectMark = -1;
            while (subjectMark < 0 || subjectMark > 100) {
                if (scanner.hasNextDouble()) {
                    subjectMark = scanner.nextDouble();
                    if (subjectMark < 0 || subjectMark > 100) {
                        System.out.println("Marks should be between 0 and 100. Please try again.");
                    }
                } else {
                    System.out.println("Invalid input. Please enter a numeric value.");
                    scanner.next();
                }
            }
            marks[i] = subjectMark;
            totalMarks += subjectMark;
        }

        double averagePercentage = totalMarks / numSubjects;
        String grade = calculateGrade(averagePercentage);

        System.out.println("\n--- Results ---");
        System.out.printf("Total Marks: %.2f / %d%n", totalMarks, numSubjects * 100);
        System.out.printf("Average Percentage: %.2f%%%n", averagePercentage);
        System.out.println("Grade: " + grade);

        scanner.close();
    }

    private static String calculateGrade(double percentage) {
        if (percentage >= 90) {
            return "A+";
        } else if (percentage >= 80) {
            return "A";
        } else if (percentage >= 70) {
            return "B";
        } else if (percentage >= 60) {
            return "C";
        } else if (percentage >= 50) {
            return "D";
        } else {
            return "F";
        }
    }
}
