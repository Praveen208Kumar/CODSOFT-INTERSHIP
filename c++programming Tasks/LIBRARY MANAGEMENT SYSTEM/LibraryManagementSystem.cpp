#include <iostream>
#include <vector>
#include <string>
#include <ctime>
#include <iomanip>
#include <algorithm>

using namespace std;


struct Book {
    string title;
    string author;
    string isbn;
    bool isAvailable;

    Book(string t, string a, string i) : title(t), author(a), isbn(i), isAvailable(true) {}
};


struct Borrower {
    string name;
    string id;

    Borrower(string n, string i) : name(n), id(i) {}
};


struct Transaction {
    string isbn;
    string borrowerId;
    time_t checkoutDate;
    time_t dueDate;
    bool isReturned;

    Transaction(string i, string b, time_t checkout) : isbn(i), borrowerId(b), checkoutDate(checkout), isReturned(false) {
        
        dueDate = checkout + (14 * 24 * 60 * 60);
    }
};

class LibrarySystem {
private:
    vector<Book> books;
    vector<Borrower> borrowers;
    vector<Transaction> transactions;
    const double finePerDay = 0.50; 

public:
    void addBook() {
        string t, a, i;
        cout << "Enter Book Title: ";
        cin.ignore();
        getline(cin, t);
        cout << "Enter Author: ";
        getline(cin, a);
        cout << "Enter ISBN: ";
        getline(cin, i);
        books.emplace_back(t, a, i);
        cout << "Book added successfully!" << endl;
    }

    void addBorrower() {
        string n, id;
        cout << "Enter Borrower Name: ";
        cin.ignore();
        getline(cin, n);
        cout << "Enter Borrower ID: ";
        getline(cin, id);
        borrowers.emplace_back(n, id);
        cout << "Borrower registered successfully!" << endl;
    }

    void searchBook() {
        string query;
        cout << "Enter Search Query (Title, Author, or ISBN): ";
        cin.ignore();
        getline(cin, query);
        transform(query.begin(), query.end(), query.begin(), ::tolower);

        cout << "\nSearch Results:" << endl;
        bool found = false;
        for (const auto& b : books) {
            string t = b.title, a = b.author, i = b.isbn;
            transform(t.begin(), t.end(), t.begin(), ::tolower);
            transform(a.begin(), a.end(), a.begin(), ::tolower);
            
            if (t.find(query) != string::npos || a.find(query) != string::npos || i.find(query) != string::npos) {
                cout << "Title: " << b.title << " | Author: " << b.author << " | ISBN: " << b.isbn 
                     << " | Status: " << (b.isAvailable ? "Available" : "Checked Out") << endl;
                found = true;
            }
        }
        if (!found) cout << "No books found matching the query." << endl;
    }

    void checkoutBook() {
        string isbn, borrowerId;
        cout << "Enter ISBN of the book to checkout: ";
        cin >> isbn;
        
        auto bookIt = find_if(books.begin(), books.end(), [&](const Book& b) { return b.isbn == isbn; });
        if (bookIt == books.end()) {
            cout << "Book not found." << endl;
            return;
        }
        if (!bookIt->isAvailable) {
            cout << "Book is already checked out." << endl;
            return;
        }

        cout << "Enter Borrower ID: ";
        cin >> borrowerId;
        auto borrowerIt = find_if(borrowers.begin(), borrowers.end(), [&](const Borrower& b) { return b.id == borrowerId; });
        if (borrowerIt == borrowers.end()) {
            cout << "Borrower not found." << endl;
            return;
        }

        bookIt->isAvailable = false;
        transactions.emplace_back(isbn, borrowerId, time(0));
        cout << "Book checked out successfully! Due date: " << ctime(&transactions.back().dueDate);
    }

    void returnBook() {
        string isbn;
        cout << "Enter ISBN of the book to return: ";
        cin >> isbn;

        auto transIt = find_if(transactions.begin(), transactions.end(), [&](const Transaction& t) { 
            return t.isbn == isbn && !t.isReturned; 
        });

        if (transIt == transactions.end()) {
            cout << "No active transaction found for this ISBN." << endl;
            return;
        }

        auto bookIt = find_if(books.begin(), books.end(), [&](Book& b) { return b.isbn == isbn; });
        bookIt->isAvailable = true;
        transIt->isReturned = true;

        time_t returnTime = time(0);
        if (returnTime > transIt->dueDate) {
            double daysOverdue = difftime(returnTime, transIt->dueDate) / (24 * 3600);
            double fine = daysOverdue * finePerDay;
            cout << "Book is overdue by " << (int)daysOverdue << " days. Fine: $" << fixed << setprecision(2) << fine << endl;
        }

        cout << "Book returned successfully!" << endl;
    }
};

int main() {
    LibrarySystem lib;
    int choice;

    while (true) {
        cout << "\n--- LIBRARY MANAGEMENT SYSTEM ---" << endl;
        cout << "1. Add Book" << endl;
        cout << "2. Add Borrower" << endl;
        cout << "3. Search Book" << endl;
        cout << "4. Checkout Book" << endl;
        cout << "5. Return Book" << endl;
        cout << "6. Exit" << endl;
        cout << "Enter choice: ";
        
        if (!(cin >> choice)) {
            cout << "Invalid input." << endl;
            cin.clear();
            cin.ignore(10000, '\n');
            continue;
        }

        switch (choice) {
            case 1: lib.addBook(); break;
            case 2: lib.addBorrower(); break;
            case 3: lib.searchBook(); break;
            case 4: lib.checkoutBook(); break;
            case 5: lib.returnBook(); break;
            case 6: cout << "Exiting..." << endl; return 0;
            default: cout << "Invalid choice." << endl;
        }
    }
    return 0;
}
