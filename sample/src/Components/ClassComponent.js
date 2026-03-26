import { Component } from 'react';
import { jsx } from 'react/jsx-runtime';

class ClassComponent extends Component{

    handleClick = () => {
        window.alert("ボタンクリック");
    }

    render() {
        return (
            <div>
                <h1>クラスコンポーネント</h1>
                <p>これはクラスコンポーネントです。</p>
                <button onClick={this.handleClick}>ボタン</button>
            </div>
        )
    }
}
export default ClassComponent;