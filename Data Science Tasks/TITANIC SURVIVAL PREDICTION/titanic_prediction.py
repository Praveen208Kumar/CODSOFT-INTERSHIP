import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.preprocessing import LabelEncoder



try:
    df = pd.read_csv('archive/Titanic-Dataset.csv')
    print("Dataset loaded successfully from archive/Titanic-Dataset.csv.")
except FileNotFoundError:
    print("archive/Titanic-Dataset.csv not found. Creating a sample dataset for demonstration...")
    
    data = {
        'Survived': [0, 1, 1, 1, 0, 0, 0, 1, 1, 0] * 10,
        'Pclass': [3, 1, 3, 1, 3, 3, 1, 3, 2, 3] * 10,
        'Sex': ['male', 'female', 'female', 'female', 'male', 'male', 'male', 'female', 'female', 'male'] * 10,
        'Age': [22, 38, 26, 35, 35, np.nan, 54, 2, 27, 14] * 10,
        'SibSp': [1, 1, 0, 1, 0, 0, 0, 3, 0, 1] * 10,
        'Parch': [0, 0, 0, 0, 0, 0, 0, 1, 0, 0] * 10,
        'Fare': [7.25, 71.28, 7.92, 53.10, 8.05, 8.45, 51.86, 21.07, 11.13, 30.07] * 10,
        'Embarked': ['S', 'C', 'S', 'S', 'S', 'Q', 'S', 'S', 'S', 'C'] * 10
    }
    df = pd.DataFrame(data)


print("\n--- Data Preprocessing ---")


df['Age'] = df['Age'].fillna(df['Age'].median())


if 'Embarked' in df.columns:
    df['Embarked'] = df['Embarked'].fillna(df['Embarked'].mode()[0])


cols_to_drop = ['PassengerId', 'Name', 'Ticket', 'Cabin']
df = df.drop(columns=[col for col in cols_to_drop if col in df.columns])


le = LabelEncoder()
df['Sex'] = le.fit_transform(df['Sex']) 
df['Embarked'] = le.fit_transform(df['Embarked'])


X = df.drop('Survived', axis=1)
y = df['Survived']


X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)


print("\n--- Training Random Forest Model ---")
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)


y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print(f"\nModel Accuracy: {accuracy * 100:.2f}%")
print("\nClassification Report:")
print(classification_report(y_test, y_pred))


importances = pd.Series(model.feature_importances_, index=X.columns).sort_values(ascending=False)
print("\nFeature Importances:")
print(importances)


df.to_csv('processed_titanic_data.csv', index=False)
print("\nProcessed data saved to 'processed_titanic_data.csv'")
