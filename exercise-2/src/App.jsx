import React from "react";
function App() {
  /* You will need to use a boolean state to keep the value of the text entered */
  const [text, setText] = React.useState("");

  function handleKeyPress(event) {
    console.log(event.target.value);
    setText(event.target.value);
  }
  /* You will need a function to handle a key pressed on the first input and update the state*/
  return (
    <main>
      <h1>Upper Case Converter</h1>

      <label>Enter any text !</label>
      <input onChange={handleKeyPress} />
      <p>
        <label>Here is the text in upper case</label>
        <input disable value={text.toUpperCase()} disabled />
      </p>
    </main>
  );
}

export default App;
