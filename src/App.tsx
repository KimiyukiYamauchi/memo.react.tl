import { useState, useEffect } from "react";
import styles from "./App.module.css";
import { MemoItem } from "./MemoItem";

export type Memo = {
  id: number;
  text: string;
  createdAt: string;
  updatedAt?: string;
  important: boolean;
};

function App() {
  const [memos, setMemos] = useState<Memo[]>(() => {
    const saved = localStorage.getItem("memos");
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      {
        id: 1,
        text: "買い物に行く",
        createdAt: "2026/10/8 10:00:00",
        important: false,
      },
    ];
  });
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyImportant, setOnlyImportant] = useState(false);

  useEffect(() => {
    localStorage.setItem("memos", JSON.stringify(memos));
  }, [memos]);

  const handleAdd = () => {
    if (text.trim() === "") {
      setError("メモを入力してください");
      return;
    }

    if (text.length > 50) {
      setError("50文字以内で入力してください");
      return;
    }

    const newMemo: Memo = {
      id: Date.now(),
      text: text,
      createdAt: new Date().toLocaleString("ja-JP"),
      important: false,
    };

    setMemos([...memos, newMemo]);
    setText("");
    setError("");
  };

  const handleDelete = (id: number) => {
    if (!window.confirm("削除しますか？")) return;
    setMemos(memos.filter((memo) => memo.id !== id));
  };

  const handleEditStart = (memo: Memo) => {
    setEditingId(memo.id);
    setEditText(memo.text);
  };

  const handleEditSave = (id: number) => {
    if (editText.trim() === "") return;

    setMemos(
      memos.map((memo) =>
        memo.id === id
          ? {
              ...memo,
              text: editText,
              updatedAt: new Date().toLocaleString("ja-JP"),
            }
          : memo,
      ),
    );
    setEditingId(null);
  };

  const handleEditCancel = () => {
    setEditingId(null);
  };

  const handleToggleImportant = (id: number) => {
    setMemos(
      memos.map((memo) =>
        memo.id === id ? { ...memo, important: !memo.important } : memo,
      ),
    );
  };

  const filteredMemos = memos
    .filter((memo) =>
      memo.text.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .filter((memo) => (onlyImportant ? memo.important : true))
    .sort((a, b) => {
      if (a.important !== b.important) {
        return a.important ? -1 : 1;
      }
      return sortOrder === "asc" ? a.id - b.id : b.id - a.id;
    });

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>簡単メモアプリ</h1>

      <div className={styles.form}>
        <input
          className={`${styles.input} ${error ? styles.error : ""}`}
          placeholder="メモを入力"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) handleAdd();
          }}
        />
        <button
          className={styles.addButton}
          onClick={handleAdd}
          disabled={text.length > 50}
        >
          追加
        </button>
      </div>
      <p className={styles.date}>{text.length} / 50文字</p>
      {error && <p className={styles.errorMessage}>{error}</p>}

      <p className={styles.subtitle}>メモ一覧（{filteredMemos.length}件）</p>
      <div className={styles.form}>
        <input
          className={styles.input}
          placeholder="メモを検索"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
        >
          {sortOrder === "asc" ? "新しい順に並び替え" : "古い順に並び替え"}
        </button>
        <button onClick={() => setOnlyImportant(!onlyImportant)}>
          {onlyImportant ? "すべて表示" : "重要なメモだけ表示"}
        </button>
      </div>

      {filteredMemos.length === 0 ? (
        <p className={styles.empty}>メモはまだありません</p>
      ) : (
        <ul className={styles.memoList}>
          {filteredMemos.map((memo) => (
            <MemoItem
              key={memo.id}
              memo={memo}
              isEditing={editingId === memo.id}
              editText={editText}
              onEditTextChange={setEditText}
              onEditStart={handleEditStart}
              onEditSave={handleEditSave}
              onEditCancel={handleEditCancel}
              onDelete={handleDelete}
              onToggleImportant={handleToggleImportant}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;