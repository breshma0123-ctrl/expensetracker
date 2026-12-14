import React from "react";

function Summary({ balance, income, expense }) {
  return (
    <div className="summary">

      <div className="balance">
        <p>YOUR BALANCE</p>
        <h2>${balance.toFixed(2)}</h2>
      </div>

      <div className="summary-box">

        <div>
          <h3>INCOME</h3>
          <p className="income">${income.toFixed(2)}</p>
        </div>

        <div className="line"></div>

        <div>
          <h3>EXPENSE</h3>
          <p className="expense">${expense.toFixed(2)}</p>
        </div>

      </div>

    </div>
  );
}

export default Summary;