import { useState } from "react";

function UserInput () {

    const [formData, setFormData] = useState({
        name: "", 
        email: "", 
        course: ""
    });

    const [submittedFormData, setSubmittedFormData] = useState(null);

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
    }

    function handleSubmit(event) {
        event.preventDefault();

        setSubmittedFormData(formData);

        setFormData({
            name: "",
            email: "",
            course: ""
        }) 
    }

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="text"
                name="name"
                value={formData.name} 
                onChange={handleChange}
                placeholder="Enter your name"
            />
            <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
            />
            <input 
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="Course"
            />
            <button type="submit">submit</button>
            <div>
                <h2>{setFubmittedFormData.name}</h2>
                <h2>{submittedFormData.email}</h2>
                <h2>{submittedFormData.course}</h2>
            </div>
        </form>
    );
}

export default UserInput; 