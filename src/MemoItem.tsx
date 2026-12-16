import styles from "./App.module.css";
import type { Memo } from "./App";

// 親（App.tsx）から受け取るデータの型定義（props）
type MemoItemProps = {
  memo: Memo;
  isEditing: boolean;
  editText: string;
  onEditTextChange: (text: string) => void;
  onEditStart: (memo: Memo) => void;
  onEditSave: (id: number) => void;
  onEditCancel: () => void;
  onDelete: (id: number) => void;
  onToggleImportant: (id: number) => void;
};

export function MemoItem({
  memo,
  isEditing,
  editText,
  onEditTextChange,
  onEditStart,
  onEditSave,
  onEditCancel,
  onDelete,
  onToggleImportant,
}: MemoItemProps) {
  return (
    <li
      className={`${styles.memoItem} ${memo.important ? styles.important : ""}`}
    >
      {isEditing ? (
        <>
          <input
            className={styles.input}
            value={editText}
            onChange={(e) => onEditTextChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                onEditSave(memo.id);
              } else if (e.key === "Escape") {
                onEditCancel();
              }
            }}
          />
          <div className={styles.buttons}>
            <button onClick={() => onEditSave(memo.id)}>保存</button>
            <button onClick={onEditCancel}>キャンセル</button>
          </div>
        </>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <input
              type="checkbox"
              checked={memo.important}
              onChange={() => onToggleImportant(memo.id)}
            />
            <div>
              <p className={styles.memoText}>{memo.text}</p>
              <p className={styles.date}>作成: {memo.createdAt}</p>
              {memo.updatedAt && (
                <p className={styles.date}>更新: {memo.updatedAt}</p>
              )}
            </div>
          </div>
          <div className={styles.buttons}>
            <button onClick={() => onEditStart(memo)}>編集</button>
            <button onClick={() => onDelete(memo.id)}>削除</button>
          </div>
        </>
      )}
    </li>
  );
}