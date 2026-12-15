import { useState } from "react";
import styles from "./App.module.css";

// メモ1件分のデータ型
type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

function App() {
  // メモ一覧を管理する
  const [memoList, setMemoList] = useState<Memo[]>([]);

  // 新しいメモの入力内容
  const [inputText, setInputText] = useState("");

  // 入力エラーを管理する
  const [hasError, setHasError] = useState(false);

  // 編集中のメモID
  const [editingId, setEditingId] = useState<number | null>(null);

  // 編集中の入力内容
  const [editText, setEditText] = useState("");

  // メモを追加する関数
  const handleAdd = () => {
    // 空欄の場合はエラーを表示
    if (inputText.trim() === "") {
      setHasError(true);
      return;
    }

    // 新しいメモを作成する
    const newMemo: Memo = {
      id: Date.now(),
      text: inputText.trim(),
      createdAt: new Date().toLocaleString(),
    };

    // メモ一覧に追加する
    setMemoList([...memoList, newMemo]);

    // 入力欄をリセットする
    setInputText("");
    setHasError(false);
  };

  // Enterキーで追加する関数
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleAdd();
    }
  };

  // メモを削除する関数
  const handleDelete = (id: number) => {
    setMemoList(memoList.filter((memo) => memo.id !== id));

    // 編集中のメモを削除した場合は編集を終了
    if (editingId === id) {
      setEditingId(null);
      setEditText("");
    }
  };

  // 編集を開始する関数
  const handleEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  // 編集内容を保存する関数
  const handleSave = (id: number) => {
    if (editText.trim() === "") {
      return;
    }

    setMemoList(
      memoList.map((memo) =>
        memo.id === id ? { ...memo, text: editText.trim() } : memo,
      ),
    );

    setEditingId(null);
    setEditText("");
  };

  // 編集をキャンセルする関数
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
          className={
            hasError ? `${styles.input} ${styles.error}` : styles.input
          }
          type="text"
          placeholder="メモを入力"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setHasError(false);
          }}
          onKeyDown={handleKeyDown}
        />

        <button className={styles.addButton} onClick={handleAdd}>
          追加
        </button>
      </div>

      {/* エラーメッセージ */}
      {hasError && (
        <p className={styles.errorMessage}>メモを入力してください</p>
      )}

      {/* メモ件数 */}
      <p className={styles.subtitle}>メモ一覧（{memoList.length}件）</p>

      {/* メモが0件の場合 */}
      {memoList.length === 0 ? (
        <p className={styles.empty}>メモはまだありません</p>
      ) : (
        <ul className={styles.memoList}>
          {memoList.map((memo) => (
            <li className={styles.memoItem} key={memo.id}>
              {editingId === memo.id ? (
                // 編集中の表示
                <div className={styles.editArea}>
                  <input
                    className={styles.input}
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />

                  <div className={styles.buttons}>
                    <button onClick={() => handleSave(memo.id)}>保存</button>

                    <button onClick={handleCancel}>キャンセル</button>
                  </div>
                </div>
              ) : (
                // 通常のメモ表示
                <div className={styles.memoContent}>
                  <p className={styles.memoText}>{memo.text}</p>

                  <p className={styles.date}>作成日時：{memo.createdAt}</p>

                  <div className={styles.buttons}>
                    <button onClick={() => handleEdit(memo)}>編集</button>

                    <button onClick={() => handleDelete(memo.id)}>削除</button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
