import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score

def main():
    print("--- Customer Churn Prediction ---")
    
    
    path = r"archive/Churn_Modelling.csv"
    try:
        df = pd.read_csv(path)
        print("Dataset loaded successfully.")
    except Exception as e:
        print(f"Error loading data: {e}")
        return

    
    print("\nPreprocessing data...")
    
    df = df.drop(['RowNumber', 'CustomerId', 'Surname'], axis=1)
    
    
    le = LabelEncoder()
    df['Gender'] = le.fit_transform(df['Gender'])
    df['Geography'] = le.fit_transform(df['Geography'])
    
    
    X = df.drop('Exited', axis=1)
    y = df['Exited']
    
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    
    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)
    X_test = scaler.transform(X_test)
    
    
    print("Training Random Forest Classifier...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    
    y_pred = model.predict(X_test)
    print(f"\nAccuracy Score: {accuracy_score(y_test, y_pred):.4f}")
    
    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))
    
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    
    
    importances = pd.Series(model.feature_importances_, index=X.columns).sort_values(ascending=False)
    print("\nFeature Importances:")
    print(importances)

    
    print("\n--- Sample Prediction ---")
    
    
    sample_customer = np.array([[600, 0, 1, 40, 3, 60000, 2, 1, 1, 50000]])
    sample_customer_scaled = scaler.transform(sample_customer)
    prediction = model.predict(sample_customer_scaled)
    print(f"Predicted Status: {'Churn' if prediction[0] == 1 else 'Stay'}")

if __name__ == "__main__":
    main()
