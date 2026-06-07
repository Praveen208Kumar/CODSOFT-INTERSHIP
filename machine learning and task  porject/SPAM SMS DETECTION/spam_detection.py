import pandas as pd
import numpy as np
import re
import string
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

def clean_text(text):
    text = text.lower()
    text = re.sub(f"[{re.escape(string.punctuation)}]", "", text)
    text = re.sub(r"\d+", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text

def main():
    print("--- SMS Spam Detection ---")
    
    
    path = r"archive/spam.csv"
    try:
        
        df = pd.read_csv(path, encoding='latin-1')
        print("Dataset loaded successfully.")
    except Exception as e:
        print(f"Error loading data: {e}")
        return

    
    
    df = df.drop(columns=[col for col in df.columns if 'Unnamed' in col or 'v3' in col or 'v4' in col or 'v5' in col])
    
    df.columns = ['Label', 'Message']
    
    print("\nCleaning text data...")
    df['Clean_Message'] = df['Message'].apply(clean_text)

    
    print("Vectorizing text using TF-IDF...")
    tfidf = TfidfVectorizer(stop_words='english', max_features=5000)
    X = tfidf.fit_transform(df['Clean_Message'])
    y = df['Label'] 

    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    
    print("Training Multinomial Naive Bayes classifier...")
    model = MultinomialNB()
    model.fit(X_train, y_train)

    
    y_pred = model.predict(X_test)
    print(f"\nAccuracy Score: {accuracy_score(y_test, y_pred):.4f}")
    
    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))
    
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    
    def predict_spam(message):
        clean_msg = clean_text(message)
        vec_msg = tfidf.transform([clean_msg])
        prediction = model.predict(vec_msg)[0]
        return prediction

    print("\n--- Manual Tests ---")
    test_messages = [
        "Hey, are we still meeting for lunch today?",
        "WINNER! You have won a $1000 gift card. Click here to claim your prize now!",
        "Can you send me the report by EOD?"
    ]
    
    for msg in test_messages:
        result = predict_spam(msg)
        print(f"Message: {msg}")
        print(f"Result: {result.upper()}\n")

if __name__ == "__main__":
    main()
