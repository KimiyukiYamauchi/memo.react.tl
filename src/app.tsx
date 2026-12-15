
import { useState } from "react";
import styles from "./App.module.css";

// メモのデータ型
type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

function App() {
  // メモ一覧
  const [memoList, setMemoList] = useState<Memo[]>([]);

  // 新しいメモの入力
  const [inputText, setInputText] = useState("");

  // 編集中のメモID
  const [editingId, setEditingId] = useState<number | null>(null);

  // 編集中の文字
  const [editText, setEditText] = useState("");

  // メモを追加する
  const handleAdd = () => {
    const text = inputText.trim();

    if (text === "") {
      return;
    }

    const newMemo: Memo = {
      id: Date.now(),
      text: text,
      createdAt: new Date().toLocaleString(),
    };

    setMemoList([...memoList, newMemo]);
    setInputText("");
  };

  // メモを削除する
  const handleDelete = (id: number) => {
    setMemoList(memoList.filter((memo) => memo.id !== id));
  };

  // 編集を開始する
  const handleEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  // 編集内容を保存する
  const handleSave = () => {
    if (editText.trim() === "") {
      return;
    }

    setMemoList(
      memoList.map((memo) =>
        memo.id === editingId
          ? { ...memo, text: editText.trim() }
          : memo
      )
    );

    setEditingId(null);
    setEditText("");
  };

  // 編集をキャンセルする
  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      {/* メモ入力欄 */}
      <div className={styles.form}>
        <input
          className={styles.input}
          placeholder="メモを入力"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <button
          className={styles.addButton}
          onClick={handleAdd}
        >
          追加
        </button>
      </div>

      {/* メモ件数 */}
      <p className={styles.subtitle}>
        メモ一覧（{memoList.length}件）
      </p>

      {/* メモ一覧 */}
      {memoList.length === 0 ? (
        <p className={styles.empty}>
          メモはまだありません
        </p>
      ) : (
        <ul className={styles.memoList}>
          {memoList.map((memo) => (
            <li className={styles.memoItem} key={memo.id}>
              {editingId === memo.id ? (
                <>
                  <input
                    className={styles.input}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <div className={styles.buttons}>
                    <button onClick={handleSave}>
                      保存
                    </button>

                    <button onClick={handleCancel}>
                      キャンセル
                    </button>
                  </div>
                </>
              ) : (
                <>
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

