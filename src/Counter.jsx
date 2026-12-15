import React from "react";

function Counter() {
  const [counter, setCounter] = React.useState(0);
  const increase = () => setCounter(counter + 1);

  function getContent() {
    return (
      <p>
        {counter} is an {counter % 2 === 0 ? 'even' : 'odd'} number
      </p>
    );
  }

  return (
    <>
      <p>Counter - {counter}</p>
      <button onClick={increase}>Click Me</button>
      {getContent()}
    </>
  );
}

export default Counter;
