import './App.css';
import EmployeeDataGrid from './EmployeeDataGrid';
import { employeesData } from './mockData';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Employee Data Dashboard</h1>
        <p>Manage and view employee information efficiently</p>
      </header>
      <main className="App-main">
        <EmployeeDataGrid employees={employeesData} />
      </main>
    </div>
  );
}

export default App;
