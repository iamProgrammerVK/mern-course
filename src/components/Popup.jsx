import { motion, AnimatePresence } from "framer-motion";

export default function Popup({ card, onClose }) {
  if (!card) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        ></div>

        <motion.div
          className="relative rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          style={{
            backgroundColor: "var(--popup-bg)",
            border: `1px solid var(--popup-border)`,
            color: "var(--text-primary)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
          }}
        >
          {card.thumbnail && (
            <div className="h-56 w-full overflow-hidden">
              <img
                src={card.thumbnail}
                alt={card.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          <div className="p-6">
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:bg-gray-100/10 text-2xl font-bold"
              onClick={onClose}
              style={{ color: "var(--text-primary)", backgroundColor: "var(--card-bg)" }}
            >
              &times;
            </button>

            <h2 className="text-3xl font-extrabold mb-4" style={{ color: "var(--text-primary)" }}>
              {card.title}
            </h2>

            <p className="mb-6 leading-relaxed text-lg" style={{ color: "var(--text-secondary)" }}>
              {card.description}
            </p>

            {card.links && card.links.length > 0 && (
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold" style={{color: "var(--text-primary)"}}>Resources:</h3>
                {card.links.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 rounded-lg transition-all hover:shadow-md"
                    style={{ 
                      backgroundColor: "var(--card-bg)",
                      color: "var(--link-color)",
                    }}
                    onMouseEnter={e => {
                      e.target.style.backgroundColor = "var(--link-color)";
                      e.target.style.color = "white";
                    }}
                    onMouseLeave={e => {
                      e.target.style.backgroundColor = "var(--card-bg)";
                      e.target.style.color = "var(--link-color)";
                    }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {link.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}