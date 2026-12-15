import { useState } from "react";
import styles from "./App.module.css";

type Memo = {
  id: string;
  text: string;
  createdAt: Date;
};

function App() {
  const [inputText, setInputText] = useState("");
  const [memos, setMemos] = useState<Memo[]>([]);
  const [error, setError] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  // メモを追加する
  const addMemo = () => {
    if (inputText.trim() === "") {
      setError(true);
      return;
    }

    const newMemo: Memo = {
      id: crypto.randomUUID(),
      text: inputText.trim(),
      createdAt: new Date(),
    };

    setMemos([...memos, newMemo]);
    setInputText("");
    setError(false);
  };

  // Enterキーで追加する
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addMemo();
    }
  };

  // メモを削除する
  const deleteMemo = (id: string) => {
    setMemos(memos.filter((memo) => memo.id !== id));
  };

  // 編集を開始する
  const startEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  // 編集内容を保存する
  const saveEdit = (id: string) => {
    if (editText.trim() === "") {
      return;
    }

    setMemos(
      memos.map((memo) =>
        memo.id === id ? { ...memo, text: editText.trim() } : memo,
      ),
    );

    setEditingId(null);
    setEditText("");
  };

  // 編集をキャンセルする
  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  // 日時を表示する
  const formatDate = (date: Date) => {
    return date.toLocaleString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={`${styles.input} ${error ? styles.errorInput : ""}`}
          type="text"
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

      {error && <p className={styles.errorMessage}>メモを入力してください</p>}

      <p className={styles.subtitle}>メモ一覧（{memos.length}件）</p>

      {memos.length === 0 ? (
        <p className={styles.emptyMessage}>メモはまだありません</p>
      ) : (
        <ul className={styles.memoList}>
          {memos.map((memo) => (
            <li key={memo.id} className={styles.memoItem}>
              {editingId === memo.id ? (
                <div className={styles.editForm}>
                  <input
                    className={styles.input}
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <div className={styles.buttons}>
                    <button onClick={() => saveEdit(memo.id)}>保存</button>
                    <button onClick={cancelEdit}>キャンセル</button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <p className={styles.memoText}>{memo.text}</p>
                    <p className={styles.date}>{formatDate(memo.createdAt)}</p>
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
