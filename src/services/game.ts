// Dữ liệu phần thưởng & logic quay (mock, chạy client-side).
// Thực tế: kết quả quay nên do BACKEND quyết định để chống gian lận,
// Mini App chỉ gửi yêu cầu quay và nhận về index trúng thưởng.

export interface Prize {
  id: number;
  label: string; // tên đầy đủ hiện ở popup
  short: string; // nhãn ngắn vẽ trên wheel
  emoji: string;
  gems: number; // số kim cương thưởng (0 = trượt)
  color: string; // màu nền lát bánh xe
  weight: number; // trọng số xác suất
  jackpot?: boolean;
}

// 8 lát — màu xen kẽ tươi sáng, lễ hội
export const PRIZES: Prize[] = [
  { id: 0, label: "20 Kim cương", short: "20", emoji: "💎", gems: 20, color: "#FF6B6B", weight: 24 },
  { id: 1, label: "Chúc may mắn lần sau", short: "May mắn", emoji: "🍀", gems: 0, color: "#4ECDC4", weight: 26 },
  { id: 2, label: "50 Kim cương", short: "50", emoji: "💎", gems: 50, color: "#FFD93D", weight: 16 },
  { id: 3, label: "Hộp quà 100", short: "Quà", emoji: "🎁", gems: 100, color: "#A78BFA", weight: 10 },
  { id: 4, label: "30 Kim cương", short: "30", emoji: "💎", gems: 30, color: "#6BCB77", weight: 18 },
  { id: 5, label: "500 Kim cương", short: "500", emoji: "⚡", gems: 500, color: "#FF9F1C", weight: 4 },
  { id: 6, label: "80 Kim cương", short: "80", emoji: "💎", gems: 80, color: "#F368E0", weight: 8 },
  { id: 7, label: "JACKPOT 1000", short: "1000", emoji: "👑", gems: 1000, color: "#54A0FF", weight: 2, jackpot: true },
];

export const SEGMENT_ANGLE = 360 / PRIZES.length;

// Chọn lát trúng theo trọng số xác suất
export function pickPrizeIndex(): number {
  const total = PRIZES.reduce((s, p) => s + p.weight, 0);
  let r = Math.random() * total;
  for (let i = 0; i < PRIZES.length; i++) {
    r -= PRIZES[i].weight;
    if (r < 0) return i;
  }
  return PRIZES.length - 1;
}

export interface HistoryItem {
  id: string;
  prizeId: number;
  gems: number;
  label: string;
  emoji: string;
  at: number; // timestamp
}
