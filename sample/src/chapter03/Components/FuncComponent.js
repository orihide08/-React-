import {useState} from 'react';

const FuncComponent = ({message,onButtonClick}) => {
    const [count,setCount] = useState(0);

    const handleClick = () => {
        //window.alert("ボタンがクリックされました！");
        //setCount(count + 1);
        onButtonClick();
    };

    return (
    <div>
      <h1>関数コンポーネント</h1>
      <p>これは関数コンポーネントです</p>
      <p>{message}</p>
      <p>カウンター ： {count}</p>
      <button onClick={handleClick}>ボタン</button>
    </div>
  );
};
export default FuncComponent;