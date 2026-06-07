#include <iostream>
#include <vector>
#include <string>

using namespace std;

struct Task {
    string description;
    bool isCompleted;

    Task(string desc) : description(desc), isCompleted(false) {}
};

class ToDoListManager {
private:
    vector<Task> tasks;

public:
    void addTask() {
        cout << "Enter the task description: ";
        string desc;
        cin.ignore();
        getline(cin, desc);
        tasks.emplace_back(desc);
        cout << "Task added successfully!" << endl;
    }

    void viewTasks() {
        if (tasks.empty()) {
            cout << "\nYour to-do list is empty." << endl;
            return;
        }

        cout << "\n--- Current Tasks ---" << endl;
        for (size_t i = 0; i < tasks.size(); ++i) {
            cout << i + 1 << ". [" << (tasks[i].isCompleted ? "Completed" : "Pending") << "] " 
                 << tasks[i].description << endl;
        }
    }

    void markTaskCompleted() {
        viewTasks();
        if (tasks.empty()) return;

        cout << "Enter the task number to mark as completed: ";
        int taskNum;
        if (!(cin >> taskNum) || taskNum < 1 || taskNum > static_cast<int>(tasks.size())) {
            cout << "Invalid task number." << endl;
            cin.clear();
            cin.ignore(10000, '\n');
            return;
        }

        tasks[taskNum - 1].isCompleted = true;
        cout << "Task marked as completed!" << endl;
    }

    void removeTask() {
        viewTasks();
        if (tasks.empty()) return;

        cout << "Enter the task number to remove: ";
        int taskNum;
        if (!(cin >> taskNum) || taskNum < 1 || taskNum > static_cast<int>(tasks.size())) {
            cout << "Invalid task number." << endl;
            cin.clear();
            cin.ignore(10000, '\n');
            return;
        }

        cout << "Removing task: " << tasks[taskNum - 1].description << endl;
        tasks.erase(tasks.begin() + (taskNum - 1));
        cout << "Task removed successfully!" << endl;
    }
};

int main() {
    ToDoListManager manager;
    int choice;

    while (true) {
        cout << "\n--- TO-DO LIST MANAGER ---" << endl;
        cout << "1. Add Task" << endl;
        cout << "2. View Tasks" << endl;
        cout << "3. Mark Task as Completed" << endl;
        cout << "4. Remove Task" << endl;
        cout << "5. Exit" << endl;
        cout << "Enter your choice: ";

        if (!(cin >> choice)) {
            cout << "Invalid input. Please enter a number." << endl;
            cin.clear();
            cin.ignore(10000, '\n');
            continue;
        }

        switch (choice) {
            case 1:
                manager.addTask();
                break;
            case 2:
                manager.viewTasks();
                break;
            case 3:
                manager.markTaskCompleted();
                break;
            case 4:
                manager.removeTask();
                break;
            case 5:
                cout << "Exiting. Goodbye!" << endl;
                return 0;
            default:
                cout << "Invalid choice. Please try again." << endl;
        }
    }

    return 0;
}
