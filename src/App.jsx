import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css"; // external css

function App() {
  // basic states
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  // function for random password generation
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomIndex);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  // copy to clipboard
  const copyPasswordToClipboard = useCallback(() => {
    if (password) {
      passwordRef.current?.select();
      window.navigator.clipboard.writeText(password);
      alert("Password copied!");
    } else {
      alert("Please enter or generate a password first!");
    }
  }, [password]);

  // auto generate on first load only
  useEffect(() => {
    passwordGenerator();
  }, []);

  return (
    <div className="app">
      <h1>Password Generator 🔐</h1>

      <div className="password-box">
        {/* User can type OR see generated password */}
        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          ref={passwordRef}
          className="password-input"
          placeholder="Type your own or generate..."
        />
        <button onClick={copyPasswordToClipboard} className="copy-btn">
          Copy
        </button>
      </div>

      <div className="options">
        <div className="option">
          <label>Length: {length}</label>
          <input
            type="range"
            min={6}
            max={30}
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
        </div>

        <div className="option">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label>Include Numbers</label>
        </div>

        <div className="option">
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label>Include Symbols</label>
        </div>
      </div>

      {/* Button for random password */}
      <button onClick={passwordGenerator} className="generate-btn">
        Generate Random Password
      </button>

      <p className="footer">
        Made by Haseeb ur Rehman | React + Vite ⚡
      </p>
    </div>
  );
}

export default App;
