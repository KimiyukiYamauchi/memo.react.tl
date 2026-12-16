import { useState } from "react";
import styles from "./App.module.css";

type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

function formatDate(date: Date): string {
  return date.toLocaleString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function App() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [nextId, setNextId] = useState(1);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const addMemo = () => {
    const text = input.trim();
    if (text === "") {
      setError("メモを入力してください");
      return;
    }
    setMemos([
      ...memos,
      { id: nextId, text, createdAt: formatDate(new Date()) },
    ]);
    setNextId(nextId + 1);
    setInput("");
    setError("");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (error) setError("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 日本語変換確定のEnterでは追加しない
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      addMemo();
    }
  };

  const deleteMemo = (id: number) => {
    setMemos(memos.filter((memo) => memo.id !== id));
    if (editingId === id) cancelEdit();
  };

  const startEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = () => {
    const text = editText.trim();
    if (text === "") return;
    setMemos(
      memos.map((memo) => (memo.id === editingId ? { ...memo, text } : memo))
    );
    cancelEdit();
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="メモを入力"
          className={error ? `${styles.input} ${styles.error}` : styles.input}
        />
        <button onClick={addMemo} className={styles.addButton}>
          追加
        </button>
      </div>
      {error && <p className={styles.errorMessage}>{error}</p>}

      <p className={styles.subtitle}>
        メモ一覧{memos.length > 0 && `（${memos.length}件）`}
      </p>

      {memos.length === 0 ? (
        <p className={styles.empty}>メモはまだありません</p>
      ) : (
        <ul className={styles.memoList}>
          {memos.map((memo) => (
            <li key={memo.id} className={styles.memoItem}>
              {editingId === memo.id ? (
                <>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                        saveEdit();
                      }
                    }}
                    className={styles.input}
                    autoFocus
                  />
                  <div className={styles.buttons}>
                    <button onClick={saveEdit}>保存</button>
                    <button onClick={cancelEdit}>キャンセル</button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <p className={styles.memoText}>{memo.text}</p>
                    <p className={styles.date}>{memo.createdAt}</p>
                  </div>
                  <div className={styles.buttons}>
                    <button onClick={() => startEdit(memo)}>編集</button>
                    <button onClick={() => deleteMemo(memo.id)}>削除</button>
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