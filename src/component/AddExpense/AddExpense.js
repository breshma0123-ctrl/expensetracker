import React, { useState } from "react";

function AddExpense({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");

  const handleSubmit = () => {
    if (title === "" || amount === "" || type === "") {
      alert("Please fill all fields");
      return;
    }

    addTransaction({
      title: title,
      amount: Number(amount),
      type: type
    });

    setTitle("");
    setAmount("");
    setType("");
  };

  return (
    <div className="add-expense">

      <h2>Add new transaction</h2>

      <div className="form">

        <label>Title</label>

        <input
          type="text"
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Amount</label>

        <input
          type="number"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="radio">

          <label>
            <input
              type="radio"
              name="type"
              value="income"
              checked={type === "income"}
              onChange={(e) => setType(e.target.value)}
            />
            Income
          </label>

          <label>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={type === "expense"}
              onChange={(e) => setType(e.target.value)}
            />
            Expense
          </label>

        </div>

        <button onClick={handleSubmit}>
          Add transaction
        </button>

      </div>

    </div>
  );
}

export default AddExpense;