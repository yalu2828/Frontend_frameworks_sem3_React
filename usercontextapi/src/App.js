import './App.css';
import { UserProvider } from './context/UserContext';
import Login from './components/Login';
import Profile from './components/Profile';

function App() {
  return (
    <div className="App">
      <UserProvider>
        <Login/>
        <Profile/>
      </UserProvider>
     
    </div>
  );
}

export default App;
