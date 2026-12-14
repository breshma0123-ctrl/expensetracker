import React, { useState } from "react";
import "./App.css";

import Summary from "./component/Summary/Summary";
import ExpenseList from "./component/ExpenseList/ExpenseList";
import AddExpense from "./component/AddExpense/AddExpense";

function App() {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: "Groceries",
      amount: 50,
      type: "expense"
    },
    {
      id: 2,
      title: "Salary",
      amount: 2300,
      type: "income"
    },
    {
      id: 3,
      title: "Phone",
      amount: 1000,
      type: "expense"
    }
  ]);

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expense;

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now(),
      ...transaction
    };

    setTransactions([...transactions, newTransaction]);
  };

  return (
    <div className="page">

      <div className="container">

        <h1>Expense Tracker</h1>

        <Summary
          balance={balance}
          income={income}
          expense={expense}
        />

        <ExpenseList
          transactions={transactions}
        />

        <AddExpense
          addTransaction={addTransaction}
        />

      </div>

    </div>
  );
}

export default App;