import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix, precision_recall_curve, auc
from sklearn.utils import resample

def main():
    print("--- Credit Card Fraud Detection ---")
    
    
    try:
        df = pd.read_csv('archive/creditcard.csv')
        print("Dataset loaded successfully.")
    except FileNotFoundError:
        print("archive/creditcard.csv not found.")
        return

    
    print("\nPreprocessing data...")
    
    scaler = StandardScaler()
    df['Amount'] = scaler.fit_transform(df['Amount'].values.reshape(-1, 1))
    
    
    df = df.drop(['Time'], axis=1)

    
    
    print("Checking class distribution...")
    print(df['Class'].value_counts())

    
    
    df_majority = df[df.Class == 0]
    df_minority = df[df.Class == 1]
    
    print(f"\nMinority class size: {len(df_minority)}")
    
    
    
    df_majority_downsampled = resample(df_majority, 
                                     replace=False,    
                                     n_samples=len(df_minority), 
                                     random_state=42) 
    
    df_balanced = pd.concat([df_majority_downsampled, df_minority])
    print("Balanced class distribution:")
    print(df_balanced['Class'].value_counts())

    
    X = df_balanced.drop('Class', axis=1)
    y = df_balanced['Class']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    
    print("\nTraining Random Forest Classifier...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    
    print("\nEvaluating model on balanced test set...")
    y_pred = model.predict(X_test)
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    
    print("\nEvaluating model on original imbalanced dataset (Full)...")
    X_full = df.drop('Class', axis=1)
    y_full = df['Class']
    y_full_pred = model.predict(X_full)
    
    print("\nFinal Classification Report (Original Scale):")
    print(classification_report(y_full, y_full_pred))
    
    
    cm = confusion_matrix(y_full, y_full_pred)
    print("\nConfusion Matrix:")
    print(f"True Negatives (Genuine detected): {cm[0][0]}")
    print(f"False Positives (Genuine marked as Fraud): {cm[0][1]}")
    print(f"False Negatives (Fraud missed): {cm[1][0]}")
    print(f"True Positives (Fraud detected): {cm[1][1]}")

if __name__ == "__main__":
    main()
