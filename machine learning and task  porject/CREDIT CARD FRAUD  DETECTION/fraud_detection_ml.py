import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score
from datetime import datetime

def prepare_data(df):
    
    df['trans_date_trans_time'] = pd.to_datetime(df['trans_date_trans_time'])
    df['dob'] = pd.to_datetime(df['dob'])
    
    
    df['age'] = (df['trans_date_trans_time'] - df['dob']).dt.days // 365
    
    
    df['hour'] = df['trans_date_trans_time'].dt.hour
    df['day_of_week'] = df['trans_date_trans_time'].dt.dayofweek
    
    
    features = ['category', 'amt', 'gender', 'city_pop', 'job', 'age', 'hour', 'day_of_week', 'lat', 'long', 'merch_lat', 'merch_long']
    X = df[features].copy()
    y = df['is_fraud']
    
    
    le = LabelEncoder()
    for col in ['category', 'gender', 'job']:
        X[col] = le.fit_transform(X[col])
        
    return X, y

def main():
    print("--- Credit Card Fraud Detection (ML Edition) ---")
    
    
    train_path = r"archive/fraudTrain.csv"
    test_path = r"archive/fraudTest.csv"
    
    
    print("Loading data...")
    try:
        
        
        train_df = pd.read_csv(train_path, nrows=100000) 
        test_df = pd.read_csv(test_path, nrows=20000)
        print(f"Loaded {len(train_df)} training and {len(test_df)} testing samples.")
    except Exception as e:
        print(f"Error loading data: {e}")
        return

    
    print("Preparing features and engineering new variables...")
    X_train, y_train = prepare_data(train_df)
    X_test, y_test = prepare_data(test_df)
    
    
    print("Training Random Forest Classifier (Optimized for imbalanced data)...")
    
    model = RandomForestClassifier(n_estimators=100, class_weight='balanced', random_state=42, n_jobs=-1)
    model.fit(X_train, y_train)
    
    
    print("\n--- Model Evaluation ---")
    y_pred = model.predict(X_test)
    y_prob = model.predict_proba(X_test)[:, 1]
    
    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))
    
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    
    print(f"ROC-AUC Score: {roc_auc_score(y_test, y_prob):.4f}")
    
    
    print("\nTop 5 Features Influencing Fraud Detection:")
    importances = pd.Series(model.feature_importances_, index=X_train.columns).sort_values(ascending=False)
    print(importances.head(5))

    
    def check_transaction(amt, category, age, hour):
        print(f"\nScanning custom transaction: ${amt} in {category} at hour {hour}...")
        
        if amt > 500:
            print("Alert: High amount detected!")
        else:
            print("Transaction appears normal based on basic checks.")

    check_transaction(1200, 'grocery_pos', 35, 23)

if __name__ == "__main__":
    main()
