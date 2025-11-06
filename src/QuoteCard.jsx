import React, { useState, useEffect } from "react";

const FALLBACK_QUOTES = [
  { content: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { content: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
  { content: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi" },
  { content: "You learn more from failure than from success.", author: "Unknown" },
  { content: "Dream it. Believe it. Build it.", author: "Unknown" },
];

export default function QuoteCard() {
  const [quote, setQuote] = useState({ content: "", author: "" });
  const [loading, setLoading] = useState(false);
  const [fade, setFade] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    setFade(false); // reset animation

    try {
      const res = await fetch("https://api.quotable.io/random");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setTimeout(() => {
        setQuote({ content: data.content, author: data.author });
        setFade(true);
        setLoading(false);
      }, 300);
    } catch (err) {
      const random = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)];
      setTimeout(() => {
        setQuote(random);
        setFade(true);
        setLoading(false);
      }, 300);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`"${quote.content}" — ${quote.author}`);
    alert("✅ Quote copied to clipboard!");
  };

  const handleTweet = () => {
    const text = encodeURIComponent(`"${quote.content}" — ${quote.author}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, "_blank");
  };

  return (
    <div className="quote-container">
      <div className={`quote-card ${fade ? "fade-in" : ""}`}>
        {loading ? (
          <div className="loading">Fetching inspiration...</div>
        ) : (
          <>
            <blockquote className="quote">“{quote.content}”</blockquote>
            <p className="author">— {quote.author || "Unknown"}</p>
          </>
        )}
      </div>

      <div className="buttons">
        <button onClick={fetchQuote} className="btn primary" disabled={loading}>
          {loading ? "Loading..." : "✨ New Quote"}
        </button>
        <button onClick={handleCopy} className="btn secondary">
          📋 Copy
        </button>
        <button onClick={handleTweet} className="btn secondary">
          🐦 Tweet
        </button>
      </div>
    </div>
  );
}
