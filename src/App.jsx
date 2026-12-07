import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  const [textChange, setTextChange] = useState("");

  const textHandle = (event) => {
    const textEvent = event.target.value;
    setText(textEvent);
  };
  return (
    <div className="container">
      <h1>Text Case Converter</h1>
      <div className="inner-container">
        <form>
          <input type="text" placeholder="Enter Text" onChange={textHandle} />
        </form>
        <div className="btn-group">
          <button onClick={() => setTextChange("uppercase")}>UPPERCASE</button>
          <button onClick={() => setTextChange("capitalize")}>
            Capitalize
          </button>
          <button onClick={() => setTextChange("lowercase")}>lowercase</button>
        </div>
        <p>Result:</p>
        <p className="result" style={{ textTransform: textChange }}>
          {text}
        </p>
      </div>
    </div>
  );
}

export default App;
