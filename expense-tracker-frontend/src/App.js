import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:3003/api/expenses";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios.get(API_URL).then((res) => setExpenses(res.data));
  }, []);

  const addExpense = async () => {
    if (!title || !amount) return;
    const newExpense = { title, amount: Number(amount) };
    const res = await axios.post(API_URL, newExpense);
    setExpenses([...expenses, res.data]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setExpenses(expenses.filter((e) => e._id !== id));
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Expense Tracker</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={addExpense}>Add Expense</button>

      <h3>Expenses</h3>
      {expenses.map((e) => (
        <div key={e._id}>
          {e.title} - ₹{e.amount}
          <button onClick={() => deleteExpense(e._id)}>Delete</button>
        </div>
      ))}

      <h3>Total Spent: ₹{total}</h3>
    </div>
  );
}

export default App;