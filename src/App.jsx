import React from "react";
import QuoteCard from "./QuoteCard";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1 className="title">💬 Motivational Quotes</h1>
        <p className="subtitle">Click “New Quote” to get inspired!</p>
      </header>
      <QuoteCard />
      <footer className="app-footer">
        <small>Developed with ❤️ using React</small>
      </footer>
    </div>
  );
}
