
import { useState } from "react";

function CastleGate() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <h2>🏰 Enchanted Castle</h2>

      {isOpen ? (
        <h3>✨ Welcome! The castle is open.</h3>
      ) : (
        <h3>🔒 The castle is currently closed.</h3>
      )}

      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Close Castle" : "Open Castle"}
      </button>
    </div>
  );
}

export default CastleGate;
