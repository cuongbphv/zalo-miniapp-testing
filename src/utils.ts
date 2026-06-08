// Định dạng số có dấu phân cách hàng nghìn: 1000 -> "1.000"
export function formatNumber(n: number): string {
  return new Intl.NumberFormat("vi-VN").format(n);
}

// "x phút trước" gọn nhẹ cho lịch sử
export function timeAgo(ts: number): string {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return "vừa xong";
  if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
  return `${Math.floor(diff / 86400)} ngày trước`;
}
