export function Reservation() {
  return (
    <section className="relative w-full bg-[#ebf0e4]" style={{ height: "57.97vw" }}>
      {/* Heading */}
      <div
        className="absolute flex flex-col items-center gap-[0.94vw] text-center w-[52.5vw]"
        style={{
          left: "23.75vw",
          top: "12.34vw"
        }}
      >
        <h2 className="font-['Rufina'] font-bold text-[5.625vw] leading-[6.25vw] text-black">
          Make a Reservation
        </h2>
        <p className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-[#4d4d4d]">
          Get in touch with restaurant
        </p>
      </div>

      {/* Form */}
      <div className="absolute left-[7.19vw] top-[28.23vw] w-[85.63vw] h-[5vw] flex gap-[2.5vw]">
        <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw] bg-transparent">
          <input
            type="text"
            placeholder="16/22/2021"
            className="w-full h-full bg-transparent font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black outline-none"
          />
        </div>

        <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw] flex items-center justify-between bg-transparent">
          <span className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
            6:00 pm
          </span>
          <svg className="w-[1.46vw] h-[0.83vw]" viewBox="0 0 28 16" fill="none">
            <path d="M1.5 1.5L14 14L26.5 1.5" stroke="black" strokeWidth="2" />
          </svg>
        </div>

        <div className="flex-1 border-2 border-black px-[2.08vw] py-[1.56vw] flex items-center justify-between bg-transparent">
          <span className="font-['Lato'] text-[1.25vw] leading-[1.4] tracking-[0.025vw] text-black">
            2 Person
          </span>
          <svg className="w-[1.46vw] h-[0.83vw]" viewBox="0 0 28 16" fill="none">
            <path d="M1.5 1.5L14 14L26.5 1.5" stroke="black" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Book Button */}
      <button
        className="absolute bg-[#233000] border-2 border-black px-[2.4vw] py-[1.04vw] font-['Rufina'] font-bold text-[1.67vw] leading-[2.5vw] text-white"
        style={{
          left: "41.04vw",
          top: "40.16vw",
          width: "17.92vw"
        }}
      >
        Book Now
      </button>
    </section>
  );
}