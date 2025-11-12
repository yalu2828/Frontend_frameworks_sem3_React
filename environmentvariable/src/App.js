import logo from './logo.svg';
import './App.css';
import BasicEnvironment from './component/BasicEnvironment';

function App() {
  let URL=process.env.REACT_APP_APIURL;
  return (
    <div className="App">
      <h1>{URL}</h1>
      <BasicEnvironment/>
    </div>
  );
}

export default App;
