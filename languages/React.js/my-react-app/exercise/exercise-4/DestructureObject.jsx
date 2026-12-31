import { useState } from "react";

export default function StudentForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
    })

    function handleChange({ target: { name, value }}) {
        setFormData({
            ...formData,
            [name]: value,
        })
    }

    return (
        <div>
            <input
                name="name"
                placeholder="Enter Name"
                value={formData.name}
                onChange={handleChange}
            />

            <input
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
            />
        </div>
    )

}