import { useState } from "react";
import styles from "./App.module.css";

type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

function App() {
  const [text, setText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [memoList, setMemoList] = useState<Memo[]>([
    { id: 1, text: "買い物に行く", createdAt: "2026/10/8 10:00:00" },
  ]);
  const [hasError, setHasError] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  // memoList 自体は書き換えず、表示用の配列を作る
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredMemoList = memoList.filter((memo) =>
    memo.text.toLowerCase().includes(normalizedQuery),
  );

  // 追加処理（空入力チェック + 作成日時の付与）
  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setHasError(true);
      return;
    }

    setMemoList((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: trimmed,
        createdAt: new Date().toLocaleString("ja-JP"),
      },
    ]);
    setText("");
    setHasError(false);
  };

  // 入力変更時にエラー表示を解除
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    if (hasError) {
      setHasError(false);
    }
  };

  // Enterキーで追加（日本語変換確定のEnterは無視）
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleAdd();
    }
  };

  // 削除処理
  const handleDelete = (id: number) => {
    setMemoList((prev) => prev.filter((memo) => memo.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditText("");
    }
  };

  // 編集開始
  const handleEditStart = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  // 編集保存
  const handleEditSave = (id: number) => {
    const trimmed = editText.trim();
    if (!trimmed) return;

    setMemoList((prev) =>
      prev.map((memo) => (memo.id === id ? { ...memo, text: trimmed } : memo)),
    );
    setEditingId(null);
    setEditText("");
  };

  // 編集キャンセル
  const handleEditCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          type="text"
          className={
            hasError ? `${styles.input} ${styles.error}` : styles.input
          }
          placeholder="メモを入力"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <button type="button" className={styles.addButton} onClick={handleAdd}>
          追加
        </button>
      </div>

      {hasError && (
        <p className={styles.errorMessage}>メモを入力してください</p>
      )}

      <div className={styles.searchBox}>
        <input
          type="search"
          className={styles.input}
          placeholder="メモを検索"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <p className={styles.subtitle}>
        {memoList.length === 0
          ? "メモはまだありません"
          : normalizedQuery
            ? `検索結果（${filteredMemoList.length}件 / 全${memoList.length}件）`
            : `メモ一覧（${memoList.length}件）`}
      </p>

      {memoList.length > 0 && filteredMemoList.length === 0 && (
        <p className={styles.emptyMessage}>一致するメモはありません</p>
      )}

      <ul className={styles.memoList}>
        {filteredMemoList.map((memo) => (
          <li key={memo.id} className={styles.memoItem}>
            {editingId === memo.id ? (
              <>
                <input
                  type="text"
                  className={styles.input}
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                      handleEditSave(memo.id);
                    } else if (e.key === "Escape") {
                      handleEditCancel();
                    }
                  }}
                  autoFocus
                />
                <div className={styles.buttons}>
                  <button
                    type="button"
                    className={styles.editButton}
                    onClick={() => handleEditSave(memo.id)}
                  >
                    保存
                  </button>
                  <button
                    type="button"
                    className={styles.cancelButton}
                    onClick={handleEditCancel}
                  >
                    キャンセル
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className={styles.memoContent}>
                  <p className={styles.memoText}>{memo.text}</p>
                  <p className={styles.date}>{memo.createdAt}</p>
                </div>
                <div className={styles.buttons}>
                  <button
                    type="button"
                    className={styles.editButton}
                    onClick={() => handleEditStart(memo)}
                  >
                    編集
                  </button>
                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() => handleDelete(memo.id)}
                  >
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
