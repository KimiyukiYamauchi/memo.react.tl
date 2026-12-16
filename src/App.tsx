import { useState } from "react";
import styles from "./App.module.css";

type Memo = {
  id: string;
  text: string;
  date: string;
};

function App() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [inputText, setInputText] = useState("");
  const [error, setError] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  // メモの追加
  const handleAdd = () => {
    if (inputText.trim() === "") {
      setError(true);
      return;
    }

    const newMemo: Memo = {
      id: crypto.randomUUID(),
      text: inputText.trim(),
      date: new Date().toLocaleString("ja-JP"),
    };

    setMemos((prev) => [...prev, newMemo]);
    setInputText("");
    setError(false);
  };

  // メモの削除
  const handleDelete = (id: string) => {
    setMemos((prev) => prev.filter((memo) => memo.id !== id));
  };

  // 編集開始
  const handleEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  // 編集内容の保存
  const handleSave = () => {
    if (editText.trim() === "") return;

    setMemos((prev) =>
      prev.map((memo) =>
        memo.id === editingId ? { ...memo, text: editText.trim() } : memo,
      ),
    );

    setEditingId(null);
    setEditText("");
  };

  // 編集のキャンセル
  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={`${styles.input} ${error ? styles.error : ""}`}
          style={error ? { borderColor: "red" } : undefined}
          placeholder="メモを入力"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setError(false);
          }}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.nativeEvent.isComposing &&
              e.keyCode !== 229
            ) {
              handleAdd();
            }
          }}
        />

        <button className={styles.addButton} onClick={handleAdd}>
          追加
        </button>
      </div>

      {error && <p style={{ color: "red" }}>メモを入力してください</p>}

      <p className={styles.subtitle}>メモ一覧（{memos.length}件）</p>

      {memos.length === 0 && <p>メモはまだありません</p>}

      <ul className={styles.memoList}>
        {memos.map((memo) => (
          <li key={memo.id} className={styles.memoItem}>
            {editingId === memo.id ? (
              <>
                <div>
                  <input
                    className={styles.input}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <p className={styles.date}>{memo.date}</p>
                </div>

                <div className={styles.buttons}>
                  <button
                    onClick={handleSave}
                    disabled={editText.trim() === ""}
                  >
                    保存
                  </button>
                  <button onClick={handleCancel}>キャンセル</button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className={styles.memoText}>{memo.text}</p>
                  <p className={styles.date}>{memo.date}</p>
                </div>

                <div className={styles.buttons}>
                  <button onClick={() => handleEdit(memo)}>編集</button>
                  <button onClick={() => handleDelete(memo.id)}>削除</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
