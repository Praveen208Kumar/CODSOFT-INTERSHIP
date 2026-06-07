import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def create_mock_data():
    """Creates a sample movie dataset for demonstration."""
    data = {
        'Movie_ID': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        'Title': [
            'The Dark Knight',
            'Inception',
            'The Matrix',
            'The Godfather',
            'Pulp Fiction',
            'Interstellar',
            'Fight Club',
            'The Lord of the Rings',
            'Star Wars',
            'Gladiator'
        ],
        'Genres': [
            'Action Crime Drama',
            'Action Sci-Fi',
            'Action Sci-Fi',
            'Crime Drama',
            'Crime Drama',
            'Sci-Fi Adventure',
            'Drama',
            'Action Adventure Fantasy',
            'Action Adventure Sci-Fi',
            'Action Adventure Drama'
        ],
        'Description': [
            'A vigilante fights crime in a dark city.',
            'A thief enters dreams to steal secrets.',
            'A hacker discovers the world is a simulation.',
            'The aging patriarch of an organized crime dynasty transfers control to his son.',
            'The lives of two mob hitmen, a boxer, and a gangster pair intertwine.',
            'A group of astronauts travel through a wormhole in search of a new home.',
            'An insomniac office worker and a devil-may-care soap maker form an underground fight club.',
            'A young hobbit journeys to destroy a powerful ring.',
            'Luke Skywalker joins forces with a Jedi Knight and a cocky pilot to save the galaxy.',
            'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.'
        ]
    }
    return pd.DataFrame(data)

def main():
    print("--- Movie Recommendation System ---")
    
    
    df = create_mock_data()
    print("\n[Step 1] Loading Movie Dataset...")
    print(df[['Title', 'Genres']].head())

    
    
    print("\n[Step 2] Engineering content profiles...")
    df['Content'] = df['Genres'] + " " + df['Description']

    
    print("[Step 3] Vectorizing content using TF-IDF...")
    tfidf = TfidfVectorizer(stop_words='english')
    tfidf_matrix = tfidf.fit_transform(df['Content'])

    
    print("[Step 4] Computing Cosine Similarity...")
    similarity_matrix = cosine_similarity(tfidf_matrix, tfidf_matrix)

    
    def get_recommendations(movie_title, num_recommendations=3):
        try:
            
            idx = df[df['Title'] == movie_title].index[0]
            
            
            sim_scores = list(enumerate(similarity_matrix[idx]))
            
            
            sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
            
            
            sim_scores = sim_scores[1:num_recommendations+1]
            
            
            movie_indices = [i[0] for i in sim_scores]
            
            return df['Title'].iloc[movie_indices]
        except IndexError:
            return f"Movie '{movie_title}' not found in the database."

    
    test_movie = "Inception"
    print(f"\n--- Recommendations for '{test_movie}' ---")
    recommendations = get_recommendations(test_movie)
    if isinstance(recommendations, str):
        print(recommendations)
    else:
        for i, title in enumerate(recommendations, 1):
            print(f"{i}. {title}")

    test_movie2 = "The Godfather"
    print(f"\n--- Recommendations for '{test_movie2}' ---")
    recommendations2 = get_recommendations(test_movie2)
    for i, title in enumerate(recommendations2, 1):
        print(f"{i}. {title}")

if __name__ == "__main__":
    main()
