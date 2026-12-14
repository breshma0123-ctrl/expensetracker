import React from "react";

function ExpenseList({ transactions }) {
  return (
    <div className="expense-list">

      <h2>History</h2>

      {transactions.map((item) => (
        <div
          className={`transaction ${
            item.type === "income"
              ? "income-border"
              : "expense-border"
          }`}
          key={item.id}
        >
          <span>{item.title}</span>

          <span>
            {item.type === "income" ? "+" : "-"}$
            {item.amount.toFixed(2)}
          </span>
        </div>
      ))}

    </div>
  );
}

export default ExpenseList;