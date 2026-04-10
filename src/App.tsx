import { useCallback, useState } from "react";
import { MOVES, WINNER, X } from "./utils/constant";
import "./App.css";

function App() {
  const [winner, setWinner] = useState("");
  const [currentMove, setCurrentMove] = useState<string>(X);
  const [board, setBoard] = useState<string[]>(Array(9).fill(""));

  const calculateWinner = useCallback((newBoard: string[]) => {
    for (const element of WINNER) {
      const [a, b, c] = element;
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[b] === newBoard[c]) {
        return newBoard[a];
      }
    }
    return "";
  }, []);

  const handleCellClick = useCallback(
    (index: number) => {
      if (board[index] || winner) return;

      const newBoard = [...board];
      newBoard[index] = currentMove;
      setBoard(newBoard);
      setCurrentMove(currentMove === MOVES.X ? MOVES.O : MOVES.X);

      const lWinner = calculateWinner(newBoard);
      setWinner(lWinner);
    },
    [currentMove],
  );

  const handleRestartGame = () => {
    setBoard(Array(9).fill(""));
    setWinner("");
    setCurrentMove("X");
  };

  return (
    <>
      <h1>Tic Tac Toe</h1>
      <h3>Current Move: {currentMove}</h3>

      {!winner && !board.includes("") ? <h3>Match Draw</h3> : null}

      {winner ? <h3>{`Winner: ${winner}`}</h3> : null}

      {(!winner && !board.includes("")) || winner ? (
        <button className="reset_button" onClick={handleRestartGame}>
          Restart Game
        </button>
      ) : null}

      <div className="parent_div">
        <div className="board">
          {board?.map((item, index) => (
            <div className="rows" key={index} onClick={() => handleCellClick(index)}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
