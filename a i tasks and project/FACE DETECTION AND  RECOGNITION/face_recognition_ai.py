import cv2
import os

def detect_faces(image_path):
    
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    
    img = cv2.imread(image_path)
    if img is None:
        print(f"Error: Could not read image at {image_path}")
        return
    
    
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    
    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))
    
    print(f"Found {len(faces)} face(s) in the image.")
    
    
    for (x, y, w, h) in faces:
        cv2.rectangle(img, (x, y), (x+w, y+h), (255, 0, 0), 2)
        
    
    output_path = "detected_faces.jpg"
    cv2.imwrite(output_path, img)
    print(f"Result saved to {output_path}")

def main():
    print("--- AI Face Detection and Recognition ---")
    
    
    cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    if not os.path.exists(cascade_path):
        print("Error: Haar cascade file not found. Ensure opencv-python is installed.")
        return

    print("\n[Mode 1] Face Detection")
    print("This mode uses Haar Cascades to find faces in any image.")
    
    
    
    
    print("\n[Mode 2] Face Recognition (Overview)")
    print("For high-accuracy recognition, this app can be extended to use:")
    print("1. dlib / face_recognition library (HOG + Linear SVM)")
    print("2. Deep Learning models (Facenet, ArcFace, or Siamese Networks)")
    
    print("\n--- Project Framework Ready ---")
    print("To run detection, place an image in this folder and call detect_faces('filename.jpg')")

if __name__ == "__main__":
    main()
