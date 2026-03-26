import { useState } from "react";
import FuncComponent from "./FuncComponent";

const BaseComponent = () => {
    const [count,setCount] = useState(0);
    const handleClick = () => {
        setCount(count + 1);
    }
    return (
        <div>
            <p>カウンター：{count}</p>
            <FuncComponent onButtonClick={handleClick} message="こんにちは！"></FuncComponent>
        </div>
    );
}
export default BaseComponent;