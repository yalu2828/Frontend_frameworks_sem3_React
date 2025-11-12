// import logo from './logo.svg';
import './App.css';
import {Provider} from 'react-redux';
import { Store } from './oldRedux/Store';
import CounterApp from './components/CounterApp';
import { store } from './Store/ReduxStore';

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <CounterApp/>
      </Provider>
    </div>
  );
}

export default App;
