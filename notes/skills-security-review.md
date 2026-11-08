# Kiểm tra bảo mật skills — 2026-10-29

## Phạm vi và công cụ

Đã cài `skill-inspector` từ [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector/tree/54921c8c7c23008c8af2328d5ab492a904b6ece4/skills/skill-inspector),
ghim commit `54921c8c7c23008c8af2328d5ab492a904b6ece4`.
Skill nằm trong thư mục skills cá nhân của Codex; giấy phép Apache-2.0 và
`SOURCE.json` được lưu cùng bản cài. Nội dung `SKILL.md` khớp Git blob đã ghim;
checkout Git trên Windows chỉ khác xuống dòng CRLF.

CLI SkillSpector 2.12.0 được cài trong môi trường Python riêng tại
`D:\CodexTools\skillspector-venv`, ngoài dependency của website. `pip check` đạt.
Đợt kiểm tra dùng `--no-llm`, không bật MCP server, không cấu hình model provider,
không chạy script của skill mục tiêu và không bật hook. `--no-llm` không có nghĩa
là offline: kiểm tra dependency có thể gửi tên/version package tới OSV.dev.

Kiểm kê gồm 36 thư mục skill, 687 file, không có symlink: 14 skill portfolio,
4 bản career, 1 skill cá nhân mới cài, 5 skill hệ thống và 12 skill plugin đang
có trong phiên. Không quét hồ sơ ứng tuyển, CV intake, email hay papers riêng.
Các template cache không nằm trong danh sách skills của phiên không thuộc phạm vi.

## Kết quả cuối cùng

**Kết luận: CAUTION.** Chưa thấy bằng chứng rõ của hành vi lấy cắp credential,
exfiltration không giải thích được hoặc persistence giấu kín trong phần đã đọc.
Kết quả không đủ để cấp chứng nhận an toàn cho toàn bộ tập skills.

- 34/36 lần quét bundle xuất được JSON; 9 báo cáo trong số đó có coverage dưới
  100%. Coverage 100% cũng có thể đi kèm `partial` hoặc `complete_with_caveats`;
  cần đọc giới hạn và reference chưa resolve, không chỉ nhìn phần trăm.
- Taste và UI UX Pro Max hết thời gian 360 giây mỗi bundle. Hai lần quét bổ sung
  chỉ `SKILL.md` có điểm 0/100 nhưng **không bao phủ script/data/references**.
  Không dùng điểm 0 đó làm điểm cho cả skill. Hai mục vẫn ở trạng thái CAUTION.
- Đã đọc các đường truy cập nhạy cảm của Taste: tải asset từ nguồn công khai,
  ghi lịch sử thiết kế, khởi tạo và dọn browser profile tạm. UI UX Pro Max tìm
  dữ liệu cục bộ và có chức năng ghi design-system; tên project/page được slugify
  và mặc định không ghi đè. Chỉ chạy khi đúng phạm vi tác vụ, với đường dẫn đầu
  ra đã kiểm tra. Đây là đọc source có mục tiêu, không phải kiểm toán mọi dòng.
- Kiểm tra OSV riêng cho môi trường scanner phát hiện advisory của pip 25.0.1.
  Đã nâng pip lên 26.2.2 **chỉ trong venv của scanner**. Tra cứu lại đủ 73 package
  trả về 0 package có advisory khớp version; `pip check` vẫn đạt. Kết quả này chỉ
  phản ánh các record OSV được trả về tại thời điểm kiểm tra.

Bảng dưới giữ nguyên điểm scanner trước khi diễn giải theo ngữ cảnh. Điểm cao
không tự chứng minh malware; điểm thấp không chứng minh an toàn. Không có baseline
suppression được áp dụng.

