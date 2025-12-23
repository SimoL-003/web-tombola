export default function Board({ allNumbers, extractedNumbers }) {
  return (
    <section>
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
    </section>
  );
}
