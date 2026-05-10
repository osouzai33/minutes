/**
 * ユーティリティ関数
 * アプリ全体で使う共通の関数をまとめます
 */

/**
 * 日付をYYYY-MM-DD形式の文字列からDate型に変換
 */
export function parseDate(dateString: string): Date {
  return new Date(dateString);
}

/**
 * DateをYYYY-MM-DD形式の文字列に変換
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * 日付を「2026年5月6日」形式で表示
 */
export function formatDateJapanese(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  return `${year}年${month}月${day}日`;
}

/**
 * 相対日付を計算（例：「今日」「明日」「3日後」）
 */
export function getRelativeDateLabel(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);

  const diffTime = date.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "今日";
  if (diffDays === 1) return "明日";
  if (diffDays === -1) return "昨日";
  if (diffDays > 1) return `${diffDays}日後`;
  if (diffDays < -1) return `${Math.abs(diffDays)}日前`;

  return formatDateJapanese(date);
}

/**
 * 期限が過ぎているかをチェック
 */
export function isDueDatePassed(dueDate: string | undefined): boolean {
  if (!dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
}

/**
 * ToDoのステータスを日本語で取得
 */
export function getStatusLabel(status: string): string {
  const statusMap: { [key: string]: string } = {
    未着手: "未着手",
    着手中: "着手中",
    完了: "完了",
    保留: "保留",
    キャンセル: "キャンセル",
  };
  return statusMap[status] || status;
}

/**
 * ToDoのステータスに対応する色を取得
 */
export function getStatusColor(
  status: string
): "gray" | "blue" | "green" | "yellow" | "red" {
  switch (status) {
    case "未着手":
      return "gray";
    case "着手中":
      return "blue";
    case "完了":
      return "green";
    case "保留":
      return "yellow";
    case "キャンセル":
      return "red";
    default:
      return "gray";
  }
}

/**
 * 配列を指定した個数ずつの配列に分割
 */
export function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

/**
 * テキストを指定の文字数で切り詰める
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}

/**
 * 与えられたテキストからハイライト部分を取得
 */
export function getHighlightedText(
  text: string,
  keyword: string,
  context: number = 50
): string {
  const index = text.toLowerCase().indexOf(keyword.toLowerCase());
  if (index === -1) return truncateText(text, context * 2);

  const start = Math.max(0, index - context);
  const end = Math.min(text.length, index + keyword.length + context);

  let result = text.substring(start, end);
  if (start > 0) result = "..." + result;
  if (end < text.length) result = result + "...";

  return result;
}

/**
 * UUID を生成（ダミー用）
 */
export function generateMockId(): string {
  return Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);
}

/**
 * ローカルストレージに値を保存
 */
export function setLocalStorage(key: string, value: any): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

/**
 * ローカルストレージから値を取得
 */
export function getLocalStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

/**
 * ローカルストレージから値を削除
 */
export function removeLocalStorage(key: string): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(key);
  }
}
