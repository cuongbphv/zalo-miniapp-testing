# Lucky Spin – Zalo Mini App (Vòng quay may mắn)

Game vòng quay may mắn cho Zalo Mini App: **React + TypeScript + zmp-ui + zmp-sdk + Recoil**.
Bánh xe SVG quay mượt, số dư kim cương, lượt quay, popup trúng thưởng và lịch sử phần thưởng.

## Ảnh chụp màn hình

| Vòng quay | Trúng thưởng | Phần thưởng | Cá nhân |
|---|---|---|---|
| ![Màn vòng quay](screenshots/01-wheel.png) | ![Popup trúng thưởng](screenshots/02-prize.png) | ![Lịch sử phần thưởng](screenshots/03-rewards.png) | ![Trang cá nhân](screenshots/04-profile.png) |

## Cấu trúc

```
zalo-mini-app/
├── app-config.json          # Cấu hình Mini App (title, headerColor...)
├── zmp-cli.json             # Marker nhận diện ZMP project (BẮT BUỘC)
├── index.html               # Entry HTML — PHẢI ở gốc (zmp dùng root = cwd), trỏ /src/app.ts
├── package.json
├── vite.config.mts
├── tsconfig.json
└── src/
    ├── app.ts               # Entry: mount React, import zaui.css + app.scss
    ├── state.ts             # Recoil: gems, spins, history
    ├── utils.ts             # formatNumber, timeAgo
    ├── css/app.scss         # Theme lễ hội tím/vàng + animation
    ├── services/
    │   └── game.ts          # Danh sách phần thưởng + logic quay (pickPrizeIndex)
    ├── components/
    │   ├── app.tsx          # RecoilRoot + Router + Navigation
    │   ├── navigation.tsx   # Bottom nav: Vòng quay / Phần thưởng / Cá nhân
    │   └── lucky-wheel.tsx  # Bánh xe SVG + kim + nút QUAY trung tâm
    └── pages/
        ├── wheel.tsx        # Màn chính: quay + popup trúng thưởng
        ├── rewards.tsx      # Lịch sử phần thưởng đã trúng
        └── profile.tsx      # Thông tin người chơi (getUserInfo) + thống kê
```

## Cài đặt & chạy

```bash
npm install -g zmp-cli   # 1 lần
npm install
zmp login                # đăng nhập Zalo + liên kết App ID (tương tác)
zmp start                # dev server, quét QR bằng app Zalo để preview
```

## Cách hoạt động (mock)

- **Kết quả quay** do `pickPrizeIndex()` chọn theo trọng số xác suất (client-side).
  Bánh xe quay nhiều vòng rồi dừng sao cho tâm lát trúng nằm dưới kim chỉ.
- **Lưu ý production:** kết quả quay nên do **backend** quyết định để chống gian lận;
  Mini App chỉ gửi yêu cầu quay và nhận về index trúng thưởng + cập nhật số dư.
- State (kim cương, lượt, lịch sử) đang lưu trong Recoil (mất khi reload). Thực tế nên
  đồng bộ với backend hoặc lưu local.

## Tuỳ chỉnh phần thưởng

Mở `src/services/game.ts`, sửa mảng `PRIZES` (nhãn, emoji, màu, số kim cương, trọng số).
Số lát bất kỳ — bánh xe và góc quay tự tính theo `PRIZES.length`.

## zmp-sdk đang dùng

| Tính năng | API | File |
|---|---|---|
| Lấy thông tin user (tên, avatar, id) | `getUserInfo` | `pages/profile.tsx` |
