
import { useEffect,useState } from "react";

function Counter() {

  const [attendance, setattendance] = useState(0);
useEffect(()=>{
    console.log("HI from useeffect")
},{attendance})
function increment(){
    setAtendance(attendance +1)
}
return(
    <>
    <h1>hi</h1>
    <h1>hi</h1>
    <button onClick={increment}>Increment</button>
    </>
);
}
export default Counter;
