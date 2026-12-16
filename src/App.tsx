import { useState } from "react";
import type { KeyboardEvent } from "react";
import styles from "./App.module.css";

type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

export default function App() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  // 追加
  const handleAdd = () => {
    const text = input.trim();
    if (text === "") {
      setError(true);
      return;
    }
    const newMemo: Memo = {
      id: Date.now(),
      text,
      createdAt: new Date().toLocaleString("ja-JP"),
    };
    setMemos([...memos, newMemo]);
    setInput("");
    setError(false);
  };

  // 入力変更（入力を始めたらエラー消去）
  const handleChange = (value: string) => {
    setInput(value);
    if (error) setError(false);
  };

  // Enterキーで追加（IME変換確定のEnterは除外）
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleAdd();
    }
  };

  // 削除
  const handleDelete = (id: number) => {
    setMemos(memos.filter((memo) => memo.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingText("");
    }
  };

  // 編集開始
  const handleEditStart = (memo: Memo) => {
    setEditingId(memo.id);
    setEditingText(memo.text);
  };

  // 編集キャンセル
  const handleEditCancel = () => {
    setEditingId(null);
    setEditingText("");
  };

  // 編集保存
  const handleEditSave = () => {
    const text = editingText.trim();
    if (text === "") return;
    setMemos(
      memos.map((memo) => (memo.id === editingId ? { ...memo, text } : memo))
    );
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className={styles.container}>
      <h1>メモアプリ</h1>

      <div className={styles.inputArea}>
        <input
          type="text"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="メモを入力"
          className={error ? styles.inputError : styles.input}
        />
        <button onClick={handleAdd}>追加</button>
      </div>
      {error && <p className={styles.error}>メモを入力してください</p>}

      <h2>
        {memos.length === 0 ? "メモ一覧" : `メモ一覧（${memos.length}件）`}
      </h2>

      {memos.length === 0 ? (
        <p>メモはまだありません</p>
      ) : (
        <ul className={styles.list}>
          {memos.map((memo) => (
            <li key={memo.id} className={styles.item}>
              {editingId === memo.id ? (
                <>
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className={styles.input}
                  />
                  <button onClick={handleEditSave}>保存</button>
                  <button onClick={handleEditCancel}>キャンセル</button>
                </>
              ) : (
                <>
                  <span className={styles.text}>{memo.text}</span>
                  <span className={styles.date}>{memo.createdAt}</span>
                  <button onClick={() => handleEditStart(memo)}>編集</button>
                  <button onClick={() => handleDelete(memo.id)}>削除</button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
