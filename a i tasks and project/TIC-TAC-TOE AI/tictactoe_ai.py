import math


PLAYER_HUMAN = 'O'
PLAYER_AI = 'X'
EMPTY = ' '

def print_board(board):
    print("\n")
    for row in range(3):
        print(f" {board[row][0]} | {board[row][1]} | {board[row][2]} ")
        if row < 2:
            print("-----------")
    print("\n")

def check_winner(board):
    
    for i in range(3):
        if board[i][0] == board[i][1] == board[i][2] != EMPTY:
            return board[i][0]
        if board[0][i] == board[1][i] == board[2][i] != EMPTY:
            return board[0][i]
    
    if board[0][0] == board[1][1] == board[2][2] != EMPTY:
        return board[0][0]
    if board[0][2] == board[1][1] == board[2][0] != EMPTY:
        return board[0][2]
    
    if all(board[row][col] != EMPTY for row in range(3) for col in range(3)):
        return 'Tie'
    
    return None

def minimax(board, depth, is_maximizing):
    result = check_winner(board)
    if result == PLAYER_AI:
        return 10 - depth
    if result == PLAYER_HUMAN:
        return depth - 10
    if result == 'Tie':
        return 0

    if is_maximizing:
        best_score = -math.inf
        for row in range(3):
            for col in range(3):
                if board[row][col] == EMPTY:
                    board[row][col] = PLAYER_AI
                    score = minimax(board, depth + 1, False)
                    board[row][col] = EMPTY
                    best_score = max(score, best_score)
        return best_score
    else:
        best_score = math.inf
        for row in range(3):
            for col in range(3):
                if board[row][col] == EMPTY:
                    board[row][col] = PLAYER_HUMAN
                    score = minimax(board, depth + 1, True)
                    board[row][col] = EMPTY
                    best_score = min(score, best_score)
        return best_score

def find_best_move(board):
    best_score = -math.inf
    move = (-1, -1)
    for row in range(3):
        for col in range(3):
            if board[row][col] == EMPTY:
                board[row][col] = PLAYER_AI
                score = minimax(board, 0, False)
                board[row][col] = EMPTY
                if score > best_score:
                    best_score = score
                    move = (row, col)
    return move

def main():
    board = [[EMPTY for _ in range(3)] for _ in range(3)]
    print("--- Tic-Tac-Toe AI (Unbeatable) ---")
    print("Human: O | AI: X")
    
    
    turn = PLAYER_HUMAN
    
    while True:
        print_board(board)
        winner = check_winner(board)
        if winner:
            if winner == 'Tie':
                print("It's a draw!")
            else:
                print(f"Player {winner} wins!")
            break
        
        if turn == PLAYER_HUMAN:
            try:
                move = int(input("Enter your move (1-9): ")) - 1
                row, col = divmod(move, 3)
                if board[row][col] == EMPTY:
                    board[row][col] = PLAYER_HUMAN
                    turn = PLAYER_AI
                else:
                    print("Cell already occupied. Try again.")
            except (ValueError, IndexError):
                print("Invalid input. Enter a number between 1 and 9.")
        else:
            print("AI is thinking...")
            row, col = find_best_move(board)
            board[row][col] = PLAYER_AI
            turn = PLAYER_HUMAN

if __name__ == "__main__":
    main()
