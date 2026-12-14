import { useEffect, useState } from "react";

function Form () {
    const [formData, setFormData] = useState({
        name : "",
        email : ""
    });

    function handleChange(event) {
        setFormData({
            ...formData,[event.target.name]: event.target.value
        });
    }

    return (
        <div>
            <input 
                type="text"
                name="name"
                value={formData.name}
                oneChange={handleChange} 
                placeholder="Your name"
                onChange={handleChange}
            />
            <h2>{formData.name}</h2>
            <input 
                type="text"
                name="email"
                value={formData.email}
                oneChange={handleChange} 
                placeholder="Your email"
                onChange={handleChange}
            />
            <h2>{formData.email}</h2>
        </div>
    );
}

export default Form;