# QTM-project

Web học môn Quản trị mạng, dựng bằng React và Three.js. Nội dung chia thành hai khu tách biệt:

- **Lý thuyết** (`#/ly-thuyet`): 16 mục, đi theo bốn lớp từ hạ tầng mạng tới ứng dụng.
- **Bài tập lớn** (`#/bai-tap-lon`): 16 mục về hệ thống mô phỏng C02 của Đề 16, đi theo từng thiết bị, kèm bảng lệnh kiểm tra.

Mỗi mục có liên kết sang mục tương ứng ở khu còn lại. Tiến độ và màu nền sáng/tối được lưu trong trình duyệt.

## Chạy

Cần Node.js 22.12 trở lên.

```bash
npm install
npm run dev        # chạy khi phát triển
npm run build      # tạo bản tĩnh trong dist/
npm run preview    # xem thử bản tĩnh
npm run typecheck
npm test
```

`dist/` dùng đường dẫn tương đối nên đặt được trên mọi host tĩnh. Trang phải mở qua một web server, không mở trực tiếp tệp `index.html`.

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `src/content/theory`, `src/content/project` | Nội dung, mỗi mục một tệp |
| `src/content/registry.ts` | Thứ tự và nhóm các mục. Menu, đường dẫn, nút chuyển mục và tiến độ đều đọc từ đây |
| `src/lib` | Logic thuần có test: subnet, định tuyến, ACL, RAID, quyền, Kerberos |
| `src/content/devices.ts` | Thiết bị của hệ thống C02: địa chỉ, vai trò, các bài liên quan. Sơ đồ trang chủ và bảng danh mục cùng đọc từ đây |
| `src/components` | Khung trang, trang chủ, trang bài học, bảng lệnh, tìm kiếm |
| `src/figures` | Hình tương tác của từng mục. `visuals.tsx` chứa các hình minh họa tĩnh, bài nào dùng thì khai báo ở trường `visuals` |
| `src/scenes` | Cảnh Three.js. `kit.tsx` chứa khung vẽ và mô hình thiết bị dùng chung |
| `src/styles/tokens.css` | Màu sáng/tối, màu của từng lớp, cỡ chữ |
| `src/styles` | `base.css` cho phần chung, `shell.css` cho thanh trên và mục lục, `home.css`, `topic.css`, `figures.css` cho hình tương tác, `visuals.css` cho hình minh họa |

## Sửa hoặc thêm một mục

1. Sửa hoặc tạo tệp trong `src/content/theory` hoặc `src/content/project`, theo kiểu dữ liệu ở `src/content/types.ts`.
2. Với mục mới, xuất nó trong `index.ts` cùng thư mục và thêm vào nhóm trong `registry.ts`.
3. Trường `related` phải trỏ tới `id` của mục tương ứng ở khu kia, theo cả hai chiều. `npm test` kiểm tra điều này và số mục của mỗi khu.
