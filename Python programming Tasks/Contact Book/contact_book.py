import sys

class Contact:
    def __init__(self, name, phone, email, address):
        self.name = name
        self.phone = phone
        self.email = email
        self.address = address

    def __str__(self):
        return f"Name: {self.name}\nPhone: {self.phone}\nEmail: {self.email}\nAddress: {self.address}"

class ContactBook:
    def __init__(self):
        self.contacts = []

    def add_contact(self):
        print("\n--- Add New Contact ---")
        name = input("Enter Name: ").strip()
        phone = input("Enter Phone Number: ").strip()
        email = input("Enter Email: ").strip()
        address = input("Enter Address: ").strip()
        
        if name and phone:
            self.contacts.append(Contact(name, phone, email, address))
            print("Contact added successfully!")
        else:
            print("Name and Phone Number are required.")

    def view_contacts(self):
        if not self.contacts:
            print("\nContact list is empty.")
        else:
            print("\n--- Contact List ---")
            for i, contact in enumerate(self.contacts, 1):
                print(f"{i}. {contact.name} - {contact.phone}")

    def search_contact(self):
        query = input("\nEnter name or phone number to search: ").strip().lower()
        results = [c for c in self.contacts if query in c.name.lower() or query in c.phone]
        
        if not results:
            print("No contacts found.")
        else:
            print("\n--- Search Results ---")
            for contact in results:
                print("-" * 20)
                print(contact)
            print("-" * 20)

    def update_contact(self):
        self.view_contacts()
        if not self.contacts:
            return
            
        try:
            choice = int(input("\nEnter the contact number to update: "))
            if 1 <= choice <= len(self.contacts):
                contact = self.contacts[choice - 1]
                print(f"\nUpdating: {contact.name}")
                
                name = input(f"Enter New Name (leave blank to keep '{contact.name}'): ").strip()
                phone = input(f"Enter New Phone (leave blank to keep '{contact.phone}'): ").strip()
                email = input(f"Enter New Email (leave blank to keep '{contact.email}'): ").strip()
                address = input(f"Enter New Address (leave blank to keep '{contact.address}'): ").strip()
                
                if name: contact.name = name
                if phone: contact.phone = phone
                if email: contact.email = email
                if address: contact.address = address
                
                print("Contact updated successfully!")
            else:
                print("Invalid contact number.")
        except ValueError:
            print("Invalid input. Please enter a number.")

    def delete_contact(self):
        self.view_contacts()
        if not self.contacts:
            return
            
        try:
            choice = int(input("\nEnter the contact number to delete: "))
            if 1 <= choice <= len(self.contacts):
                removed = self.contacts.pop(choice - 1)
                print(f"Contact for '{removed.name}' deleted successfully.")
            else:
                print("Invalid contact number.")
        except ValueError:
            print("Invalid input. Please enter a number.")

def main():
    book = ContactBook()
    
    while True:
        print("\n--- Contact Book Menu ---")
        print("1. Add Contact")
        print("2. View Contact List")
        print("3. Search Contact")
        print("4. Update Contact")
        print("5. Delete Contact")
        print("6. Exit")
        
        choice = input("Choose an option (1-6): ").strip()
        
        if choice == '1':
            book.add_contact()
        elif choice == '2':
            book.view_contacts()
        elif choice == '3':
            book.search_contact()
        elif choice == '4':
            book.update_contact()
        elif choice == '5':
            book.delete_contact()
        elif choice == '6':
            print("Goodbye!")
            break
        else:
            print("Invalid choice. Please try again.")

if __name__ == "__main__":
    main()
