// Dùng đường dẫn triển khai của Vite. Khi chạy kiểm thử bằng Node, dùng đường dẫn gốc.
export const imagesBase = (import.meta.env?.BASE_URL ?? "/") + "images/";
