import logo from './logo.svg';
import './App.css';
import Welcome from "./welcome"
import { Bio } from './Aboutme';
function App() {
  let name = "Angel"
  let mob=1234567890
  let city="hyd"
  let age=22
  return (
    <div className="App">
 
 <Welcome key_name={name} mobile={mob}/>
  {/*key name is  key_name, and name is object name*/}
 <Bio key_name = {name} key_mob={mob} key_city={city} key_age={age}/>
    </div>
  );
}

export default App;
