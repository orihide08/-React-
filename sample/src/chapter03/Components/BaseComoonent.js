import {useState} from 'react';
import FuncComponent from "./FuncComponent";
import ClassComponent from './ClassComponent';

const BaseComponent = () => {
    const [count,setCount] = useState(0);
    const handleButtonClick = () => {
      setCount(count + 1);      
    }
    return (
        <div>
            <p>カウンター：{count}</p>
            <FuncComponent message="こんにちは！"
                onButtonClick={handleButtonClick}></FuncComponent>
            <ClassComponent count={count}></ClassComponent>
        </div>
    );
}
export default BaseComponent;
