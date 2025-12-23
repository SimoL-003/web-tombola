import { useState } from "react";
import GameOverModal from "./components/GameOverModal";

function App() {
  let allNumbers = [];
  for (let i = 1; i <= 90; i++) {
    allNumbers.push(i);
  }

  const [remainingNumbers, setRemainingNumbers] = useState(allNumbers);
  const [extractedNumbers, setExtractedNumbers] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  function getRandomNumber() {
    return Math.floor(Math.random() * remainingNumbers.length);
  }

  function extractNumber() {
    const randomIndex = getRandomNumber();
    const randomNumber = remainingNumbers[randomIndex];
    if (remainingNumbers.length === 0) {
      setGameOver(true);
      return;
    }

    if (remainingNumbers.includes(randomNumber)) {
      setRemainingNumbers((prev) => prev.filter((num) => num !== randomNumber));
      setExtractedNumbers((prev) => [...prev, randomNumber]);
    } else {
      getRandomNumber();
      return;
    }
  }

  return (
    <>
      <h1 className="text-4xl text-center py-8 text-red-500">
        La Tombola Online
      </h1>

      {/* BOTTONI */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => extractNumber()}
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 cursor-pointer"
        >
          Estrai Numero
        </button>

        <button
          disabled={extractedNumbers.length < 15}
          onClick={() => setGameOver(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Termina Partita
        </button>
      </div>

      {/* MODALE FINE PARTITA */}
      {gameOver && <GameOverModal />}

      {/* NUMERO ESTRATTO */}
      {extractedNumbers.length > 0 && (
        <div className="text-center mb-8">
          <h2 className="text-2xl">Numero Estratto:</h2>
          <div className="text-6xl font-bold text-red-600">
            {extractedNumbers[extractedNumbers.length - 1]}
          </div>
        </div>
      )}

      {/* TABELLONE */}
      <div className="mx-8">
        <ul className="grid grid-cols-10 gap-2">
          {allNumbers.map((number) => {
            const isExtracted = extractedNumbers.includes(number);
            return (
              <li
                key={number}
                className={`aspect-square m-2 rounded-2xl flex items-center justify-center text-xl font-bold ${
                  isExtracted ? "bg-amber-500" : "bg-amber-200"
                }`}
              >
                {number}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
