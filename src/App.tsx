
import { useState } from "react";
import styles from "./App.module.css";

function App() {
  const [memos, setMemos] = useState([]);
  const [inputText, setInputText] = useState("");
  const [editingId, setEditingId] = useState(null);

  // エラー表示を管理
  const [error, setError] = useState(false);

  // メモを追加する処理
  const addMemo = () => {
    if (inputText.trim() === "") {
      setError(true);
      return;
    }

    const newMemo = {
      id: Date.now(),
      text: inputText,
      date: new Date().toLocaleString("ja-JP"),
    };

    setMemos([...memos, newMemo]);
    setInputText("");
    setError(false);
  };

  // メモを削除する処理
  const deleteMemo = (id) => {
    setMemos(memos.filter((memo) => memo.id !== id));
  };

  // 編集ボタンを押したときの処理
  const editMemo = (memo) => {
    setInputText(memo.text);
    setEditingId(memo.id);
    setError(false);
  };

  // メモを更新する処理
  const updateMemo = () => {
    if (inputText.trim() === "") {
      setError(true);
      return;
    }

    setMemos(
      memos.map((memo) =>
        memo.id === editingId
          ? { ...memo, text: inputText }
          : memo
      )
    );

    setInputText("");
    setEditingId(null);
    setError(false);
  };

  // 入力内容が変更されたときの処理
  const handleChange = (e) => {
    setInputText(e.target.value);

    if (e.target.value.trim() !== "") {
      setError(false);
    }
  };

  // Enterキーを押したときの処理
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();

      if (editingId === null) {
        addMemo();
      } else {
        updateMemo();
      }
    }
  };

  // 件数を全角数字に変換する処理
  const fullWidthNumber = (number) => {
    return String(number).replace(
      /[0-9]/g,
      (n) => "０１２３４５６７８９"[Number(n)]
    );
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={`${styles.input} ${error ? styles.errorInput : ""}`}
          placeholder="メモを入力"
          value={inputText}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />

        <button
          className={styles.addButton}
          onClick={editingId === null ? addMemo : updateMemo}
        >
          {editingId === null ? "追加" : "更新"}
        </button>
      </div>

      {error && (
        <p className={styles.errorMessage}>
          メモを入力してください
        </p>
      )}

      {/* メモの件数を表示 */}
      {memos.length === 0 ? (
        <p className={styles.subtitle}>
          メモはまだありません
        </p>
      ) : (
        <p className={styles.subtitle}>
          メモ一覧（{fullWidthNumber(memos.length)}件）
        </p>
      )}

      <ul className={styles.memoList}>
        {memos.map((memo) => (
          <li className={styles.memoItem} key={memo.id}>
            <div>
              <p className={styles.memoText}>{memo.text}</p>
              <p className={styles.date}>
                追加日時：{memo.date}
              </p>
            </div>

            <div className={styles.buttons}>
              <button onClick={() => editMemo(memo)}>
                編集
              </button>

              <button onClick={() => deleteMemo(memo.id)}>
                削除
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
