import { useState } from "react";
import "./App.css";

export default function App() {
  const [pin, setPin] = useState("1234567890");
  const [input, setInput] = useState("");
  const [display, setDisplay] = useState("INPUT CODE");
  const [mode, setMode] = useState("normal"); 

  const handleNumber = (num) => {
    const newInput = input + num;
    setInput(newInput);
    setDisplay(newInput);
  };

  const handleEnter = () => {
    if (mode === "normal") {
      if (input === pin) {
        setDisplay("OPEN");
      } else {
        setDisplay("LOCKED");
      }
    } else if (mode === "verify") {
      if (input === pin) {
        setDisplay("ENTER NEW CODE");
        setMode("new");
      } else {
        setDisplay("INVALID CODE");
      }
    } else if (mode === "new") {
      if (input.length >= 8) {
        setPin(input);
        setDisplay("CHANGE CODE SUCCESSFUL");
        setMode("normal");
      } else {
        setDisplay("CODE SHOULD BE 8 DIGITS");
      }
    }
    setInput("");
  };

  const handleReset = () => {
    setInput("");
    setMode("normal");
    setDisplay("INPUT CODE");
  };

  const handlePin = () => {
    setInput("");
    setMode("verify");
    setDisplay("ENTER CURRENT CODE");
  };

  const showName = () => setDisplay("SOPHIA PINEDA");
  const showSubj = () => setDisplay("C-PEITEL3");

  return (
    <div className="wrapper">
      <div className="panel">
        <div className="display">{display}</div>

        <div className="keypad">
          <button onClick={() => handleNumber("7")}>7</button>
          <button onClick={() => handleNumber("8")}>8</button>
          <button onClick={() => handleNumber("9")}>9</button>

          <button onClick={() => handleNumber("4")}>4</button>
          <button onClick={() => handleNumber("5")}>5</button>
          <button onClick={() => handleNumber("6")}>6</button>

          <button onClick={() => handleNumber("1")}>1</button>
          <button onClick={() => handleNumber("2")}>2</button>
          <button onClick={() => handleNumber("3")}>3</button>

          <button className="control reset" onClick={handleReset}>RESET</button>
          <button onClick={() => handleNumber("0")}>0</button>
          <button className="control enter" onClick={handleEnter}>ENTER</button>

          <button className="control name" onClick={showName}>NAME</button>
          <button className="control subj" onClick={showSubj}>SUBJ</button>
          <button className="control pin" onClick={handlePin}>PIN</button>
        </div>
      </div>
    </div>
  );
}