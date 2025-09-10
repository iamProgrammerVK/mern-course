export default function Card({ card, onClick }) {
  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300 cursor-pointer transform hover:-translate-y-2 group"
      onClick={() => onClick(card)}
      style={{
        backgroundColor: "var(--card-bg)",
        boxShadow: "0 10px 25px -5px var(--card-shadow), 0 5px 10px -5px var(--card-shadow)",
      }}
    >
      {card.thumbnail ? (
        <div className="relative overflow-hidden h-48">
          <img
            src={card.thumbnail}
            alt={card.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
        </div>
      ) : (
        <div className="h-48 flex items-center justify-center" style={{background: "linear-gradient(135deg, var(--link-color) 0%, var(--link-hover) 100%)"}}>
          <span className="text-white text-5xl font-bold">{card.title.charAt(0)}</span>
        </div>
      )}

      <div className="p-5">
        <h2 className="text-xl font-bold mb-2 line-clamp-1" style={{ color: "var(--text-primary)" }}>
          {card.title}
        </h2>
        <p className="text-sm line-clamp-3 mb-3" style={{ color: "var(--text-secondary)" }}>
          {card.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-xs px-3 py-1 rounded-full" style={{backgroundColor: "var(--link-color)", color: "white"}}>
            Learn More
          </span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" style={{color: "var(--link-color)"}} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
    </div>
  );
}