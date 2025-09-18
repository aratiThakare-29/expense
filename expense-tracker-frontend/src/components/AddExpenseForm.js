import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddExpenseForm = () => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [expenses, setExpenses] = useState([]);

  // Fetch expenses from backend
  const fetchExpenses = async () => {
    try {
      const res = await axios.get('http://localhost:3003/api/expenses');
      setExpenses(res.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  // Add new expense
  const handleSubmit = async () => {
    if (!title || !amount) {
      alert('Please enter both title and amount');
      return;
    }

    try {
      await axios.post('http://localhost:3003/api/expenses', {
        title: title,
        amount: parseFloat(amount),
      });

      setTitle('');
      setAmount('');
      fetchExpenses(); // Refresh list
    } catch (error) {
      console.error('Error adding expense:', error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Expense Tracker</h2>
      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginRight: '10px' }}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ marginRight: '10px' }}
      />
      <button onClick={handleSubmit}>Add Expense</button>

      <h3 style={{ marginTop: '20px' }}>Expenses</h3>
      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        <ul>
          {expenses.map((exp) => (
            <li key={exp._id}>
              {exp.title} - ₹{exp.amount}
            </li>
          ))}
        </ul>
      )}
      <h4>Total Spent: ₹{totalSpent}</h4>
    </div>
  );
};

export default AddExpenseForm;