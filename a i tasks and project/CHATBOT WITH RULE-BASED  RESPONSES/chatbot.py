import re

def chatbot_response(user_input):
    
    user_input = user_input.lower().strip()

    
    if re.search(r'\b(hello|hi|hey|greetings)\b', user_input):
        return "Hello! How can I help you today?"

    
    elif re.search(r'\b(who are you|your name|what are you)\b', user_input):
        return "I am a rule-based AI chatbot created to assist you with basic queries."

    
    elif re.search(r'\b(how are you|how\'s it going)\b', user_input):
        return "I'm doing great, thank you for asking! How can I assist you?"

    
    elif re.search(r'\b(what can you do|help|commands)\b', user_input):
        return "I can answer basic questions, greet you, and help you understand how rule-based systems work."

    
    elif re.search(r'\b(project|internship|codesoft)\b', user_input):
        return "This project is part of the CodeSoft internship, focusing on AI and Rule-Based systems."

    
    elif re.search(r'\b(weather|temperature)\b', user_input):
        return "I don't have real-time access to weather data, but it's always a good day to code!"

    
    elif re.search(r'\b(time|date)\b', user_input):
        from datetime import datetime
        now = datetime.now()
        return f"The current time is {now.strftime('%H:%M:%S')}."

    
    elif re.search(r'\b(bye|goodbye|exit|quit)\b', user_input):
        return "Goodbye! Have a wonderful day!"

    
    else:
        return "I'm sorry, I don't understand that. Could you please rephrase or ask something else?"

def main():
    print("--- Rule-Based AI Chatbot ---")
    print("Type 'exit' to quit the conversation.\n")
    
    while True:
        user_input = input("You: ")
        
        response = chatbot_response(user_input)
        print(f"Chatbot: {response}")
        
        if any(word in user_input.lower() for word in ['bye', 'goodbye', 'exit', 'quit']):
            break

if __name__ == "__main__":
    main()
