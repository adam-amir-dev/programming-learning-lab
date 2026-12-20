import { useState } from "react";

function ExpenseTracker() {
    const [inputExpenses, setInputExpenses] = useState({
        title: "",
        amount: "",
        category: ""
    })

    function handleChange(event) {
        setInputExpenses({
            ...inputExpenses,
            [event.target.name]: event.target.value
        })
        
    }

    function handleSubmit(event) {
        event.PreventDefault();

        console.log(inputExpenses)
    }

    return (
        <>
            <h2>Expense</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="title"
                    onChange={handleChange}
                    placeholder="Title"
                    required
                />
                <span> </span>
                <input
                    type="number"
                    name="price"
                    onChange={handleChange}
                    placeholder="Amount" 
                    required
                />
                <span> </span>
                <input
                    type="text"
                    name="category"
                    onChange={handleChange}
                    placeholder="Category"
                    required
                />
                <br />
                <button type="submit">Submit</button>
            </form>

            {
                <>
                    <p>{inputExpenses.title}</p>
                    <p>{inputExpenses.price}</p>
                    <p>{inputExpenses.category}</p>
                </>
            }
        </>
    )

}

export default ExpenseTracker;