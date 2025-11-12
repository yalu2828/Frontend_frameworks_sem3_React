// import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter';
// import Myclasss from './components/BasicClass';
// import BasicClass from './components/BasicClass';
// import { HelperComponent } from './components/BasicClass';
// import BasicFunction from './components/BasicFunction';
// import Greeting from './components/Greeting';

function App() {
  let obj={
    Age:"18",
    Location:"Tamilnadu"
  }
let arr=[2,4,6,8];
let a=10;
  return (
    <div className="App">
      {/* <BasicClass name="Yazhini"age="26"/> */}
      {/* <HelperComponent Gender='F' /> */}
      {/* <BasicFunction/> */}
      {/* <Greeting name="Yazhini" user={obj} narr={arr} variable={a}/> */}
      {/* <Greeting name="Thej" user={obj}/>  */}
      {/* <Greeting  user={obj} /> */}
      <Counter/>
    </div>
  );
}

export default App;
