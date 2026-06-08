import { atom, selector } from "recoil";
import { HistoryItem } from "./services/game";

// Số kim cương đang có
export const gemsState = atom<number>({
  key: "gems",
  default: 0,
});

// Số lượt quay còn lại
export const spinsState = atom<number>({
  key: "spins",
  default: 5,
});

// Lịch sử trúng thưởng (mới nhất ở đầu)
export const historyState = atom<HistoryItem[]>({
  key: "history",
  default: [],
});

// Tổng kim cương đã trúng (cho trang cá nhân)
export const totalWonState = selector<number>({
  key: "totalWon",
  get: ({ get }) => get(historyState).reduce((s, h) => s + h.gems, 0),
});

// Số lần đã quay
export const spinCountState = selector<number>({
  key: "spinCount",
  get: ({ get }) => get(historyState).length,
});
