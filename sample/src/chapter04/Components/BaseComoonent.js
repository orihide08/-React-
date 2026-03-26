import {useState} from 'react';
import FuncComponent from "./FuncComponent";
import ClassComponent from './ClassComponent';
import TodoComponent from './TodoComponent';

const BaseComponent = () => {
    const [count,setCount] = useState(0);
    const handleButtonClick = () => {
      setCount(count + 1);      
    }
    return (
        <div>
            <TodoComponent></TodoComponent>
        </div>
    );
}
export default BaseComponent;
