import React from "react";
import Greeting from "./Greeting";
import Counter from "./Counter";

const App: React.FC = () => {
  return (
    <div>
      <Greeting name="sammy" />
      <Counter />
    </div>
  );
};

export default App;
