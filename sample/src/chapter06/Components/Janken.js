import {useState} from 'react';
//スタイルシートを読み込む際、名前の後に.moduleを入れることで他画面と同じクラス名を利用しても、重複しなくなる。
import styles from '../Css/Janken.module.css';
const Janken = () => {
    //プレイヤーの手(グー・チョキ・パー)
    //コンピューターの手（グー・チョキ・パー）
    //結果、は画面に表示するため全てuseStateで宣言しておく。
    const [playerHand, setPlayerHand] = useState(null);
    const [cpuHand, setCpuHand] = useState(null);
    const [result, setResult] = useState(null);
    //グーチョキパーを0,1,2の数値から文字列化するための配列。
    const hands = ["グー", "パー", "チョキ"];

    //プレイヤーが手を選択（クリック）した時に動作する関数
    const handlePlayerHandClick = (hand) => {
        //プレイヤーの選択した手を保持
        setPlayerHand(hand);
        //乱数0~2を生成し、コンピュータの手を決定
        const cpuHand = hands[Math.floor(Math.random() * hands.length)];
        //コンピュータの手を保持
        setCpuHand(cpuHand);
        //結果判定関数を呼び出し
        judgeResult(hand, cpuHand);
    };

    //結果判定関数
    const judgeResult = (playerHand, cpuHand) => {
        if (playerHand === cpuHand) {
            //同じならあいこ
            setResult("引き分け");
        } else if (
            //勝ちのパターンで評価し、違えば負け
            (playerHand === "グー" && cpuHand === "チョキ") ||
            (playerHand === "パー" && cpuHand === "グー") ||
            (playerHand === "チョキ" && cpuHand === "パー")
        ) {
          setResult("勝ち");
        } else {
          setResult("負け");
        }
    };
    //JSXの返却
    return (
    <div>
      <div>
        <button className={styles.hand} onClick={() => handlePlayerHandClick("グー")}>グー</button>
        <button className={styles.hand} onClick={() => handlePlayerHandClick("パー")}>パー</button>
        <button className={styles.hand} onClick={() => handlePlayerHandClick("チョキ")}>チョキ</button>
      </div>
      <div>
        {/* 「playerHand &&」と記述することで、playerHandがnull(初期状態)の時は出力されないようになる。  */}
        {playerHand && <p>あなたの手: {playerHand}</p>}
        {cpuHand && <p>CPUの手: {cpuHand}</p>}
        {result && <p>{result}</p>}
      </div>
    </div>
    );

}
export default Janken;