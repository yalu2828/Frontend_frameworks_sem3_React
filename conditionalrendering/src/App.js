import logo from './logo.svg';
import './App.css';
import LoginButton, { HideMessage } from './component/LoginButton';

function App() {
  return (
    <div className="App" >
      <h1>Conditional rendering</h1>
      <LoginButton/>
      <HideMessage/>
    </div>
  );
}

export default App;
