import { useState } from "react";
import styles from "./App.module.css";

// ここに処理を記述する
// （下のJSXは完成イメージです。stateとmap()を使って書き換えていきましょう）
type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

function App() {
  const [memos, setMemos] = useState<Memo[]>([
    {
      id: 1,
      text: "買い物に行く",
      createdAt: "2026/10/8 10:00:00",
    },
  ]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") {
      setError("メモを入力してください");
      return;
    }

    const newMemo: Memo = {
      id: Date.now(),
      text: text,
      createdAt: new Date().toLocaleString("ja-JP"),
    };

    setMemos([...memos, newMemo]);
    setText("");
    setError("");
  };

  const handleDelete = (id: number) => {
    setMemos(memos.filter((memo) => memo.id !== id));
  };

  const handleEditStart = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  const handleEditSave = (id: number) => {
    if (editText.trim() === "") return;

    setMemos(
      memos.map((memo) =>
        memo.id === id ? { ...memo, text: editText } : memo,
      ),
    );
    setEditingId(null);
  };

  const handleEditCancel = () => {
    setEditingId(null);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={`${styles.input} ${error ? styles.error : ""}`}
          placeholder="メモを入力"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) handleAdd();
          }}
        />
        <button className={styles.addButton} onClick={handleAdd}>
          追加
        </button>
      </div>
      {error && <p className={styles.errorMessage}>{error}</p>}

      <p className={styles.subtitle}>メモ一覧（{memos.length}件）</p>
      {memos.length === 0 ? (
        <p className={styles.empty}>メモはまだありません</p>
      ) : (
        <ul className={styles.memoList}>
          {memos.map((memo) => (
            <li key={memo.id} className={styles.memoItem}>
              {editingId === memo.id ? (
                <>
                  <input
                    className={styles.input}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <div className={styles.buttons}>
                    <button onClick={() => handleEditSave(memo.id)}>
                      保存
                    </button>
                    <button onClick={handleEditCancel}>キャンセル</button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <p className={styles.memoText}>{memo.text}</p>
                    <p className={styles.date}>{memo.createdAt}</p>
                  </div>
                  <div className={styles.buttons}>
                    <button onClick={() => handleEditStart(memo)}>編集</button>
                    <button onClick={() => handleDelete(memo.id)}>削除</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;