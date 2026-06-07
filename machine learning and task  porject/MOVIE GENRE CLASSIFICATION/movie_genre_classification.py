import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import re
import string
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, classification_report
from sklearn.preprocessing import LabelEncoder

def clean_text(text):
    text = text.lower()
    text = re.sub(f"[{re.escape(string.punctuation)}]", "", text)
    text = re.sub(r"\d+", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

def main():
    print("--- Movie Genre Classification ---")
    
    
    train_path = r"archive/Genre Classification Dataset/train_data.txt"
    test_path = r"archive/Genre Classification Dataset/test_data.txt"
    
    
    print("Loading training data...")
    try:
        
        train_df = pd.read_csv(train_path, sep=" ::: ", engine="python", names=["ID", "Title", "Genre", "Description"])
        print(f"Loaded {len(train_df)} training samples.")
    except Exception as e:
        print(f"Error loading training data: {e}")
        return

    
    print("Preprocessing text data...")
    train_df['Clean_Description'] = train_df['Description'].apply(clean_text)
    
    
    print("Vectorizing text using TF-IDF...")
    tfidf = TfidfVectorizer(stop_words='english', max_features=10000)
    X = tfidf.fit_transform(train_df['Clean_Description'])
    
    le = LabelEncoder()
    y = le.fit_transform(train_df['Genre'])
    
    
    X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=42)
    
    
    print("Training Multinomial Naive Bayes classifier...")
    model = MultinomialNB()
    model.fit(X_train, y_train)
    
    
    y_pred = model.predict(X_val)
    print(f"\nValidation Accuracy: {accuracy_score(y_val, y_pred):.4f}")
    print("\nClassification Report (top genres):")
    
    print(classification_report(y_val, y_pred, target_names=le.classes_))
    
    
    print("\n--- Custom Genre Prediction ---")
    sample_plots = [
        "A group of astronauts travel through a wormhole in space in an attempt to ensure humanity's survival.",
        "A detective investigates a series of mysterious murders in a dark, rainy city.",
        "A young woman finds herself in a magical world where she must save the kingdom from an evil queen."
    ]
    
    clean_samples = [clean_text(p) for p in sample_plots]
    X_sample = tfidf.transform(clean_samples)
    predictions = model.predict(X_sample)
    
    for plot, pred in zip(sample_plots, predictions):
        print(f"Plot: {plot[:60]}...")
        print(f"Predicted Genre: {le.classes_[pred]}\n")

if __name__ == "__main__":
    main()
