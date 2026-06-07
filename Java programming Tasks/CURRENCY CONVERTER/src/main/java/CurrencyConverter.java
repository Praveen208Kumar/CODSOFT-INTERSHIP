import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Scanner;
import org.json.JSONObject;


public class CurrencyConverter {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.println("=============================================");
        System.out.println("      WELCOME TO CURRENCY CONVERTER!         ");
        System.out.println("=============================================");

        
        System.out.print("Enter base currency (e.g., USD, EUR, INR): ");
        String baseCurrency = scanner.next().toUpperCase();

        System.out.print("Enter target currency (e.g., EUR, INR, GBP): ");
        String targetCurrency = scanner.next().toUpperCase();

        
        System.out.print("Enter amount to convert: ");
        double amount = 0;
        if (scanner.hasNextDouble()) {
            amount = scanner.nextDouble();
        } else {
            System.out.println("Invalid amount. Exiting.");
            scanner.close();
            return;
        }

        
        try {
            double rate = fetchExchangeRate(baseCurrency, targetCurrency);
            double convertedAmount = amount * rate;

            
            System.out.println("\n---------------------------------------------");
            System.out.printf("%.2f %s = %.2f %s\n", amount, baseCurrency, convertedAmount, targetCurrency);
            System.out.println("Exchange Rate: 1 " + baseCurrency + " = " + rate + " " + targetCurrency);
            System.out.println("---------------------------------------------");
        } catch (Exception e) {
            System.out.println("\nError: " + e.getMessage());
        }

        scanner.close();
    }

    
    private static double fetchExchangeRate(String base, String target) throws Exception {
        String urlString = "https:
        URL url = new URL(urlString);
        HttpURLConnection connection = (HttpURLConnection) url.openConnection();
        connection.setRequestMethod("GET");

        int responseCode = connection.getResponseCode();
        if (responseCode == 200) {
            BufferedReader reader = new BufferedReader(new InputStreamReader(connection.getInputStream()));
            StringBuilder response = new StringBuilder();
            String line;
            while ((line = reader.readLine()) != null) {
                response.append(line);
            }
            reader.close();

            
            JSONObject jsonObject = new JSONObject(response.toString());
            JSONObject rates = jsonObject.getJSONObject("rates");

            if (rates.has(target)) {
                return rates.getDouble(target);
            } else {
                throw new Exception("Target currency '" + target + "' not found.");
            }
        } else if (responseCode == 404) {
            throw new Exception("Base currency '" + base + "' not found.");
        } else {
            throw new Exception("Failed to fetch exchange rates. API returned code: " + responseCode);
        }
    }
}
