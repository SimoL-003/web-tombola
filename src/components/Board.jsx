export default function Board({ allNumbers, extractedNumbers }) {
  return (
    <section className="max-w-3xl ml-0 w-4/5">
      <div>
        <ul className="grid grid-cols-10 gap-3">
          {allNumbers.map((number) => {
            const isExtracted = extractedNumbers.includes(number);
            return (
              <li
                key={number}
                className={`aspect-square flex items-center justify-center rounded-xl bg-[#0d670f] text-lg font-semibold shadow-inner transition-all duration-200 
                  ${
                    isExtracted
                      ? "aspect-square flex items-center justify-center rounded-xl bg-linear-to-br from-[#c62828] to-[#a31616] text-cream font-bold shadow-[0_0_20px_rgba(198,40,40,0.7)] scale-110"
                      : ""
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
