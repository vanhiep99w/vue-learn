# Vue Learn

Lộ trình học Vue 3 tiếng Việt, ưu tiên Composition API và Single-File Components. Site tài liệu dùng Next.js/Fumadocs; Vue là chủ đề học, không phải framework chạy site.

Curriculum trong `content/docs/` gồm 9 nhóm với 34 bài khung, từ nền tảng đến production và gỡ lỗi. Thứ tự sidebar nằm trong các tệp `meta.json`. Bắt đầu tại `/docs/nen-tang/tong-quan-vue-3`, hoặc xem toàn bộ lộ trình tại `/docs`.

## Chạy tại máy

Yêu cầu Node.js 22.18 trở lên.

```bash
npm ci
npm run dev          # http://localhost:3000
npm run typecheck
npm run build        # static export trong dist/
npm run preview      # phục vụ bản static qua Wrangler, không deploy
npx playwright install chromium
npm run test:browser
```

Có thể chạy kiểm thử trình duyệt với bản static đã mở qua Wrangler: `PLAYWRIGHT_BASE_URL=http://localhost:8788 npm run test:browser`.

## Biên soạn và xuất bản

- Sửa trực tiếp `content/docs/**/*.mdx`. Dùng skill `fumadocs-technical-writer` ở root `my-docs/` để viết chi tiết từng bài. D2 qua `docs-kit` là lựa chọn mặc định cho sơ đồ mới; Mermaid đã được nối vào pipeline để tương thích khi cần.
- Hai slot trong `layouts/docs/` được cài bằng Fumadocs CLI và chỉnh để bỏ giới hạn bề rộng, đồng thời trả lại cột sidebar cho bài viết khi thu gọn. Kiểm tra lại layout bằng browser suite khi nâng Fumadocs.
- Cloudflare Pages: build bằng `npm run build`, publish `dist/`. Chỉ mục tìm kiếm nằm ở `dist/api/search.json`; trang `/` chuyển đến bài đầu bằng `public/_redirects` và route Next dùng khi chạy local. Giữ hai redirect đồng nhất nếu đổi bài bắt đầu.
- Favicon lấy từ [kho artwork của Vue](https://github.com/vuejs/art/blob/master/logo.svg).
