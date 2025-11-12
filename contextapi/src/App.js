import logo from './logo.svg';
import './App.css';
import Principal from './components/Principal';
import { MessageProvider } from './context/MessageContext';
import Student from './components/Student';

function App() {
  // let message="Welcome to Reactclass";
  return (
    <MessageProvider>
        <Principal/>
        <Student/>
    </MessageProvider>
  );
}

export default App;