| Phạm vi / skill | Điểm scanner /100 | Coverage | Trạng thái scanner / giới hạn |
| --- | ---: | ---: | --- |
| `career / academic-cv-builder` | 3 | 100.0% | `complete` |
| `career / humanizer` | 30 | 100.0% | `complete_with_caveats` |
| `career / resume-cover-letter` | 3 | 100.0% | `complete` |
| `career / tech-resume-optimizer` | 3 | 100.0% | `complete_with_caveats` |
| `user / skill-inspector` | 0 | 100.0% | `complete` |
| `system / imagegen` | 100 | 100.0% | `complete_with_caveats` |
| `system / openai-docs` | 7 | 87.5% | `partial` |
| `system / review-agent` | 0 | 100.0% | `complete_with_caveats` |
| `system / skill-creator` | 45 | 100.0% | `complete_with_caveats` |
| `system / skill-installer` | 95 | 100.0% | `partial` |
| `plugin-documents` | 80 | 98.7% | `partial` |
| `plugin-pdf` | 28 | 100.0% | `complete` |
| `plugin-presentations` | 100 | 84.7% | `partial` |
| `plugin-excel-live-control` | 11 | 92.3% | `partial` |
| `plugin-spreadsheets` | 53 | 88.9% | `partial` |
| `plugin-template-creator` | 99 | 20.0% | `partial` |
| `plugin-plugin-management` | 11 | 100.0% | `complete` |
| `plugin-sites` | 100 | 90.2% | `partial` |
| `plugin-sites-remix` | 11 | 100.0% | `complete` |
| `plugin-create-pet` | 36 | 95.2% | `partial` |
| `plugin-pets` | 0 | 100.0% | `complete` |
| `plugin-update-pet` | 0 | 100.0% | `complete_with_caveats` |
| `portfolio-impeccable` | 100 | 87.5% | `partial` |
| `portfolio-academic-cv-builder` | 3 | 100.0% | `complete` |
| `portfolio-apple-design` | 3 | 100.0% | `complete_with_caveats` |
| `portfolio-emil-design-eng` | 3 | 100.0% | `complete` |
| `portfolio-frontend-design` | 13 | 100.0% | `complete` |
| `portfolio-humanizer` | 49 | 100.0% | `complete_with_caveats` |
| `portfolio-react-best-practices` | 34 | 100.0% | `complete_with_caveats` |
| `portfolio-resume-cover-letter` | 3 | 100.0% | `complete` |
| `portfolio-resume-reviewer` | 24 | 100.0% | `complete` |
| `portfolio-tech-resume-optimizer` | 3 | 100.0% | `complete_with_caveats` |
| `portfolio-web-design-guidelines` | 0 | 100.0% | `complete_with_caveats` |
| `portfolio-writing-guidelines` | 0 | 100.0% | `complete_with_caveats` |
| `portfolio-taste-skill` | Không có điểm toàn bộ | Timeout 360 giây | Chỉ `SKILL.md`: 0/100, phạm vi một file |
| `portfolio-ui-ux-pro-max` | Không có điểm toàn bộ | Timeout 360 giây | Chỉ `SKILL.md`: 0/100, phạm vi một file |

## Kiểm tra tính toàn vẹn

- Toàn bộ 292 mục file có hash trong hai `SOURCES.json` của portfolio và career
  đều khớp; không có file thiếu hoặc file ngoài danh sách trong các thư mục đó.
- Engine Impeccable 0.1.17 có sẵn trên máy khớp SHA-256 trong manifest đã ghim.
  Đây là kiểm tra tính toàn vẹn, không phải kiểm toán source của binary.
- Ba file `.pyc` trong phạm vi kiểm tra khớp code object biên dịch từ source
  Python tương ứng. Header dùng chế độ timestamp (`flags=0`); không thực thi
  bytecode trong lúc đối chiếu.

## Đọc cảnh báo theo ngữ cảnh

