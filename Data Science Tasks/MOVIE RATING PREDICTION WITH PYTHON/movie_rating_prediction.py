import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
from sklearn.preprocessing import LabelEncoder


try:
    
    
    df = pd.read_csv('archive/IMDb Movies India.csv', encoding='latin1')
    print("Dataset loaded successfully from archive/IMDb Movies India.csv.")
except FileNotFoundError:
    print("archive/IMDb Movies India.csv not found. Creating a sample dataset for demonstration...")
    


print("\n--- Data Preprocessing ---")


if 'Rating' in df.columns:
    
    df = df.dropna(subset=['Rating'])
    
    
    if 'Votes' in df.columns:
        df['Votes'] = df['Votes'].astype(str).str.replace(',', '').str.replace('$', '').str.replace('M', '')
        df['Votes'] = pd.to_numeric(df['Votes'], errors='coerce').fillna(0)
        
    
    if 'Duration' in df.columns:
        df['Duration'] = df['Duration'].astype(str).str.replace(' min', '')
        df['Duration'] = pd.to_numeric(df['Duration'], errors='coerce')
        df['Duration'] = df['Duration'].fillna(df['Duration'].median())


categorical_cols = ['Genre', 'Director', 'Actor 1', 'Actor 2', 'Actor 3']

categorical_cols = [col for col in categorical_cols if col in df.columns]

for col in categorical_cols:
    df[col] = df[col].fillna('Unknown')


label_encoders = {}
for col in categorical_cols:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col].astype(str))
    label_encoders[col] = le



features = categorical_cols + ['Duration', 'Votes']
X = df[features]
y = df['Rating']


X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)


print("\n--- Training Random Forest Regressor ---")
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)


y_pred = model.predict(X_test)

mse = mean_squared_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

print(f"\nMean Squared Error: {mse:.4f}")
print(f"R2 Score: {r2:.4f}")


print("\nFeature Importances:")
importances = pd.Series(model.feature_importances_, index=X.columns).sort_values(ascending=False)
print(importances)


def predict_rating(genre, director, actor1, actor2, actor3, duration, votes):
    try:
        input_data = pd.DataFrame({
            'Genre': [label_encoders['Genre'].transform([genre])[0]],
            'Director': [label_encoders['Director'].transform([director])[0]],
            'Actor 1': [label_encoders['Actor 1'].transform([actor1])[0]],
            'Actor 2': [label_encoders['Actor 2'].transform([actor2])[0]],
            'Actor 3': [label_encoders['Actor 3'].transform([actor3])[0]],
            'Duration': [duration],
            'Votes': [votes]
        })
        return model.predict(input_data)[0]
    except Exception as e:
        return f"Error in prediction: {e}"


if 'movies.csv' not in locals():
    print("\n--- Sample Prediction ---")
    
    
    try:
        sample_res = predict_rating('Action', 'Unknown', 'Unknown', 'Unknown', 'Unknown', 120, 1000)
        print(f"Estimated Rating for an Action movie: {sample_res:.2f}")
    except:
        print("Sample prediction skipped (categories not found).")
