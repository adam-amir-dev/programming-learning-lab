import { useEffect, useState } from "react";

function Form () {
    const [name, setName] = useState("");

    function handleChange(event) {
        setName(event.target.value);
    }

    return (
        <div>
            <input type="text"
            oneChange={handleChange} 
            />
            <h2>{name}</h2>
        </div>
    );
}

export default Form;