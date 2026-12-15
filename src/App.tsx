import { useState, type FormEvent } from "react";
import styles from "./App.module.css";

type Memo = {
  id: string;
  text: string;
  createdAt: Date;
};

function App() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editInput, setEditInput] = useState("");
  const [editError, setEditError] = useState(false);

  function addMemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();

    if (!text) {
      setError(true);
      return;
    }

    setMemos((current) => [
      ...current,
      { id: crypto.randomUUID(), text, createdAt: new Date() },
    ]);
    setInput("");
    setError(false);
  }

  function startEditing(memo: Memo) {
    setEditingId(memo.id);
    setEditInput(memo.text);
    setEditError(false);
  }

  function saveEdit(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const text = editInput.trim();

    if (!text) {
      setEditError(true);
      return;
    }

    setMemos((current) =>
      current.map((memo) => (memo.id === id ? { ...memo, text } : memo)),
    );
    setEditingId(null);
    setEditInput("");
    setEditError(false);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditInput("");
    setEditError(false);
  }

  function deleteMemo(id: string) {
    setMemos((current) => current.filter((memo) => memo.id !== id));
    if (editingId === id) {
      cancelEdit();
    }
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <form className={styles.form} onSubmit={addMemo}>
        <input
          className={`${styles.input} ${error ? styles.error : ""}`}
          placeholder="メモを入力"
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setError(false);
          }}
          aria-invalid={error}
          aria-describedby={error ? "memo-error" : undefined}
        />
        <button className={styles.addButton} type="submit">
          追加
        </button>
      </form>
      {error && (
        <p className={styles.errorMessage} id="memo-error" role="alert">
          メモを入力してください
        </p>
      )}

      {memos.length === 0 ? (
        <p className={styles.empty}>メモはまだありません</p>
      ) : (
        <>
          <p className={styles.subtitle}>メモ一覧（{memos.length}件）</p>
          <ul className={styles.memoList}>
            {memos.map((memo) => (
              <li className={styles.memoItem} key={memo.id}>
                {editingId === memo.id ? (
                  <form
                    className={styles.editForm}
                    onSubmit={(event) => saveEdit(event, memo.id)}
                  >
                    <input
                      className={`${styles.input} ${editError ? styles.error : ""}`}
                      value={editInput}
                      onChange={(event) => {
                        setEditInput(event.target.value);
                        setEditError(false);
                      }}
                      aria-label="メモを編集"
                      aria-invalid={editError}
                    />
                    <div className={styles.buttons}>
                      <button type="submit">保存</button>
                      <button type="button" onClick={cancelEdit}>
                        キャンセル
                      </button>
                    </div>
                    {editError && (
                      <p className={styles.errorMessage} role="alert">
                        メモを入力してください
                      </p>
                    )}
                  </form>
                ) : (
                  <>
                    <div>
                      <p className={styles.memoText}>{memo.text}</p>
                      <p className={styles.date}>
                        {memo.createdAt.toLocaleString("ja-JP")}
                      </p>
                    </div>
                    <div className={styles.buttons}>
                      <button
                        className={styles.editButton}
                        type="button"
                        onClick={() => startEditing(memo)}
                      >
                        編集
                      </button>
                      <button
                        className={styles.deleteButton}
                        type="button"
                        onClick={() => deleteMemo(memo.id)}
                      >
                        削除
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
