import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useTheme } from './contexts/ThemeContext';

type Player = 'X' | 'O' | null;
type Board = Player[];

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6] // diagonals
];

export default function Index() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<Player>(null);
  const [isDraw, setIsDraw] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const checkWinner = (board: Board): Player => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const checkDraw = (board: Board): boolean => {
    return board.every(cell => cell !== null);
  };

  useEffect(() => {
    const gameWinner = checkWinner(board);
    if (gameWinner) {
      setWinner(gameWinner);
      Alert.alert('Game Over', `${gameWinner} wins!`, [
        { text: 'Play Again', onPress: resetGame }
      ]);
    } else if (checkDraw(board)) {
      setIsDraw(true);
      Alert.alert('Game Over', "It's a draw!", [
        { text: 'Play Again', onPress: resetGame }
      ]);
    }
  }, [board]);

  const handleCellPress = (index: number) => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setIsDraw(false);
  };

  const renderCell = (index: number) => (
    <TouchableOpacity
      key={index}
      style={styles.cell}
      onPress={() => handleCellPress(index)}
    >
      <Text style={[styles.cellText, { color: theme === 'dark' ? '#ffffff' : '#000000' }]}>
        {board[index]}
      </Text>
    </TouchableOpacity>
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: theme === 'dark' ? '#121212' : '#ffffff',
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 10,
      color: theme === 'dark' ? '#ffffff' : '#000000',
    },
    status: {
      fontSize: 18,
      marginBottom: 20,
      color: theme === 'dark' ? '#cccccc' : '#666666',
    },
    board: {
      width: 300,
      height: 300,
      flexDirection: 'row',
      flexWrap: 'wrap',
      borderWidth: 2,
      borderColor: theme === 'dark' ? '#333' : '#ddd',
      marginBottom: 20,
    },
    cell: {
      width: '33.33%',
      height: '33.33%',
      borderWidth: 1,
      borderColor: theme === 'dark' ? '#333' : '#ddd',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme === 'dark' ? '#1e1e1e' : '#f9f9f9',
    },
    cellText: {
      fontSize: 36,
      fontWeight: 'bold',
    },
    button: {
      backgroundColor: '#007AFF',
      padding: 15,
      borderRadius: 8,
      alignItems: 'center',
      marginBottom: 15,
      width: '60%',
    },
    buttonText: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: 'bold',
    },
    themeButton: {
      backgroundColor: theme === 'dark' ? '#333' : '#f0f0f0',
      padding: 10,
      borderRadius: 20,
      position: 'absolute',
      top: 50,
      right: 20,
    },
    themeButtonText: {
      color: theme === 'dark' ? '#ffffff' : '#000000',
      fontSize: 14,
      fontWeight: 'bold',
    },
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.themeButton} onPress={toggleTheme}>
        <Text style={styles.themeButtonText}>
          {theme === 'light' ? '🌙' : '☀️'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.title}>TicTacToe</Text>
      <Text style={styles.status}>
        {winner ? `${winner} wins!` : isDraw ? "It's a draw!" : `Current player: ${currentPlayer}`}
      </Text>

      <View style={styles.board}>
        {board.map((_, index) => renderCell(index))}
      </View>

      <TouchableOpacity style={styles.button} onPress={resetGame}>
        <Text style={styles.buttonText}>New Game</Text>
      </TouchableOpacity>
    </View>
  );
}
