import AddExpenseForm from './AddExpenseForm';
import ExpenseList from './ExpenseList';

function App() {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Expense Tracker</h1>
      <AddExpenseForm />
      <hr />
      <ExpenseList />
    </div>
  );
}

export default App;