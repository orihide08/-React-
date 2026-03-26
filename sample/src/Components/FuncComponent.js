import { useState } from "react";

const FuncComponent = ({message,onButtonClick}) => {

    const handleClick = () => {
        onButtonClick();
    }
    return (
        <div>
            <h1>関数コンポーネント</h1>
            <p>これは関数コンポーネントです。</p>
            <p>{message}</p>
            <button onClick={handleClick}>ボタン</button>
        </div>
    )
}
export default FuncComponent;
