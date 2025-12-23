import { useState } from "react";
import GameOverModal from "./components/GameOverModal";
import Board from "./components/Board";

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
    <main className="bg-[#0a371b] min-h-screen text-cream">
      <h1 className="text-4xl font-extrabold text-center text-[#f5c76a] drop-shadow-[0_0_12px_rgba(245,199,106,0.6)] mb-6 mb-4 py-10">
        La Tombola Online
      </h1>

      <section className="flex justify-between w-[95%] max-w-6xl mx-auto">
        {!gameOver && remainingNumbers.length > 0 && (
          // TABELLONE
          <>
            <Board
              allNumbers={allNumbers}
              extractedNumbers={extractedNumbers}
            />

            <div className="w-1/5 my-auto">
              {/* BOTTONI */}
              <div className="flex flex-col justify-center gap-4 mb-8">
                <button
                  onClick={() => extractNumber()}
                  className="btn btn--primary"
                >
                  Estrai Numero
                </button>

                <button
                  disabled={extractedNumbers.length < 15}
                  onClick={() => setGameOver(true)}
                  className="btn btn--secondary"
                >
                  Termina Partita
                </button>
              </div>

              {/* NUMERO ESTRATTO */}
              {extractedNumbers.length > 0 && (
                <div className="mt-6 flex flex-col items-center gap-4">
                  <span className="uppercase tracking-widest text-sm text-[#f5c76a]/80">
                    Numero estratto
                  </span>

                  <div className="w-28 h-28 flex items-center justify-center rounded-2xl bg-linear-to-br from-gold to-[#e0b44f] text-5xl font-extrabold text-[#1f2933] shadow-[0_0_30px_rgba(245,199,106,0.8)]">
                    {extractedNumbers[extractedNumbers.length - 1]}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </section>

      {/* MODALE FINE PARTITA */}
      {(gameOver || remainingNumbers.length === 0) && (
        <GameOverModal gameOver={gameOver} />
      )}
    </main>
  );
}

export default App;
