import { useState } from "react";
import styles from "./App.module.css";

type Memo = {
  id: number;
  text: string;
  date: string;
};

function App() {
  // 入力欄の状態
  const [inputValue, setInputValue] = useState("");

  // メモ一覧の状態
  const [memos, setMemos] = useState<Memo[]>([]);

  // 編集中のメモID
  const [editingId, setEditingId] = useState<number | null>(null);

  // メモの追加・更新
  const handleAdd = () => {
    if (inputValue.trim() === "") return;

    if (editingId !== null) {
      // 編集の場合
      setMemos(
        memos.map((memo) =>
          memo.id === editingId ? { ...memo, text: inputValue } : memo,
        ),
      );

      setEditingId(null);
    } else {
      // 新規追加の場合
      const newMemo: Memo = {
        id: Date.now(),
        text: inputValue,
        date: new Date().toLocaleString("ja-JP"),
      };

      setMemos([...memos, newMemo]);
    }

    setInputValue("");
  };

  // メモの削除
  const handleDelete = (id: number) => {
    setMemos(memos.filter((memo) => memo.id !== id));
  };

  // メモの編集
  const handleEdit = (memo: Memo) => {
    setInputValue(memo.text);
    setEditingId(memo.id);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={styles.input}
          placeholder="メモを入力"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button className={styles.addButton} onClick={handleAdd}>
          {editingId !== null ? "更新" : "追加"}
        </button>
      </div>

      <p className={styles.subtitle}>メモ一覧（{memos.length}件）</p>

      <ul className={styles.memoList}>
        {memos.map((memo) => (
          <li className={styles.memoItem} key={memo.id}>
            <div>
              <p className={styles.memoText}>{memo.text}</p>
              <p className={styles.date}>{memo.date}</p>
            </div>

            <div className={styles.buttons}>
              <button onClick={() => handleEdit(memo)}>編集</button>

              <button onClick={() => handleDelete(memo.id)}>削除</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
