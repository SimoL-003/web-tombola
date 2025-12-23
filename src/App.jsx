function App() {
  let allNumbers = [];
  for (let i = 1; i <= 90; i++) {
    allNumbers.push(i);
  }

  return (
    <>
      <h1 className="text-4xl text-center py-8 text-red-500">
        La Tombola Online
      </h1>

      {/* BOTTONI */}
      <div className="flex justify-center gap-4 mb-8">
        <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 cursor-pointer">
          Estrai Numero
        </button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer">
          Termina Partita
        </button>
      </div>

      {/* TABELLONE */}
      <div className="mx-8">
        <ul className="grid grid-cols-10 gap-2">
          {allNumbers.map((number) => (
            <li
              key={number}
              className="aspect-square m-2 rounded-2xl bg-amber-100 flex items-center justify-center text-xl font-bold"
            >
              {number}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
