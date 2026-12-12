import { useState } from "react";

function Counter (){
    const [count, setCount] = useState(0);

    function increase () {
        setCount(count + 1);
    }
    function reset () {
        setCount(0);
    }
    function decrease () {
        setCount(count - 1);
    }

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={increase}>increase</button>
            <button onClick={reset}>reset</button>
            <button onClick={decrease}>decrease</button>
        </div>
    )
}


export default Counter;