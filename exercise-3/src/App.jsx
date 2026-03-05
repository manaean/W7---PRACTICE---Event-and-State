import React from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  /* You will need some function to handle the key pressed and button events */
  const [a, setA] = React.useState("");
  const [b, setB] = React.useState("");
  const [result, setResult] = React.useState("");
  const [isError, setIsError] = React.useState(false);

  function onA(event) {
    setA(event.target.value);
  }

  function onB(event) {
    setB(event.target.value);
  }

  function onCompute() {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (numberA && numberB) {
      setResult(numA + numB);
    } else { 
      setResult("A and B shall be numbers!")
    }
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={result} style={{ color: isError ? "red" : "black" }} />

      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
