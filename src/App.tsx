
import { useState } from "react";
import type { KeyboardEvent } from "react";
import styles from "./App.module.css";

// メモの型
type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

function App() {
  // 入力欄の文字
  const [inputText, setInputText] = useState("");

  // メモ一覧
  const [memoList, setMemoList] = useState<Memo[]>([]);

  // 入力エラー
  const [hasError, setHasError] = useState(false);

  // 編集中のメモID（nullなら編集していない）
  const [editingId, setEditingId] = useState<number | null>(null);

  // メモの追加・保存
  const handleAdd = () => {
    // 空欄チェック
    if (inputText.trim() === "") {
      setHasError(true);
      return;
    }

    if (editingId !== null) {
      // 編集中のメモを更新
      setMemoList(
        memoList.map((memo) =>
          memo.id === editingId
            ? { ...memo, text: inputText }
            : memo
        )
      );

      setEditingId(null);
    } else {
      // 新しいメモを追加
      const newMemo: Memo = {
        id: Date.now(),
        text: inputText,
        createdAt: new Date().toLocaleString("ja-JP"),
      };

      setMemoList([...memoList, newMemo]);
    }

    setInputText("");
    setHasError(false);
  };

  // Enterキーで追加
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleAdd();
    }
  };

  // メモの削除
  const handleDelete = (id: number) => {
    setMemoList(
      memoList.filter((memo) => memo.id !== id)
    );

    if (editingId === id) {
      setEditingId(null);
      setInputText("");
    }
  };

  // 編集開始
  const handleEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setInputText(memo.text);
    setHasError(false);
  };

  // 編集キャンセル
  const handleCancel = () => {
    setEditingId(null);
    setInputText("");
    setHasError(false);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={
            hasError
              ? `${styles.input} ${styles.error}`
              : styles.input
          }
          placeholder="メモを入力"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setHasError(false);
          }}
          onKeyDown={handleKeyDown}
        />

        <button
          className={styles.addButton}
          onClick={handleAdd}
        >
          {editingId !== null ? "保存" : "追加"}
        </button>

        {editingId !== null && (
          <button onClick={handleCancel}>
            キャンセル
          </button>
        )}
      </div>

      {hasError && (
        <p className={styles.errorMessage}>
          メモを入力してください
        </p>
      )}

      <p className={styles.subtitle}>
        {memoList.length === 0
          ? "メモはまだありません"
          : `メモ一覧（${memoList.length}件）`}
      </p>

      <ul className={styles.memoList}>
        {memoList.map((memo) => (
          <li key={memo.id} className={styles.memoItem}>
            <div>
              <p className={styles.memoText}>
                {memo.text}
              </p>

              <p className={styles.date}>
                {memo.createdAt}
              </p>
            </div>

            <div className={styles.buttons}>
              <button onClick={() => handleEdit(memo)}>
                編集
              </button>

              <button onClick={() => handleDelete(memo.id)}>
                削除
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

