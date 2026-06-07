import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Embedding, Dropout
import os

def main():
    print("--- Character-Level RNN Text Generator ---")

    
    
    
    sample_text = """
    In the quiet of the night, the world begins to dream. 
    Every star tells a story, and every shadow holds a secret. 
    Writing by hand is like drawing the soul's voice onto paper. 
    The ink flows like a river of thoughts, curving and looping 
    through the landscape of imagination. To generate text is 
    to mimic this flow, character by character, learning the 
    rhythm of the language and the patterns of the heart.
    """ * 100 

    
    chars = sorted(list(set(sample_text)))
    char_to_idx = {ch: i for i, ch in enumerate(chars)}
    idx_to_char = {i: ch for i, ch in enumerate(chars)}
    
    vocab_size = len(chars)
    print(f"Total characters: {len(sample_text)}")
    print(f"Unique characters (Vocab size): {vocab_size}")

    
    seq_length = 40
    step = 3
    sentences = []
    next_chars = []

    for i in range(0, len(sample_text) - seq_length, step):
        sentences.append(sample_text[i: i + seq_length])
        next_chars.append(sample_text[i + seq_length])

    X = np.zeros((len(sentences), seq_length, vocab_size), dtype=bool)
    y = np.zeros((len(sentences), vocab_size), dtype=bool)

    for i, sentence in enumerate(sentences):
        for t, char in enumerate(sentence):
            X[i, t, char_to_idx[char]] = 1
        y[i, char_to_idx[next_chars[i]]] = 1

    
    print("\nBuilding RNN model with LSTM layers...")
    model = Sequential([
        LSTM(128, input_shape=(seq_length, vocab_size), return_sequences=True),
        Dropout(0.2),
        LSTM(128),
        Dropout(0.2),
        Dense(vocab_size, activation='softmax')
    ])

    model.compile(loss='categorical_crossentropy', optimizer='adam')

    
    print("\nTraining the model (running for 5 epochs for demonstration)...")
    model.fit(X, y, batch_size=128, epochs=5)

    
    def generate_text(seed, length=100, temperature=1.0):
        generated = seed
        print(f'\n--- Generating with seed: "{seed}" ---')
        
        for _ in range(length):
            x_pred = np.zeros((1, seq_length, vocab_size))
            for t, char in enumerate(seed):
                if char in char_to_idx:
                    x_pred[0, t, char_to_idx[char]] = 1.

            preds = model.predict(x_pred, verbose=0)[0]
            
            
            preds = np.asarray(preds).astype('float64')
            preds = np.log(preds + 1e-7) / temperature
            exp_preds = np.exp(preds)
            preds = exp_preds / np.sum(exp_preds)
            
            probas = np.random.multinomial(1, preds, 1)
            next_idx = np.argmax(probas)
            next_char = idx_to_char[next_idx]

            generated += next_char
            seed = seed[1:] + next_char

        return generated

    
    start_index = np.random.randint(0, len(sample_text) - seq_length - 1)
    seed_text = sample_text[start_index: start_index + seq_length]
    
    result = generate_text(seed_text, length=200, temperature=0.5)
    print("\n--- Generated Text ---")
    print(result)

if __name__ == "__main__":
    main()
