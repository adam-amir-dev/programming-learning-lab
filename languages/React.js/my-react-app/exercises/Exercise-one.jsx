import { useState } from "react";

function UserInput() {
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
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        // Save the submitted information
        setSubmittedFormData(formData);

        // Clear the input fields
        setFormData({
            name: "",
            email: "",
            course: ""
        });
    }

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

            {submittedFormData && (
                <div>
                    <h2>Registration Successful!</h2>
                    <p>Name: {submittedFormData.name}</p>
                    <p>Email: {submittedFormData.email}</p>
                    <p>Course: {submittedFormData.course}</p>
                </div>
            )}
        </div>
    );
}

export default UserInput;