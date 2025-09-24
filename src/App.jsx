import { useState } from "react";
import "./App.css";

function App() {
  let [Color, setColor] = useState(
    document.body.style.backgroundColor || "gray"
  );

  let getcolor = () => {
    let letter = "1234567890ABCDEF";
    let new_Color = "#";
    for (let i = 0; i < 6; i++) {
      new_Color += letter[Math.floor(Math.random() * 16)];
      console.log(new_Color);
    }
    return new_Color;
  };
  let colorpicker = () => {
    let ranomColor = getcolor();
    document.body.style.backgroundColor = ranomColor;
    setColor(ranomColor);
  };

  return (
    <><div className="container">
      <div className="innercon">
      <button onClick={colorpicker}className="btn">Change_Color </button>
      </div>
      </div>
    </>
  );
}

export default App;
