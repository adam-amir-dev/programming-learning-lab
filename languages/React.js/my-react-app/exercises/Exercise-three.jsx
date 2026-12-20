import { useState } from "react";

function ExpenseTracker() {
    const initialBalance = 300000;
    const [balance, setBalance] = useState(initialBalance)
    const [inputExpenses, setInputExpenses] = useState({
        title: "",
        amount: "",
        category: "",
        isExpense: true
    })
    const [show, setShow] = useState(false)

    function handleChange(event) {
        setInputExpenses({
            ...inputExpenses,
            [event.target.name]: event.target.value
        });        
    };

    function handleSubmit(event) {
        event.preventDefault()

    }

    return (
        <>
            <h2>Expense</h2>
            <h3>Balance: {balance}</h3>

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
                <label>
                    <input type="radio"
                        name="isExpense"
                        value="true"
                    />Expense
                </label><br />
                <label>
                    <input type="radio"
                        name="isExpense"
                        value="false"
                    />Income
                </label>
                <span> </span><br />
                <button type="submit" onClick={() => setShow(!show)}>Submit</button>
            </form>

            {show && (
                <div>
                    <p>{inputExpenses.title}</p>
                    <p>{inputExpenses.price}</p>
                    <p>{inputExpenses.category}</p>
                </div>
            )}

        </>
    )

}

export default ExpenseTracker;