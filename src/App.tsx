import { useState } from "react";
import styles from "./App.module.css";

function App() {
  // メモ一覧
  const [memos, setMemos] = useState([]);

  // 入力内容
  const [inputText, setInputText] = useState("");

  // エラー表示
  const [error, setError] = useState(false);

  // 編集中のメモID
  const [editId, setEditId] = useState(null);

  // 編集前の内容
  const [originalText, setOriginalText] = useState("");

  // 入力内容が変更されたとき
  const handleChange = (e) => {
    setInputText(e.target.value);
    setError(false);
  };

  // メモの追加・保存
  const handleAdd = () => {
    if (inputText.trim() === "") {
      setError(true);
      return;
    }

    if (editId !== null) {
      // メモの編集・保存
      setMemos(
        memos.map((memo) =>
          memo.id === editId ? { ...memo, text: inputText } : memo,
        ),
      );

      setEditId(null);
      setOriginalText("");
    } else {
      // メモの新規追加
      const newMemo = {
        id: Date.now(),
        text: inputText,
        date: new Date().toLocaleString("ja-JP"),
      };

      setMemos([...memos, newMemo]);
    }

    setInputText("");
    setError(false);
  };

  // Enterキーで追加（日本語変換中は除外）
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleAdd();
    }
  };

  // メモの削除
  const handleDelete = (id) => {
    setMemos(memos.filter((memo) => memo.id !== id));

    if (editId === id) {
      handleCancel();
    }
  };

  // 編集開始
  const handleEdit = (memo) => {
    setEditId(memo.id);
    setInputText(memo.text);
    setOriginalText(memo.text);
    setError(false);
  };

  // 編集キャンセル
  const handleCancel = () => {
    setInputText(originalText);
    setEditId(null);
    setOriginalText("");
    setError(false);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={styles.input}
          placeholder="メモを入力"
          value={inputText}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          style={{
            border: error ? "2px solid red" : undefined,
          }}
        />

        <button className={styles.addButton} onClick={handleAdd}>
          {editId !== null ? "保存" : "追加"}
        </button>

        {editId !== null && <button onClick={handleCancel}>キャンセル</button>}
      </div>

      {error && <p style={{ color: "red" }}>メモを入力してください</p>}

      <p className={styles.subtitle}>メモ一覧（{memos.length}件）</p>

      {memos.length === 0 ? (
        <p>メモはまだありません</p>
      ) : (
        <ul className={styles.memoList}>
          {memos.map((memo) => (
            <li className={styles.memoItem} key={memo.id}>
              <div>
                <p className={styles.memoText}>{memo.text}</p>

                <p className={styles.date}>{memo.date}</p>
              </div>

              <div className={styles.buttons}>
                <button onClick={() => handleEdit(memo)}>編集</button>

                <button onClick={() => handleDelete(memo.id)}>削除</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
