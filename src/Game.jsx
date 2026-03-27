import React, { useEffect, useState } from 'react'
import Square from "./Square";



const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function Game() {

    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXTurn, setIsXTurn] = useState(true);
    const [winner, setWinner] = useState(null);

    const [score, setScore] = useState(() => {
        const saved = localStorage.getItem("score");
        return saved ? JSON.parse(saved) : { X: 0, O: 0 };
    });

    useEffect(() => {
        localStorage.setItem("score", JSON.stringify(score));
    }, [score]);

    const checkWinner = (newBoard) => {
        for (let combo of winningCombinations) {
            const [a, b, c] = combo;
            if (
                newBoard[a] &&
                newBoard[a] === newBoard[b] &&
                newBoard[a] === newBoard[c]
            ) {
                return newBoard[a];
            }
        }
        return null;
    };

    const handleClick = (index) => {
        if (board[index] || winner) return;

        const newBoard = [...board];
        newBoard[index] = isXTurn ? "X" : "O";

        const win = checkWinner(newBoard);

        setBoard(newBoard);
        setIsXTurn(!isXTurn);

        if (win) {
            setWinner(win);
            setScore((prev) => ({
                ...prev,
                [win]: prev[win] + 1,
            }));
        }
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setWinner(null);
    };

    const resetScore = () => {
        setScore({ X: 0, O: 0 });
        localStorage.removeItem("score");
    };


    return (
        <div className="game">
            <div className="scoreboard">
                <h3>Score Card</h3><br />
                <p>❌ : {score.X}</p>
                <p>⭕ : {score.O}</p>
            </div>

            <h2>
                {winner
                    ? `Winner: ${winner}`
                    : `Turn: ${isXTurn ? "X" : "O"}`}
            </h2>

            <div className="board">
                {board.map((val, i) => (
                    <Square key={i} value={val} onClick={() => handleClick(i)} />
                ))}
            </div>

            <div className="buttons">
                <button className='b1' onClick={resetGame}>Reset Game</button>
                <button onClick={resetScore}>Reset Score</button>
            </div>
        </div>
    )
}

export default Game
