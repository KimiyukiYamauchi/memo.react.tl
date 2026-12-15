import { useState } from "react";
import styles from "./App.module.css";

// ここに処理を記述する
// （下のJSXは完成イメージです。stateとmap()を使って書き換えていきましょう）

type Memo = { id: number; text: string; createdAt: string };

function App() {
  const [text, setText] = useState("");
  const [memoList, setMemoList] = useState<Memo[]>([
    {
      id: 1,
      text: "買い物に行く",
      createdAt: "2026/10/8 10:00:00",
    },
  ]);
  const [hasError, setHasError] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") {
      setHasError(true);
      return;
    }

    setMemoList([
      ...memoList,
      { id: Date.now(), text, createdAt: new Date().toLocaleString() },
    ]);
    setText("");
    setHasError(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleAdd();
    }
  };

  const handleDelete = (id: number) => {
    setMemoList(memoList.filter((memo) => memo.id !== id));
  };

  const handleEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  const handleSave = (id: number) => {
    if (editText.trim() === "") return;

    setMemoList(
      memoList.map((memo) =>
        memo.id === id
          ? { ...memo, text: editText, createdAt: new Date().toLocaleString() }
          : memo,
      ),
    );
    setEditingId(null);
    setEditText("");
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={
            hasError ? `${styles.input} ${styles.error}` : styles.input
          }
          placeholder="メモを入力"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (hasError) setHasError(false);
          }}
          onKeyDown={handleKeyDown}
        />
        <button className={styles.addButton} onClick={handleAdd}>
          追加
        </button>
      </div>

      {hasError && (
        <p className={styles.errorMessage}>メモを入力してください</p>
      )}

      <p className={styles.subtitle}>メモ一覧（{memoList.length}件）</p>

      <ul className={styles.memoList}>
        {memoList.map((memo) => (
          <li key={memo.id} className={styles.memoItem}>
            {editingId === memo.id ? (
              <>
                <input
                  className={styles.editInput}
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                      handleSave(memo.id);
                    }
                  }}
                />
                <div className={styles.buttons}>
                  <button onClick={() => handleSave(memo.id)}>保存</button>
                  <button onClick={handleCancel}>キャンセル</button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className={styles.memoText}>{memo.text}</p>
                  <p className={styles.date}>{memo.createdAt}</p>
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
