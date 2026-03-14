import React, { useState } from "react";
import { Link } from "react-router-dom";
import Check from "../components/BasicProp";
// import Test from "../components/ClassComp";
import Comp from "../components/functionCompWithMounting";


const Class = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <>
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>Class Content 📚</h1>
        <p>Welcome to the class page.</p>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Link to="/notes">
            <button style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>Class content</button>
          </Link>
        </div>
      </div>

      <Check name="Alice" age={25} />

      <div style={{ textAlign: "center", padding: "10px" }}>
        <button onClick={() => setCount(count + 1)}>
          Click me! {count}
        </button>
      </div>

      <div style={{ textAlign: "center", padding: "10px" }}>
        <button onClick={() => setName((name) => name + count + "times")}> Name {name} </button>
      </div>

      {/* <div style={{textAlign:"center", padding: "10px"}}>
        <Test />
      </div> */}

      <div style={{ textAlign: "center", padding: "10px" }}>
        <Comp />
      </div>
    </>
  );
}

export default Class;