export default function GameOverModal({ gameOver }) {
  return (
    <section className="py-20">
      <div className="text-center">
        <h1 className="text-5xl text-gold mb-8">
          {gameOver ? "Tombola!" : "Numeri terminati"}
        </h1>

        <button
          onClick={() => window.location.reload()}
          className="btn btn--restart"
        >
          Fai un'altra partita
        </button>
      </div>
    </section>
  );
}
