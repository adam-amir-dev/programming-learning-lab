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
        };

        setStudents([...students, newStudent]);

        setFormData({
            name: "",
            email: "",
            course: ""
        });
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
            {students.map((student) => (
                <div key={student.id}>
                    <h2>{student.name}</h2>
                    <h2>{student.email}</h2>
                    <h2>{student.course}</h2>
                </div>
            ))}
        </div>
    );
}

export default UserInput;