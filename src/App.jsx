import { useState } from "react";

function App() {
  const [counter, setCount] = useState(0);
  // let counter = 0;

  const addValue = () => {
    setCount(counter + 1);
  };

  const dec = () => {
    setCount(counter - 1);
  };

  return (
    <>
      <h1>React course with zayn shah {counter}</h1>
      <h2>counter value {counter}</h2>
      <button onClick={addValue}>Increase</button>{" "}
      <button onClick={dec}>Decrease</button>
      <p>Footer: {counter}</p>
    </>
  );
}

export default App;
