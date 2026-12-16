import { useState } from "react";

const id = Date.now();

function UserInput() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
    });

    const [students, setStudents] = useState([]);

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        const newStudent = {
            ...formData,
            id: `${Date.now()}`
        }

        // Save the submitted information
        setStudents(...students, newStudent);

        // Clear the input fields
        setFormData({
            name: "",
            email: "",
            course: ""
        });

        console.log(newStudent)
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                />

                <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    placeholder="Course"
                    required
                />

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default UserInput;