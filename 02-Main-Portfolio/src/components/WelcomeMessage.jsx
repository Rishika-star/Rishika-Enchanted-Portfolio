import { useState } from "react";

function WelcomeMessage() {
  const [showMessage, setShowMessage] = useState(false);

  function handleClick() {
    setShowMessage(!showMessage);
  }

  return (
    <div>
      <button onClick={handleClick}>
        {showMessage ? "Hide Message" : "Show Message"}
      </button>

      {showMessage && (
        <h2>✨ Welcome to my Enchanted Castle! 🏰</h2>
      )}
    </div>
  );
}

export default WelcomeMessage;
