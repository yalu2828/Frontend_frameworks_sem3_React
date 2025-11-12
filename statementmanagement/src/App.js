import logo from './logo.svg';
import './App.css';
import CounterApp from './Components/CounterApp';
import CounterAppFunc from './Components/CounterAppFunc';

function App() {
  return (
    <div className="App">
      <h1>State Management</h1>
         <CounterApp/>
         <CounterAppFunc/>
    </div>
  );
}

export default App;
