import "./App.css";
import { useState } from "react";
import confetti from "canvas-confetti";
import { Square } from "./components/Square";
import {TURNS} from "./constants/constants"
import {checkWinner, checkEndGame} from "./logic/board"
import { WinnerModal } from "./components/WinnerModal";
function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState(TURNS.X);
  const [winner, setWinner] = useState(null); //null es que no hay ganador
  //false es que hay empate

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    if (winner === "x") {
      setTurn(TURNS.O);
    } else if(winner === "y"){
      setTurn(TURNS.X);
    }else {
    setTurn(TURNS.X); // Empate: empieza X (o lo que quieras)
  }
    setWinner(null);
  };
  
 

  const updateBoard = (index) => {
    //Si ya tiene contenido, no se cambia
    if (board[index] || winner) return;
    //Se actualiza el tablero
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);
    //Se cambia el turno
    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X;
    setTurn(newTurn);
    //revisar si hay ganador
    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      confetti()
      setWinner(newWinner);
    }else if(checkEndGame(newBoard)){
      setWinner(false) //empate
    }

  };

  return (
    <main className="board">
      <h1>Tic tac toe</h1>
      <button onClick={resetGame}>Reset del juego</button>
      <section className="game">
        {board.map((square, index) => {
          return (
            <Square key={index} index={index} updateBoard={updateBoard}>
              {square}
            </Square>
          );
        })}
      </section>
      <section className="turn">
        <Square isSelected={turn === TURNS.X}>{TURNS.X}</Square>
        <Square isSelected={turn === TURNS.O}>{TURNS.O}</Square>
      </section>

      <WinnerModal resetGame={resetGame} winner={winner}/>
    </main>
  );
}

export default App;
