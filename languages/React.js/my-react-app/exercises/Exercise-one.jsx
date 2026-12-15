import { useState } from "react";

function UserInput () {

    const [form, setForm] = useState({
        name: "", 
        email: "", 
        course: ""
    })

    function handleChange(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        })
    }

    function handleSubmit(event) {
        event.preventDefault();
    }

    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="text"
                name="name"
                value={form.name} 
                onChange={handleChange}
                placeholder="Enter your name"
            />
            <input 
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
            />
            <input 
                type="text"
                name="course"
                value={form.course}
                onChange={handleChange}
                placeholder="Course"
            />
            <button type="submit">submit</button>
            <div>
                <h2>{form.name}</h2>
                <h2>{form.email}</h2>
                <h2>{form.course}</h2>
            </div>
        </form>
    );
}

export default UserInput; 