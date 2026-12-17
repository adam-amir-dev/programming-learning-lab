import { useState } from "react";

function ExpenseTracker() {
    const [inputExpenses, setInputExpenses] = useState({
        title: "",
        amount: "",
        category: ""
    })

    function handleChange(){
        

    }


        


    return (
        <>
            <form onChange={handleChange}>
                <input
                    type="text"
                    placeholder="Title"
                    required
                />
                <span> </span>
                <input
                    type="number"
                    placeholder="Amount" 
                    required
                />
                <span> </span>
                <input
                    type="text"
                    placeholder="Category"
                    required
                />
                <br />
                <button type="submit">Submit</button>
            </form>
        </>
    )

}

export default ExpenseTracker;