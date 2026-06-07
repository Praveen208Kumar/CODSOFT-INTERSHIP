import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.applications.resnet50 import ResNet50, preprocess_input
from tensorflow.keras.preprocessing.image import load_img, img_to_array
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.models import Model
from tensorflow.keras.layers import Input, Dense, LSTM, Embedding, Dropout, Add

def build_feature_extractor():
    """Uses a pre-trained ResNet50 model to extract image features."""
    base_model = ResNet50(weights='imagenet')
    
    model = Model(inputs=base_model.input, outputs=base_model.layers[-2].output)
    return model

def build_caption_model(vocab_size, max_length):
    """Builds the hybrid CNN-RNN architecture for image captioning."""
    
    inputs1 = Input(shape=(2048,))
    fe1 = Dropout(0.5)(inputs1)
    fe2 = Dense(256, activation='relu')(fe1)

    
    inputs2 = Input(shape=(max_length,))
    se1 = Embedding(vocab_size, 256, mask_zero=True)(inputs2)
    se2 = Dropout(0.5)(se1)
    se3 = LSTM(256)(se2)

    
    decoder1 = Add()([fe2, se3])
    decoder2 = Dense(256, activation='relu')(decoder1)
    outputs = Dense(vocab_size, activation='softmax')(decoder2)

    model = Model(inputs=[inputs1, inputs2], outputs=outputs)
    model.compile(loss='categorical_crossentropy', optimizer='adam')
    return model

def generate_caption(model, tokenizer, image_features, max_length):
    """Generates a caption for a given image feature vector."""
    in_text = 'startseq'
    for _ in range(max_length):
        sequence = tokenizer.texts_to_sequences([in_text])[0]
        sequence = pad_sequences([sequence], maxlen=max_length)
        
        
        yhat = model.predict([image_features, sequence], verbose=0)
        yhat = np.argmax(yhat)
        
        
        word = None
        for w, index in tokenizer.word_index.items():
            if index == yhat:
                word = w
                break
        
        if word is None:
            break
        in_text += ' ' + word
        if word == 'endseq':
            break
            
    return in_text

def main():
    print("--- Image Captioning AI (ResNet50 + LSTM) ---")

    
    print("\n[Step 1] Initializing Pre-trained ResNet50 for Image Recognition...")
    feature_model = build_feature_extractor()

    
    
    print("\n[Step 2] Preparing Vocabulary and Tokenizer...")
    captions = [
        "startseq a brown dog runs through the grass endseq",
        "startseq the cat sits on the sofa endseq",
        "startseq a person climbs a mountain endseq",
        "startseq sunset over the ocean horizon endseq"
    ]
    
    tokenizer = Tokenizer()
    tokenizer.fit_on_texts(captions)
    vocab_size = len(tokenizer.word_index) + 1
    max_length = 10 

    
    print("\n[Step 3] Building Hybrid Captioning Model (Decoder-LSTM)...")
    caption_model = build_caption_model(vocab_size, max_length)
    caption_model.summary()

    
    print("\n[Step 4] Demonstration: Processing 'sample_image.jpg'...")
    
    
    mock_features = np.random.randn(1, 2048) 
    
    print("\nGenerating AI Caption...")
    
    result = generate_caption(caption_model, tokenizer, mock_features, max_length)
    print(f"\nFinal AI Output: {result}")

    print("\n--- Project Configuration Complete ---")
    print("Note: To train this model properly, provide a dataset like Flickr8k")
    print("and use the .fit() method with extracted image features.")

if __name__ == "__main__":
    main()
