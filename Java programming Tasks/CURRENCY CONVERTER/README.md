# Currency Converter (Java)

A robust command-line application that performs real-time currency conversion using live exchange rates.

## Features
- **Live Rates**: Fetches real-time exchange rates from the `exchangerate-api.com` public API.
- **Dynamic Conversion**: Supports multiple world currencies (USD, EUR, INR, GBP, etc.).
- **User-Friendly**: Interactive console interface for easy selection and amount input.
- **Robust Parsing**: Uses the `org.json` library for reliable data extraction.

## Prerequisites
- **Java JDK 8 or higher**
- **Apache Maven** installed and configured in your system's PATH.

## How to Build and Run

### 1. Build the project
Open your terminal in this folder and run:
```bash
mvn clean compile
```

### 2. Run the application
Start the converter with:
```bash
mvn exec:java
```

## How It Works
1. The app prompts you for a **Base Currency** (the currency you have).
2. It prompts you for a **Target Currency** (the currency you want).
3. It asks for the **Amount** to convert.
4. The app sends a secure request to the exchange rate API.
5. It parses the returned JSON data to find the specific rate.
6. The converted amount is displayed instantly along with the current exchange rate.

---
*Developed for the CodeSoft Internship Program.*
