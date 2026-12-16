import { useState } from "react";
import styles from "./App.module.css";

function App() {
  // 入力欄の状態
  const [inputText, setInputText] = useState("");

  // メモ一覧
  const [memos, setMemos] = useState([]);

  // エラーメッセージ
  const [error, setError] = useState(false);

  // 編集中のメモID
  const [editingId, setEditingId] = useState(null);

  // 編集中の文字列
  const [editText, setEditText] = useState("");

  // メモを追加する処理
  const addMemo = () => {
    if (inputText.trim() === "") {
      setError(true);
      return;
    }

    const newMemo = {
      id: Date.now(),
      text: inputText.trim(),
      date: new Date().toLocaleString("ja-JP"),
    };

    setMemos((prevMemos) => [...prevMemos, newMemo]);

    setInputText("");
    setError(false);
  };

  // Enterキーで追加する処理
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      addMemo();
    }
  };

  // メモを削除する処理
  const deleteMemo = (id) => {
    setMemos((prevMemos) => prevMemos.filter((memo) => memo.id !== id));
  };

  // 編集を開始する処理
  const startEdit = (memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  // 編集内容を保存する処理
  const saveEdit = (id) => {
    if (editText.trim() === "") {
      return;
    }

    setMemos((prevMemos) =>
      prevMemos.map((memo) =>
        memo.id === id ? { ...memo, text: editText.trim() } : memo,
      ),
    );

    setEditingId(null);
    setEditText("");
  };

  // 編集をキャンセルする処理
  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      {/* メモ入力欄 */}
      <div className={styles.form}>
        <input
          className={`${styles.input} ${error ? styles.errorInput : ""}`}
          placeholder="メモを入力"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setError(false);
          }}
          onKeyDown={handleKeyDown}
        />

        <button className={styles.addButton} onClick={addMemo}>
          追加
        </button>
      </div>

      {/* エラーメッセージ */}
      {error && <p className={styles.errorMessage}>メモを入力してください</p>}

      {/* メモ件数 */}
      <p className={styles.subtitle}>メモ一覧（{memos.length}件）</p>

      {/* メモ一覧 */}
      {memos.length === 0 ? (
        <p>メモはまだありません</p>
      ) : (
        <ul className={styles.memoList}>
          {memos.map((memo) => (
            <li className={styles.memoItem} key={memo.id}>
              <div>
                {editingId === memo.id ? (
                  // 編集中の表示
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                ) : (
                  // 通常時の表示
                  <p className={styles.memoText}>{memo.text}</p>
                )}

                <p className={styles.date}>{memo.date}</p>
              </div>

              <div className={styles.buttons}>
                {editingId === memo.id ? (
                  <>
                    <button onClick={() => saveEdit(memo.id)}>保存</button>
                    <button onClick={cancelEdit}>キャンセル</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(memo)}>編集</button>
                    <button onClick={() => deleteMemo(memo.id)}>削除</button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
