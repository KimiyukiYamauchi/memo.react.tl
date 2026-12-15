
import { useState } from "react";
import styles from "./App.module.css";

type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

function App() {
  const [memoList, setMemoList] = useState<Memo[]>([]);
  const [inputText, setInputText] = useState("");
  const [hasError, setHasError] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  // メモを追加
  const handleAdd = () => {
    const text = inputText.trim();

    if (text === "") {
      setHasError(true);
      return;
    }

    const newMemo: Memo = {
      id: Date.now(),
      text: text,
      createdAt: new Date().toLocaleString()
    };

    setMemoList([...memoList, newMemo]);
    setInputText("");
    setHasError(false);
  };

  // 入力内容を変更
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
    setHasError(false);
  };

  // Enterキーで追加
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleAdd();
    }
  };

  // メモを削除
  const handleDelete = (id: number) => {
    const newList = memoList.filter((memo) => memo.id !== id);
    setMemoList(newList);
  };

  // 編集を開始
  const handleEditStart = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  // 編集内容を保存
  const handleEditSave = (id: number) => {
    const text = editText.trim();

    if (text === "") return;

    const newList = memoList.map((memo) => {
      if (memo.id === id) {
        return { ...memo, text: text };
      }
      return memo;
    });

    setMemoList(newList);
    setEditingId(null);
  };

  // 編集をキャンセル
  const handleEditCancel = () => {
    setEditingId(null);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={hasError ? `${styles.input} ${styles.error}` : styles.input}
          value={inputText}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="メモを入力"
        />

        <button className={styles.addButton} onClick={handleAdd}>
          追加
        </button>
      </div>

      {hasError && (
        <p className={styles.errorMessage}>
          メモを入力してください
        </p>
      )}

      <p className={styles.subtitle}>
        メモ一覧（{memoList.length}件）
      </p>

      {memoList.length === 0 && (
        <p className={styles.empty}>メモはまだありません</p>
      )}

      <ul className={styles.memoList}>
        {memoList.map((memo) => (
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
                  <button onClick={handleEditCancel}>
                    キャンセル
                  </button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className={styles.memoText}>{memo.text}</p>
                  <p className={styles.date}>{memo.createdAt}</p>
                </div>

                <div className={styles.buttons}>
                  <button onClick={() => handleEditStart(memo)}>
                    編集
                  </button>
                  <button onClick={() => handleDelete(memo.id)}>
                    削除
                  </button>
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

