
import { useState } from "react";
import styles from "./App.module.css";

type Memo = {
  id: number;
  text: string;
  createdAt: string;
};

function App() {
  // メモ一覧
  const [memos, setMemos] = useState<Memo[]>([]);

  // 入力内容
  const [inputText, setInputText] = useState("");

  // エラー表示
  const [error, setError] = useState(false);

  // 編集中のメモID
  const [editingId, setEditingId] = useState<number | null>(null);

  // メモの追加・保存
  const handleSubmit = () => {
    if (inputText.trim() === "") {
      setError(true);
      return;
    }

    if (editingId !== null) {
      // 編集内容を保存
      setMemos((prev) =>
        prev.map((memo) =>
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

      setMemos((prev) => [...prev, newMemo]);
    }

    setInputText("");
    setError(false);
  };

  // メモの削除
  const handleDelete = (id: number) => {
    setMemos((prev) =>
      prev.filter((memo) => memo.id !== id)
    );

    if (editingId === id) {
      handleCancel();
    }
  };

  // 編集開始
  const handleEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setInputText(memo.text);
    setError(false);
  };

  // 編集キャンセル
  const handleCancel = () => {
    setEditingId(null);
    setInputText("");
    setError(false);
  };

  // Enterキーで追加（日本語変換中は除外）
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      event.key === "Enter" &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div>
      <h1>簡単メモアプリ</h1>

      <input
        type="text"
        value={inputText}
        className={error ? styles.error : ""}
        onChange={(event) => {
          setInputText(event.target.value);
          setError(false);
        }}
        onKeyDown={handleKeyDown}
      />

      <button onClick={handleSubmit}>
        {editingId !== null ? "保存" : "追加"}
      </button>

      {editingId !== null && (
        <button onClick={handleCancel}>
          キャンセル
        </button>
      )}

      {error && (
        <p>メモを入力してください</p>
      )}

      <div className={styles.container}>
        <p>メモ一覧（{memos.length}件）</p>

        {memos.length === 0 ? (
          <p>メモはまだありません</p>
        ) : (
          <ul>
            {memos.map((memo) => (
              <li key={memo.id}>
                <div>
                  <p>{memo.text}</p>

                  <small>
                    作成日時：{memo.createdAt}
                  </small>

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
        )}
      </div>
    </div>
  );
}

export default App;
