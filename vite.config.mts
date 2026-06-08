import { defineConfig } from "vite";
import zaloMiniApp from "zmp-vite-plugin";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// Lưu ý: `zmp start`/`zmp build` (zmp-cli 4.x) tự dựng cấu hình Vite với
// root = thư mục gốc project nên index.html phải nằm ở gốc (không phải src/).
// File này dùng khi chạy vite trực tiếp; giữ root mặc định = gốc cho đồng nhất.
export default () => {
  return defineConfig({
    base: "",
    plugins: [zaloMiniApp(), react()],
  });
};
