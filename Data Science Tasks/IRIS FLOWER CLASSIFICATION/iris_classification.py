import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix
from sklearn.datasets import load_iris

def main():
    print("--- Iris Flower Classification ---")
    
    
    target_names = ['setosa', 'versicolor', 'virginica']
    try:
        
        df = pd.read_csv('archive/IRIS.csv')
        print("Dataset loaded successfully from archive/IRIS.csv.")
        if 'species' in df.columns:
            target_names = sorted(df['species'].unique())
    except FileNotFoundError:
        print("archive/IRIS.csv not found. Falling back to sklearn dataset...")
        iris = load_iris()
        target_names = list(iris.target_names)
        df = pd.DataFrame(data=iris.data, columns=iris.feature_names)
        df['species'] = iris.target
        df['species'] = df['species'].apply(lambda x: target_names[x])

    
    if 'species' in df.columns and 'species_name' not in df.columns:
        df['species_name'] = df['species']
    elif 'species' not in df.columns and 'species_name' in df.columns:
        df['species'] = df['species_name']

    print("\nDataset Sample:")
    print(df.head())

    
    print("\nGenerating pairplot for data visualization...")
    sns.pairplot(df.drop('species', axis=1), hue='species_name')
    plt.suptitle("Iris Dataset Pairplot", y=1.02)
    plt.savefig('iris_pairplot.png')
    print("Pairplot saved as 'iris_pairplot.png'")

    
    X = df.drop(['species', 'species_name'], axis=1)
    y = df['species']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

    
    print("\nTraining K-Nearest Neighbors (KNN) Model...")
    knn = KNeighborsClassifier(n_neighbors=3)
    knn.fit(X_train, y_train)

    
    y_pred = knn.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"\nModel Accuracy: {accuracy * 100:.2f}%")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=target_names))

    
    print("\n--- Manual Prediction Example ---")
    sample_measurements = np.array([[5.1, 3.5, 1.4, 0.2]]) 
    prediction = knn.predict(sample_measurements)
    print(f"Measurements: {sample_measurements[0]}")
    print(f"Predicted Species: {target_names[prediction[0]]}")

if __name__ == "__main__":
    main()
