import React, { Component } from 'react';

class ClassComponent extends Component{
    handleClick = () => {
        window.alert("ボタンがクリックされました！");
    };
    render() {
        return (
            <div>
                <h1>クラスコンポーネント</h1>
                <p>これはクラスコンポーネントです</p>
                <p>クラスコンポーネントのカウント：{this.props.count}</p>
                <button onClick={this.handleClick}>ボタン</button>
            </div>
        );
    }
}
export default ClassComponent;

