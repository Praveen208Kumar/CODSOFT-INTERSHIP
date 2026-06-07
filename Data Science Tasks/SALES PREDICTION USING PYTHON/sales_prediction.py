import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

def main():
    print("--- Sales Prediction using Advertising Data ---")
    
    
    try:
        df = pd.read_csv('advertising.csv')
        print("Dataset loaded successfully.")
    except FileNotFoundError:
        print("advertising.csv not found.")
        return

    print("\nDataset Sample:")
    print(df.head())

    
    print("\nAnalyzing correlations...")
    correlation_matrix = df.corr()
    print(correlation_matrix['Sales'].sort_values(ascending=False))

    
    sns.pairplot(df, x_vars=['TV', 'Radio', 'Newspaper'], y_vars='Sales', height=5, aspect=0.7, kind='reg')
    plt.savefig('sales_relationships.png')
    print("\nRelationship plots saved as 'sales_relationships.png'")

    
    
    
    X = df[['TV', 'Radio', 'Newspaper']]
    y = df['Sales']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    
    print("\nTraining Linear Regression Model...")
    model = LinearRegression()
    model.fit(X_train, y_train)

    
    y_pred = model.predict(X_test)
    
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"\nModel Performance:")
    print(f"Mean Squared Error: {mse:.4f}")
    print(f"R-squared Score: {r2:.4f}")

    
    coeff_df = pd.DataFrame(model.coef_, X.columns, columns=['Coefficient'])
    print("\nModel Coefficients (Impact of each channel on Sales):")
    print(coeff_df)

    
    print("\n--- Sales Forecast Example ---")
    
    example_spend = np.array([[200, 30, 10]])
    prediction = model.predict(example_spend)
    print(f"Investment: TV=$200, Radio=$30, Newspaper=$10")
    print(f"Predicted Sales: {prediction[0]:.2f} units")

if __name__ == "__main__":
    main()
