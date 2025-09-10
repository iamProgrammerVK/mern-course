// App.jsx
import React, { useState } from "react";
import data from "./data.json";
import Card from "./components/Card";
import Header from "./components/Header";
import Popup from "./components/Popup";
import { ThemeProvider } from "./ThemeContext";

function AppContent() {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div className="min-h-screen bg-primary transition-colors duration-500">
      {/* Sticky Header */}
      <Header />
      
      {/* Main content with padding to account for fixed header */}
      <main className="pt-24 pb-10 px-6">
        {/* Cards Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map((card) => (
            <Card key={card.id} card={card} onClick={setSelectedCard} />
          ))}
        </div>
      </main>

      {/* Popup */}
      {selectedCard && (
        <Popup card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}