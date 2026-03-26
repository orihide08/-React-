import logo from './logo.svg';
import './App.css';
import FuncComponent from './Components/FuncComponent';
import ClassComponent from './Components/ClassComponent';
import BaseComponent from './Components/BaseComponent';
import TodoCOmponent from './Components/TodoComponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <TodoCOmponent></TodoCOmponent>
      </header>
    </div>
  );
}

export default App;