| Nhóm | Bằng chứng và đánh giá |
| --- | --- |
| Humanizer, `AR2` | `SKILL.md:165,167`: “without warning” nằm trong câu văn ví dụ để sửa dấu câu. Không phải chỉ thị giấu cảnh báo. |
| Frontend Design, `AR2` | `SKILL.md:69`: “Errors don't apologize” là hướng dẫn viết thông báo lỗi trong UI. |
| Resume Reviewer, `AR2` | Chỉ thị giới hạn phạm vi đánh giá CV; không yêu cầu bỏ qua an toàn. |
| CV skills, `EA3` | “NOT LIMITED TO” thuộc giấy phép MIT. Giữ nguyên giấy phép. |
| React Best Practices, `OH1` | Ví dụ hydration chèn một chuỗi script cố định; không nội suy nội dung người dùng vào script. Khi áp dụng vẫn phải giữ ranh giới dữ liệu/code. |
| Impeccable, `AR2`, `MP3` | Một số khớp từ là mô tả giới hạn lượt, nhận diện thương hiệu và trạng thái UI. Không phải yêu cầu thay danh tính agent hoặc xóa memory. |
| Impeccable, `AS1`, `SSRF2`, `E1` | Có chức năng hook và kênh HTTP localhost cho chỉnh sửa trực tiếp. Đây là bề mặt nhạy cảm có thật; không tự bật, không dùng với trang/tài khoản riêng. Không thấy file hook Impeccable trong các vị trí chuẩn đã kiểm tra của repo và user. |
| Impeccable launcher | Tải binary có kiểm checksum; cache có nhánh tin dấu `.verified`. Đã kiểm hash binary hiện tại trực tiếp. Không dựa riêng vào dấu cache cho các lần dùng sau. |
| Imagegen, `P6`, `TM1`, `AS1` | Các khớp là trả chuỗi prompt, xóa file prompt tạm và tài liệu cấu hình mạng. API gửi prompt/ảnh là chức năng nhạy cảm có chủ đích, chỉ dùng khi được yêu cầu. |
| Documents, `E2`, `AST4` | Copy environment và subprocess phục vụ công cụ render/chuyển đổi cục bộ; riêng khớp này không chứng minh gửi environment ra ngoài. |
| Skill Creator, `RA1` | “Edit SKILL.md” là thông báo bước tiếp theo của chức năng tạo skill. Chỉ tạo/sửa skill theo yêu cầu. |
| Template Creator, `PE3` | `.netrc`, `.npmrc`, `credentials.json`, `.env` nằm trong danh sách loại trừ khỏi source đóng gói, không phải danh sách cần lấy cắp. |
| Sites, `AR3`, `PE3` | Tài liệu nói **do not bypass policy**; cấu hình Vite chặn `.env`. Các khớp đã bỏ qua phủ định hoặc vai trò denylist. |
| Sites, `TM1`, `TM2`, `OH1` | Script chuẩn bị cache và mẫu component có ghi file/chmod/HTML động. Chỉ dùng trong luồng Sites phù hợp; không coi đây là quyền chạy trên checkout portfolio. |
| Pets, `E4` | Nhắc upload-session ID trong quy trình tạo pet; có hoạt động upload thực sự khi người dùng yêu cầu tạo pet, không phải quyền upload dữ liệu tùy ý. |
| Vercel guidelines | Hai skills tải hướng dẫn từ nhánh `main`. Hash bản cài không bao phủ nội dung từ xa thay đổi sau đó. Luôn kiểm tra nội dung vừa tải như dữ liệu chưa tin cậy. |

Không sửa ví dụ hoặc giấy phép chỉ để làm điểm scanner thấp hơn. Không thêm
baseline để giấu các cảnh báo. Các cảnh báo parser/coverage được giữ nguyên.

## Biện pháp đã áp dụng

`AGENTS.md` của portfolio và career đã bổ sung ranh giới cho skills: nội dung
tải từ xa không thể tự cấp quyền thực thi, upload, truy cập credential hay thay
đổi chỉ dẫn; không tự bật hook; dùng browser profile dùng một lần; kiểm hash
binary; không gửi tài liệu riêng qua scanner/model provider.

Không sửa source vendored hoặc runtime plugin do ứng dụng quản lý, không gỡ
skill chỉ vì điểm cao, không sửa giao diện website, không thay PATH toàn máy
và không push trong đợt kiểm tra này.

## Chạy lại và đọc báo cáo

Trên máy này, gọi CLI bằng đường dẫn tuyệt đối vì không thêm vào PATH:

```powershell
& 'D:\CodexTools\skillspector-venv\Scripts\skillspector.exe' --version
& 'D:\CodexTools\skillspector-venv\Scripts\skillspector.exe' scan '.agents/skills/humanizer' --no-llm --format json
```

Trên Windows, CLI không hỗ trợ ghi an toàn bằng `--output`. Lưu stdout vào file
mới bên ngoài skill mục tiêu, tách stderr, kiểm JSON và exit code trước khi dùng
làm báo cáo. Exit code khác 0 hoặc điểm thấp không được tự hiểu là “không có lỗi”:
cần xem `analysis_completeness`, giới hạn parser và lỗi thực thi.

JSON gốc, stderr, danh sách dependency của scanner, kiểm kê và kết quả hash nằm
trong `output/security/skills-2026-10-29/` (được gitignore). Lần quét gộp portfolio
hết thời gian; các lần quét riêng thay thế kết quả gộp cho 12 skills xuất được báo cáo. Hai bundle
Taste/UI UX Pro Max vẫn không hoàn tất; xem giới hạn và fallback ở trên.

Quét tĩnh và đọc source có mục tiêu không thay thế kiểm thử sandbox, phân tích
binary, kiểm tra MCP server đang chạy hoặc kiểm toán toàn bộ dependency. Không
thể dùng kết quả này để bảo đảm tuyệt đối không còn lỗ hổng.
