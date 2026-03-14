import { useEffect } from "react";
import { useState } from "react";

function Comp() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        alert("Component mounted! 🔥🔥🔥🔥🔥");
        // return () =>{
        //     const confirmation = window.confirm("Are you sure you want to leave?")
        // }
},[]);

useEffect(() => {
    alert("Component updated! 🌟🌟🌟🌟🌟");

}, [count]);

return(
    <>
    <h1>This is the content inside H1 but inside the Function not class </h1>
    <button onClick={() => setCount(count + 1)}>Update Count: {count} </button>
    </>
)
}
export default Comp;

// Component Life cycle Method

//1. componentDidMount() : This Method is called after the component is rendered for the first time. (once)
//2. componentDidUpdate() : This Method is called after the component is updated. (Every time it updates)
//3. componentWillUnmount() : This Method is called before the component is unmounted and destroyed.(once) 
//4. All these 3 functions are present and important for component class present inside "react" library.