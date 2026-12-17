import type { LectureSession } from '../types/lecture';

export const SAMPLE_SESSIONS: LectureSession[] = [
  {
    id: 'electrical-eng-sin-part1',
    courseName: 'Kỹ thuật điện',
    sessionTitle: 'Hướng dẫn trả lời bài tập vấn đáp — Dòng điện sin (Trọn bộ Bài 1–10)',
    lecturerName: 'Bộ môn Kỹ thuật điện',
    createdAt: '2026-12-17T02:00:00.000Z',
    updatedAt: '2026-12-17T05:45:00.000Z',
    slideCount: 43,
    durationLabel: '48:38',
    rawTranscript:
      '[PHẦN 1 — 00:00–26:26]\n' +
      '00:00–01:03 (Slide 01 — Giới thiệu): Hướng dẫn trả lời bài tập vấn đáp Dòng điện sin (Bài 1 đến Bài 10). Mỗi bài được thiết kế theo 3 mức độ: Thông hiểu (2đ), Vận dụng (3đ), Vận dụng cao (3đ) — tổng 8 điểm/bài. Yêu cầu thành thạo biểu diễn số phức, vẽ đồ thị véctơ, hiểu sâu hiện tượng cộng hưởng (cộng hưởng điện áp vs cộng hưởng dòng điện). Lời khuyên: tự giải trước trên giấy rồi đối chiếu từng bước để hình thành phản xạ lập luận khi giáo viên hỏi.\n\n' +
      '01:04–02:36 (Slide 02 — Cấu trúc 3 mức độ tư duy): Lệnh 1 (Thông hiểu · 2 điểm): nêu quan hệ lý thuyết, tổng trở/tổng dẫn, quy tắc số phức tổng quát — chưa cần thay số, phải nói đúng bản chất vật lý. Lệnh 2 (Vận dụng · 3 điểm): tính X_L, X_C, Z, I, cosφ, P, Q, S cụ thể. Lệnh 3 (Vận dụng cao · 3 điểm): biện luận cộng hưởng, khảo sát khi thông số thay đổi (tần số tăng, thêm phần tử, đổi tải), so sánh và nhận xét thực tế. Cảnh báo nhầm lẫn: phân biệt rạch ròi cộng hưởng áp (nối tiếp) vs cộng hưởng dòng (song song); tính cảm vs tính dung trong mạch nối tiếp vs mạch song song.\n\n' +
      '02:37–06:50 (Bài 1 — Mạch R-L-C nối tiếp): Cho R = 6 Ω, L = 31,8 mH, C = 212 μF, U = 120 V, f = 50 Hz.\n' +
      '- Lệnh 1 (Thông hiểu 2đ): X = X_L - X_C (cảm kháng và dung kháng tác dụng ngược dấu nên trừ nhau); Z = √(R² + X²) theo định lý Pythagoras; vẽ tam giác tổng trở (cạnh kề R, cạnh đối X, cạnh huyền Z, tgφ = X/R). Mẹo: luôn vẽ tam giác tổng trở lên bảng.\n' +
      '- Lệnh 2 (Vận dụng 3đ): X_L = ωL = 2π·50·0,0318 = 10 Ω; X_C = 1/(ωC) = 1/(2π·50·212·10⁻⁶) = 15 Ω; X = X_L - X_C = -5 Ω ⇒ Z = √(6² + (-5)²) = 7,81 Ω; I = U/Z = 120/7,81 = 15,36 A; cosφ = R/Z = 6/7,81 = 0,768. Vì X_C > X_L ⇒ φ < 0 ⇒ mạch có tính điện dung. Mẹo: luôn xét dấu của X để kết luận tính cảm hay tính dung, không dừng lại ở trị số.\n' +
      '- Lệnh 3 (Vận dụng cao 3đ): Tìm f₀ để cộng hưởng: f₀ = 1/(2π√(LC)) = 61,3 Hz. Tại f₀: X = 0 ⇒ Z = R = 6 Ω (nhỏ nhất); I_res = U/R = 120/6 = 20 A (lớn nhất); P = R·I² = 2400 W, Q = 0, S = P = 2400 VA, cosφ = 1. Mẹo: nhấn mạnh 3 đặc điểm đi cùng nhau của cộng hưởng điện áp là Z cực tiểu, I cực đại, cosφ = 1.\n\n' +
      '06:51–11:01 (Bài 2 — Xác định R, L của cuộn dây): Đo DC được U = 15 V, I = 0,6 A; đo AC 50 Hz được U = 200 V, I = 4 A.\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Ở chế độ DC xác lập, dòng điện không đổi nên di/dt = 0 ⇒ u_L = L·di/dt = 0 (cuộn cảm không gây sụt áp DC, chỉ còn điện trở thuần R của dây quấn). Muốn tìm L phải cấp nguồn AC biến thiên để xuất hiện cảm kháng X_L. Mẹo: điện cảm L chỉ "thể hiện" khi dòng biến thiên theo thời gian.\n' +
      '- Lệnh 2 (Vận dụng 3đ): R = U_DC/I_DC = 15/0,6 = 25 Ω; Z = U_AC/I_AC = 200/4 = 50 Ω; X_L = √(Z² - R²) = √(2500 - 625) = 43,3 Ω; L = X_L/ω = 43,3/314 = 0,138 H. Mẹo: nhớ quy trình DC cho R, AC cho Z, Pythagoras suy ra X_L rồi ra L.\n' +
      '- Lệnh 3 (Vận dụng cao 3đ): Tăng tần số lên f\' = 100 Hz (giữ U = 200 V): X_L\' = 2π·f\'·L = 86,7 Ω; Z\' = √(25² + 86,7²) = 90,2 Ω; I\' = 200/90,2 = 2,22 A; cosφ\' = 25/90,2 = 0,277. Nhận xét: f tăng ⇒ X_L tăng tỉ lệ thuận ⇒ Z tăng ⇒ I giảm mạnh và cosφ giảm (tính cảm kháng thể hiện rõ rệt hơn). Mẹo: không được bỏ qua câu nhận xét xu hướng theo tần số.\n\n' +
      '11:02–15:22 (Bài 3 — Mạch R-L-C song song): Cho U = 100 V (50 Hz), R = 50 Ω, X_L = 25 Ω, X_C = 50 Ω.\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Các nhánh mắc song song nên chung điện áp U ⇒ cộng véctơ dòng nhánh İ = İ_R + İ_L + İ_C. Vì I_L chậm pha sau U góc 90° còn I_C sớm pha hơn U góc 90° (hai dòng ngược pha nhau 180°) nên trừ đại số phần phản kháng: I = √(I_R² + (I_L - I_C)²). Mẹo: giải thích rõ lý do I_L và I_C ngược pha 180° do cảm kháng và dung kháng đối lập về năng lượng.\n' +
      '- Lệnh 2 (Vận dụng 3đ): I_R = U/R = 2 A; I_L = U/X_L = 4 A; I_C = U/X_C = 2 A; I = √(2² + (4 - 2)²) = 2,83 A; φ = arctg((I_L - I_C)/I_R) = arctg(1) = 45° > 0 ⇒ dòng tổng chậm sau áp 45° ⇒ mạch có tính cảm. Mẹo: dấu φ > 0 vẫn là tính cảm, nhưng trong mạch song song dùng (I_L - I_C)/I_R, ngược với (X_L - X_C)/R trong nối tiếp; khi X_C > X_L ở mạch song song thì I_L > I_C nên mạch lại mang tính cảm!\n' +
      '- Lệnh 3 (Vận dụng cao 3đ): Cộng hưởng dòng xảy ra khi I_L = I_C ⇒ X_C\' = X_L = 25 Ω ⇒ C\' = 1/(ω·X_C\') = 1/(314·25) = 127,4 μF. Khi đó I = I_R = 2 A (cực tiểu), φ = 0. Nhận xét: dòng tổng nhỏ nhất, mạch tương đương thuần trở, dòng I_L và I_C triệt tiêu nhau trên đường dây chính (chỉ trao đổi năng lượng nội bộ giữa hai nhánh L và C). Mẹo: phân biệt cộng hưởng dòng (song song → I cực tiểu) với cộng hưởng áp (nối tiếp → I cực đại).\n\n' +
      '15:23–19:41 (Bài 4 — Nâng cao hệ số công suất cho hai tải song song): Cho U = 220 V (50 Hz); Tải 1: P₁ = 3000 W, cosφ₁ = 0,75 (cảm); Tải 2: Q₂ = 2000 VAr, cosφ₂ = 0,6 (cảm).\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Nâng cosφ giúp tăng khả năng khai thác công suất tác dụng của nguồn/máy biến áp (P_đm = S_đm·cosφ), giảm dòng điện trên đường dây I = P/(U·cosφ) ⇒ giảm tiết diện dây dẫn (tiết kiệm chi phí đầu tư đồng/nhôm), giảm tổn hao công suất và sụt áp trên đường dây. Biện pháp kỹ thuật: mắc tụ bù song song với tải để phát công suất phản kháng Q tại chỗ. Mẹo: luôn liên hệ tới tiết diện dây dẫn và chi phí đầu tư.\n' +
      '- Lệnh 2 (Vận dụng 3đ): Tải 1: sinφ₁ = 0,661, I₁ = P₁/(U·cosφ₁) = 18,18 A, Q₁ = U·I₁·sinφ₁ = 2642 VAr. Tải 2: tgφ₂ = 1,333, P₂ = Q₂/tgφ₂ = 1500 W, I₂ = Q₂/(U·sinφ₂) = 11,36 A. Cộng đại số hai tải: P = P₁ + P₂ = 4500 W; Q = Q₁ + Q₂ = 4642 VAr; S = √(P² + Q²) = 6465 VA; cosφ = P/S = 0,696. Mẹo: cộng đại số P và Q đơn giản và ít sai sót hơn cộng dòng điện phức.\n' +
      '- Lệnh 3 (Vận dụng cao 3đ — Quy trình 5 bước bù Q): Nâng lên cosφ_new = 0,95 ⇒ sinφ_new = 0,312, tgφ_new = 0,329; Q_new = P·tgφ_new = 1480 VAr; Q_C = Q_new - Q = -3162 VAr; X_C = U²/|Q_C| = 15,31 Ω; C = 1/(ω·X_C) = 208 μF; S_new = √(4500² + 1480²) = 4737 VA ⇒ I_sau bù = 4737/220 = 21,53 A so với I_trước bù = 6465/220 = 29,4 A (giảm ~26,8%). Mẹo: chốt câu trả lời bằng con số phần trăm giảm dòng điện thực tế.\n\n' +
      '19:42–23:39 (Bài 5 — Biểu diễn phức và hiện tượng cộng hưởng): Cho U̇ = 100∠45° V, İ = 5∠-15° A.\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Giá trị tức thời có biên độ bằng trị hiệu dụng nhân √2: u(t) = 100√2·sin(ωt + 45°) V, i(t) = 5√2·sin(ωt - 15°) A; tổng trở phức Z = U̇/İ. Mẹo: phân biệt rạch ròi U̇, İ trong Z = U̇/İ là trị hiệu dụng phức, còn biểu thức tức thời bắt buộc nhân √2.\n' +
      '- Lệnh 2 (Vận dụng 3đ): Z = 100∠45° / 5∠-15° = 20∠60° = 20·cos60° + j20·sin60° = 10 + j17,32 Ω ⇒ R = 10 Ω, X_L = 17,32 Ω; góc lệch pha φ = 60° ⇒ P = U·I·cosφ = 250 W, Q = U·I·sinφ = 433 VAr, S = U·I = 500 VA. Mẹo: luyện thuần thục phép đổi dạng cực sang dạng đại số.\n' +
      '- Lệnh 3 (Vận dụng cao 3đ): Mắc nối tiếp tụ có X_C = X_L = 17,32 Ω ⇒ X = X_L - X_C = 0 ⇒ Z\' = R = 10 Ω; I\' = 100/10 = 10 A; P\' = U·I\' = 1000 W; cosφ = 1. Giải thích: xảy ra cộng hưởng điện áp — tổng trở nhỏ nhất, dòng điện lớn nhất, công suất tác dụng P đạt cực đại bằng S. Mẹo: với dạng bài thêm phần tử để cộng hưởng, luôn kiểm tra X_C có triệt tiêu đúng X_L hay không.\n\n' +
      '23:40–26:26 (Bài 6 — Đèn huỳnh quang và chấn lưu): Đèn có P = 36 W nối tiếp chấn lưu vào nguồn U = 220 V, f = 50 Hz; đo được I = 0,35 A, cosφ = 0,5.\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Sơ đồ tương đương gồm điện trở đèn R₁ mắc nối tiếp với cuộn chấn lưu (R₂, X₂) vào nguồn U. Chấn lưu có HAI chức năng bắt buộc phải nêu đủ: (1) hạn chế dòng điện qua đèn khi làm việc ổn định để tránh cháy đèn; (2) tạo xung điện áp cao khi ngắt mạch (tắc te mở) để mồi phóng điện ban đầu giúp đèn khởi động. Bản chất chấn lưu là cuộn cảm có tổn hao (R₂ nhỏ, X₂ lớn). Mẹo: nhiều sinh viên quên một trong hai chức năng và bị trừ điểm.\n' +
      '- Lệnh 2 (Vận dụng 3đ): Z = U/I = 220/0,35 = 628,6 Ω; R_total = Z·cosφ = 314,3 Ω; R₁ = P/I² = 36/0,35² = 293,9 Ω ⇒ R₂ = R_total - R₁ = 20,4 Ω; X₂ = √(Z² - R_total²) ≈ 544,3 Ω; U₁ = R₁·I = 102,9 V; U₂ = I·√(R₂² + X₂²) = 190,6 V. Mẹo: kiểm tra nhanh bằng cách cộng véctơ U̇₁ + U̇₂ ≈ 220 V, tuyệt đối KHÔNG cộng đại số 102,9 + 190,6.\n\n' +
      '[PHẦN 2 — 00:00–22:12]\n' +
      '00:00–03:27 (Bài 6 tiếp theo & Lệnh 3): Ôn lại tổng quan và giải chi tiết Lệnh 3 (Vận dụng cao 3đ) — Bù Q cho bộ đèn huỳnh quang – chấn lưu: Q = U·I·sinφ = 220·0,35·0,866 = 66,68 VAr; với cosφ\' = 0,9 (tgφ\' = 0,4843) và P = U·I·cosφ = 38,5 W ⇒ Q\' = P·tgφ\' = 18,65 VAr; Q_C = Q\' - Q = -48,03 VAr ⇒ X_C = U²/|Q_C| = 1007,7 Ω ⇒ C = 1/(ω·X_C) = 3,16 μF. Mẹo: dù là mạch đèn dân dụng, cách tính tụ bù hoàn toàn giống Bài 4 để kiểm tra tính linh hoạt áp dụng phương pháp vào tình huống mới.\n\n' +
      '03:28–07:27 (Bài 7 — Cộng hưởng và tính chọn lọc tần số): Cho R = 25 Ω, L = 0,2 H, U = 100 V, f biến thiên.\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Điều kiện cộng hưởng áp X_L = X_C (ωL = 1/(ωC)); khi đó Z = R cực tiểu, I = U/R cực đại, cosφ = 1. Ý nghĩa: mạch có tính chọn lọc tần số, ứng dụng trong mạch lọc và mạch cộng hưởng vô tuyến (dò đài radio). Mẹo: trả lời ngay lập tức như một định nghĩa cốt lõi.\n' +
      '- Lệnh 2 (Vận dụng 3đ): Tìm C để cộng hưởng ở f = 100 Hz: X_L = 2π·100·0,2 = 125,66 Ω; X_C = X_L ⇒ C = 1/(2πfX_L) = 12,67 μF; I_res = U/R = 100/25 = 4 A. Mẹo: nhớ công thức f₀ = 1/(2π√(LC)) để kiểm tra chéo C vừa tính.\n' +
      '- Lệnh 3 (Vận dụng cao 3đ): Tăng tần số lên f₂ = 150 Hz (U = 100 V): X_L2 = 2π·150·0,2 = 188,5 Ω; X_C2 = 1/(2π·150·12,67·10⁻⁶) = 83,77 Ω; X₂ = 104,7 Ω ⇒ Z₂ = √(25² + 104,7²) = 107,6 Ω ⇒ I₂ = 100/107,6 = 0,93 A. So sánh: từ 4 A giảm hơn 4 lần xuống 0,93 A dù tần số chỉ tăng 50% ⇒ minh chứng định lượng rõ rệt cho tính chọn lọc tần số.\n\n' +
      '07:28–11:44 (Bài 8 — Sức điện động cảm ứng trong cuộn dây quay): Cho N = 150 vòng, S = 40 cm², n = 1500 vòng/phút, B = 1,2 T.\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Từ thông Φ = B·S·cos(ωt + α); theo Faraday e = -N·dΦ/dt = N·B·S·ω·sin(ωt + α) = E_m·sin(ωt + α). Dấu trừ thể hiện định luật Lenz (sđđ cảm ứng chống lại biến thiên từ thông, phù hợp bảo toàn năng lượng). Mẹo: nhắc ý nghĩa định luật Lenz để thể hiện hiểu bản chất.\n' +
      '- Lệnh 2 (Vận dụng 3đ): ω = 2πn/60 = 157 rad/s; f = n/60 = 25 Hz; E_m = N·B·S·ω = 150·1,2·0,004·157 = 113 V; E = E_m/√2 = 79,9 V. Mẹo: nhớ đổi S = 40 cm² = 0,004 m² kẻo sai lệch 10.000 lần.\n' +
      '- Lệnh 3 (Vận dụng cao 3đ): Tăng tốc độ quay gấp đôi (n\' = 3000 v/ph): f\' = 50 Hz, ω\' = 314 rad/s; E_m\' = 226,1 V; E\' = 159,9 V. Nhận xét: E_m tỉ lệ thuận bậc 1 với n (và f), nên n tăng gấp đôi thì E_m và E tăng đúng gấp đôi.\n\n' +
      '11:45–16:10 (Bài 9 — Mạch phức hợp, tổng trở tương đương bằng số phức): Z₁ = 10 + j10 Ω, Z₂ = 20 Ω (thuần trở), Z₃ = -j20 Ω (thuần dung), Z₂ // Z₃.\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Z₂//Z₃ = (Z₂·Z₃)/(Z₂ + Z₃). Quy tắc: nhân/chia dùng dạng mũ (nhân/chia môđun, cộng/trừ góc); cộng/trừ dùng dạng đại số (cộng/trừ riêng phần thực, phần ảo).\n' +
      '- Lệnh 2 (Vận dụng 3đ): Z₂//Z₃ = (20·(-j20))/(20 - j20) = -j400/(20 - j20); nhân liên hợp mẫu số (20 + j20) được (8000 - j8000)/800 = 10 - j10 Ω ⇒ Z_tđ = (10 + j10) + (10 - j10) = 20 Ω (thuần trở). Mẹo: luyện thuần thục phép nhân liên hợp mẫu số.\n' +
      '- Lệnh 3 (Vận dụng cao 3đ): Đặt u = 100√2·sinωt V: vì Z_tđ thuần trở (X = 0) ⇒ I = 100/20 = 5 A (đồng pha u), P = U·I = 500 W (cosφ = 1), Q = 0. Giải thích: xuất hiện "cộng hưởng ẩn" trong mạch phức hợp — dù chứa nhánh dung Z₃ và không thấy điều kiện X_L = X_C tường minh, hai nhánh vẫn phối hợp triệt tiêu hoàn toàn thành phần kháng.\n\n' +
      '16:11–21:00 (Bài 10 — Truyền tải điện qua đường dây): R_d = 0,8 Ω, X_d = 2 Ω, U₂ = 220 V, I = 20 A, cosφ₂ = 0,85 (cảm).\n' +
      '- Lệnh 1 (Thông hiểu 2đ): Phương trình Kirchhoff 2 dạng phức: U̇₁ = U̇₂ + İ·(R_d + jX_d). ΔP = R_d·I² là tổn hao nhiệt trên dây; ΔQ = X_d·I² là công suất phản kháng duy trì từ trường quanh dây — cả hai làm giảm hiệu suất và gây sụt áp.\n' +
      '- Lệnh 2 (Vận dụng 3đ): Chọn U̇₂ = 220∠0° V (trục chuẩn); sinφ₂ = 0,527 ⇒ İ = 20∠-31,79° = 16,99 - j10,54 A; sụt áp phức İ·(R_d + jX_d) = 34,67 + j25,55 V ⇒ U̇₁ = 254,67 + j25,55 V ⇒ U₁ = 255,9 V. P₂ = 3740 W, ΔP = 320 W ⇒ P₁ = 4060 W; Q₂ = 2318 VAr, ΔQ = 800 VAr ⇒ Q₁ = 3118 VAr; S₁ = 5119 VA; η = P₂/P₁ = 92,1%.\n' +
      '- Lệnh 3 (Vận dụng cao 3đ): Đổi sang tải điện dung (cosφ₂ = 0,85, dòng vượt trước áp): İ = 16,99 + j10,54 A (đổi dấu phần ảo) ⇒ sụt áp phức = -7,49 + j42,41 V ⇒ U̇₁ = 212,51 + j42,41 V ⇒ U₁ = 216,7 V < 255,9 V. Giải thích: thành phần phản kháng dòng dung ngược chiều với X_d nên giảm sụt áp mạnh — cơ sở kỹ thuật của việc bù Q để vừa nâng cosφ vừa cải thiện điện áp cuối đường dây.\n\n' +
      '21:01–22:12 (Tổng kết — 6 bí quyết ôn thi vấn đáp phần Dòng điện sin): (1) Luôn vẽ tam giác tổng trở / đồ thị véctơ trước khi tính; (2) Thành thạo 4 phép toán số phức (cộng/trừ đại số, nhân/chia cực); (3) Phân biệt cộng hưởng áp (Z_min, I_max) vs cộng hưởng dòng (I_min, Z_max); (4) Luôn kiểm chứng chéo kết quả; (5) Luôn nêu nhận xét thực tế ở câu vận dụng cao; (6) Phân bổ thời gian hợp lý (Lệnh 1 gọn, tập trung Lệnh 2 & 3).',
    summary:
      'Trọn bộ hướng dẫn trả lời bài tập vấn đáp môn Kỹ thuật điện — chuyên đề Dòng điện sin (Phần 1 & 2, 48:38, đầy đủ Bài 1 đến Bài 10 + 6 bí quyết tổng kết): cấu trúc 3 mức độ (Thông hiểu 2đ · Vận dụng 3đ · Vận dụng cao 3đ) cho mạch R-L-C nối tiếp & song song, đo R-L, nâng cao cosφ & tụ bù, số phức, đèn huỳnh quang – chấn lưu, tính chọn lọc tần số, sđđ cảm ứng cuộn dây quay, cộng hưởng ẩn trong mạch phức hợp và truyền tải điện đường dây.',
    slideNotes: [
      {
        slideNumber: 'Slide 01',
        title: 'Hướng dẫn trả lời bài tập vấn đáp — Dòng điện sin (Bài 1–10)',
        keyPoints: [
          'Phạm vi ôn tập: 10 bài tập trọng tâm chuyên đề Dòng điện sin (clip Phần 1 trình bày chi tiết Bài 1 đến hết Bài 6 Lệnh 2).',
          'Mỗi bài gồm 3 mức độ tư duy: Thông hiểu (2đ) · Vận dụng (3đ) · Vận dụng cao (3đ), tổng 8 điểm/bài.',
          'Yêu cầu cốt lõi: thành thạo biểu diễn số phức, vẽ đồ thị véctơ và hiểu sâu bản chất cộng hưởng (áp vs dòng).',
        ],
        formulasOrTerms: ['Thông hiểu 2đ', 'Vận dụng 3đ', 'Vận dụng cao 3đ', 'Số phức & Đồ thị véctơ'],
        lecturerAddition:
          'Sinh viên nên tự giải trước trên giấy rồi mới đối chiếu từng bước hướng dẫn để hình thành phản xạ trả lời lưu loát khi giảng viên hỏi vặn.',
      },
      {
        slideNumber: 'Slide 02',
        title: 'Cấu trúc 3 mức độ tư duy & Cảnh báo lỗi sai kinh điển',
        keyPoints: [
          'Lệnh 1 (Thông hiểu · 2đ): Nêu quan hệ lý thuyết, tổng trở/tổng dẫn, quy tắc số phức tổng quát — chưa cần thay số, tập trung đúng bản chất vật lý.',
          'Lệnh 2 (Vận dụng · 3đ): Tính các đại lượng cụ thể X_L, X_C, Z, I, cosφ, P, Q, S và kết luận tính chất mạch.',
          'Lệnh 3 (Vận dụng cao · 3đ): Biện luận cộng hưởng, khảo sát khi thông số thay đổi (tần số tăng, thêm phần tử, đổi tải), so sánh và nhận xét thực tế.',
        ],
        formulasOrTerms: ['Cộng hưởng áp vs Cộng hưởng dòng', 'Tính cảm vs Tính dung'],
        lecturerAddition:
          'Cảnh báo nhầm lẫn: phải phân biệt rạch ròi cộng hưởng điện áp (mạch nối tiếp) với cộng hưởng dòng điện (mạch song song), và dấu hiệu xét tính cảm/tính dung ngược chiều giữa nối tiếp và song song.',
      },
      {
        slideNumber: 'Bài 1 · Đề bài',
        title: 'Mạch R-L-C mắc nối tiếp',
        keyPoints: [
          'Cho mạch R-L-C nối tiếp: R = 6 Ω, L = 31,8 mH, C = 212 μF.',
          'Nguồn xoay chiều hình sin: điện áp hiệu dụng U = 120 V, tần số f = 50 Hz.',
          'Thực hiện đủ 3 lệnh: (1) công thức X, Z và tam giác tổng trở; (2) tính thông số và tính chất mạch; (3) điều kiện và đại lượng khi cộng hưởng.',
        ],
        formulasOrTerms: ['R = 6 Ω', 'L = 31,8 mH', 'C = 212 μF', 'U = 120 V, f = 50 Hz'],
        lecturerAddition:
          'Đây là bài chuẩn mở đầu để kiểm tra phản xạ đổi đơn vị (mH → H, μF → F) và dấu của điện kháng X.',
      },
      {
        slideNumber: 'Bài 1 · Lệnh 1',
        title: 'Bài 1 — Thông hiểu (2đ): Quan hệ X, Z và Tam giác tổng trở',
        keyPoints: [
          'Điện kháng tổng: X = X_L - X_C vì cảm kháng và dung kháng tạo góc lệch pha ngược nhau (+90° và -90°) nên trừ đại số.',
          'Tổng trở: Z = √(R² + X²) theo định lý Pythagoras trên tam giác tổng trở.',
          'Tam giác tổng trở là tam giác vuông có hai cạnh góc vuông là R (kề) và X (đối), cạnh huyền Z, góc pha tgφ = X/R.',
        ],
        formulasOrTerms: ['X = X_L - X_C', 'Z = √(R² + X²)', 'tgφ = X/R'],
        lecturerAddition:
          'Mẹo ghi điểm: khi trả lời vấn đáp Lệnh 1, luôn chủ động vẽ ngay tam giác tổng trở lên bảng trước khi giải thích.',
      },
      {
        slideNumber: 'Bài 1 · Lệnh 2',
        title: 'Bài 1 — Vận dụng (3đ): Tính Z, I, cosφ và tính chất mạch',
        keyPoints: [
          'X_L = ωL = 2π·50·0,0318 = 10 Ω; X_C = 1/(ωC) = 1/(2π·50·212·10⁻⁶) = 15 Ω.',
          'X = X_L - X_C = 10 - 15 = -5 Ω ⇒ Z = √(6² + (-5)²) = 7,81 Ω; I = U/Z = 120/7,81 = 15,36 A.',
          'cosφ = R/Z = 6/7,81 = 0,768. Vì X_C > X_L (X < 0, φ < 0) nên mạch có tính điện dung.',
        ],
        formulasOrTerms: ['X_L = 10 Ω', 'X_C = 15 Ω', 'Z = 7,81 Ω', 'I = 15,36 A', 'cosφ = 0,768 (dung)'],
        lecturerAddition:
          'Mẹo tránh mất điểm: luôn xét dấu của X để kết luận mạch có tính cảm hay tính dung, tuyệt đối không dừng lại ở việc đọc con số.',
      },
      {
        slideNumber: 'Bài 1 · Lệnh 3',
        title: 'Bài 1 — Vận dụng cao (3đ): Cộng hưởng điện áp tại f₀',
        keyPoints: [
          'Tần số cộng hưởng: f₀ = 1/(2π√(LC)) = 61,3 Hz.',
          'Tại f₀: X_L = X_C ⇒ X = 0 ⇒ Z = R = 6 Ω (cực tiểu) và I_res = U/R = 120/6 = 20 A (cực đại).',
          'Công suất khi cộng hưởng: P = R·I² = 2400 W, Q = 0 VAr, S = P = 2400 VA, cosφ = 1.',
        ],
        formulasOrTerms: ['f₀ = 1/(2π√(LC)) = 61,3 Hz', 'Z_min = R = 6 Ω', 'I_max = 20 A', 'cosφ = 1, Q = 0'],
        lecturerAddition:
          'Mẹo trả lời gọn và đủ ý: luôn nhấn mạnh bộ 3 đặc điểm đi cùng nhau của cộng hưởng điện áp là Z cực tiểu, I cực đại và cosφ = 1.',
      },
      {
        slideNumber: 'Bài 2 · Đề bài',
        title: 'Xác định thông số R, L của cuộn dây thực tế',
        keyPoints: [
          'Thí nghiệm 1 (DC): U_DC = 15 V, dòng xác lập I_DC = 0,6 A.',
          'Thí nghiệm 2 (AC, f = 50 Hz): U_AC = 200 V, dòng hiệu dụng I_AC = 4 A.',
          'Yêu cầu: giải thích nguyên lý đo DC/AC, tính R, L của cuộn dây và khảo sát khi tăng tần số lên f\' = 100 Hz.',
        ],
        formulasOrTerms: ['DC: 15 V – 0,6 A', 'AC 50 Hz: 200 V – 4 A', 'f\' = 100 Hz'],
        lecturerAddition:
          'Bài toán mô phỏng thực nghiệm xác định tham số cuộn dây có lõi thép hoặc dây quấn có điện trở thuần.',
      },
      {
        slideNumber: 'Bài 2 · Lệnh 1',
        title: 'Bài 2 — Thông hiểu (2đ): Vì sao DC chỉ tìm được R mà không tìm được L?',
        keyPoints: [
          'Cuộn dây thực tế gồm điện trở thuần dây quấn R mắc nối tiếp với điện cảm L.',
          'Ở chế độ một chiều (DC) xác lập, dòng điện không đổi theo thời gian nên di/dt = 0 ⇒ u_L = L·(di/dt) = 0.',
          'Cuộn cảm không gây sụt áp với dòng DC (coi như nối tắt lý tưởng), nên phép đo DC chỉ phản ánh điện trở thuần R; muốn tìm L phải dùng nguồn AC biến thiên.',
        ],
        formulasOrTerms: ['di/dt = 0 ⇒ u_L = 0', 'L chỉ tác dụng khi dòng biến thiên'],
        lecturerAddition:
          'Mẹo ghi nhớ cốt lõi: điện cảm L chỉ "thể hiện" sự tồn tại khi dòng điện biến thiên theo thời gian.',
      },
      {
        slideNumber: 'Bài 2 · Lệnh 2',
        title: 'Bài 2 — Vận dụng (3đ): Tính R, Z, X_L và độ tự cảm L',
        keyPoints: [
          'Từ thí nghiệm DC: R = U_DC / I_DC = 15 / 0,6 = 25 Ω.',
          'Từ thí nghiệm AC: Z = U_AC / I_AC = 200 / 4 = 50 Ω.',
          'Từ tam giác tổng trở: X_L = √(Z² - R²) = √(50² - 25²) = 43,3 Ω ⇒ L = X_L / ω = 43,3 / (2π·50) = 0,138 H.',
        ],
        formulasOrTerms: ['R = 25 Ω', 'Z = 50 Ω', 'X_L = 43,3 Ω', 'L = 0,138 H'],
        lecturerAddition:
          'Mẹo hệ thống hóa quy trình 3 bước: DC cho R → AC cho Z → Pythagoras suy ra X_L rồi chia ω ra L.',
      },
      {
        slideNumber: 'Bài 2 · Lệnh 3',
        title: 'Bài 2 — Vận dụng cao (3đ): Khảo sát khi tăng tần số f\' = 100 Hz',
        keyPoints: [
          'Giữ nguyên U = 200 V, tăng gấp đôi tần số lên f\' = 100 Hz: X_L\' = 2π·f\'·L = 86,7 Ω (tăng gấp đôi).',
          'Tổng trở mới: Z\' = √(25² + 86,7²) = 90,2 Ω ⇒ I\' = 200 / 90,2 = 2,22 A.',
          'Hệ số công suất mới: cosφ\' = R / Z\' = 25 / 90,2 = 0,277. Nhận xét: f tăng ⇒ X_L tăng tỉ lệ thuận ⇒ Z tăng ⇒ dòng điện giảm mạnh và cosφ giảm sâu (tính cảm kháng lấn át).',
        ],
        formulasOrTerms: ['X_L\' = 86,7 Ω', 'Z\' = 90,2 Ω', 'I\' = 2,22 A', 'cosφ\' = 0,277'],
        lecturerAddition:
          'Lưu ý cực kỳ quan trọng: tuyệt đối không được bỏ qua câu nhận xét xu hướng biến thiên khi tần số tăng.',
      },
      {
        slideNumber: 'Bài 3 · Đề bài',
        title: 'Mạch R-L-C mắc song song',
        keyPoints: [
          'Ba nhánh R, L, C mắc song song vào nguồn sin có U = 100 V, f = 50 Hz.',
          'Thông số các nhánh: R = 50 Ω, X_L = 25 Ω, X_C = 50 Ω.',
          'Yêu cầu: thiết lập công thức cộng dòng nhánh, tính I và φ, và điều kiện cộng hưởng dòng.',
        ],
        formulasOrTerms: ['U = 100 V', 'R = 50 Ω', 'X_L = 25 Ω', 'X_C = 50 Ω'],
        lecturerAddition:
          'Bài trọng tâm để đối chiếu sự khác biệt giữa mạch song song và mạch nối tiếp trong Bài 1.',
      },
      {
        slideNumber: 'Bài 3 · Lệnh 1',
        title: 'Bài 3 — Thông hiểu (2đ): Quan hệ dòng nhánh và công thức tổng dòng I',
        keyPoints: [
          'Các nhánh mắc song song nên chung một điện áp U làm gốc pha ⇒ áp dụng định luật Kirchhoff 1 dạng véctơ: İ = İ_R + İ_L + İ_C.',
          'I_R cùng pha với U; I_L chậm pha sau U góc 90°; I_C sớm pha hơn U góc 90°.',
          'Vì I_L và I_C ngược pha nhau 180° nên trừ đại số phần phản kháng: I = √(I_R² + (I_L - I_C)²).',
        ],
        formulasOrTerms: ['İ = İ_R + İ_L + İ_C', 'I = √(I_R² + (I_L - I_C)²)'],
        lecturerAddition:
          'Mẹo ghi điểm: giải thích thật rõ lý do I_L và I_C ngược pha 180° là do cảm kháng và dung kháng đối lập nhau về trao đổi năng lượng.',
      },
      {
        slideNumber: 'Bài 3 · Lệnh 2',
        title: 'Bài 3 — Vận dụng (3đ): Tính I_R, I_L, I_C, I và xét tính chất mạch',
        keyPoints: [
          'Dòng điện các nhánh: I_R = U/R = 100/50 = 2 A; I_L = U/X_L = 100/25 = 4 A; I_C = U/X_C = 100/50 = 2 A.',
          'Dòng điện tổng: I = √(2² + (4 - 2)²) = √8 = 2,83 A.',
          'Góc lệch pha: φ = arctg((I_L - I_C)/I_R) = arctg(2/2) = 45° > 0 ⇒ dòng tổng chậm sau áp 45° ⇒ mạch có tính cảm.',
        ],
        formulasOrTerms: ['I_R = 2 A', 'I_L = 4 A', 'I_C = 2 A', 'I = 2,83 A', 'φ = 45° (cảm)'],
        lecturerAddition:
          'Cạm bẫy hay gặp: ở mạch song song dùng (I_L - I_C)/I_R (ngược với X_L - X_C ở nối tiếp). Ở đây X_C = 50 > X_L = 25, nhưng vì mắc song song nên I_L = 4 A > I_C = 2 A, mạch lại mang tính CẢM!',
      },
      {
        slideNumber: 'Bài 3 · Lệnh 3',
        title: 'Bài 3 — Vận dụng cao (3đ): Cộng hưởng dòng điện trong mạch song song',
        keyPoints: [
          'Điều kiện cộng hưởng dòng: I_L = I_C ⇒ X_C\' = X_L = 25 Ω ⇒ C\' = 1/(ω·X_C\') = 1/(314·25) = 127,4 μF.',
          'Khi cộng hưởng dòng: I = I_R = 2 A (đạt giá trị CỰC TIỂU), φ = 0, cosφ = 1.',
          'Bản chất: mạch tương đương thuần trở đối với nguồn; I_L và I_C triệt tiêu nhau trên đường dây chính, chỉ trao đổi năng lượng nội bộ giữa nhánh L và C.',
        ],
        formulasOrTerms: ['I_L = I_C ⇒ X_C\' = X_L', 'C\' = 127,4 μF', 'I_min = I_R = 2 A'],
        lecturerAddition:
          'Mẹo phân biệt tối quan trọng: cộng hưởng dòng (song song) cho dòng tổng CỰC TIỂU, trái ngược hoàn toàn với cộng hưởng áp (nối tiếp) cho dòng CỰC ĐẠI.',
      },
      {
        slideNumber: 'Bài 4 · Đề bài',
        title: 'Nâng cao hệ số công suất cho hai tải mắc song song',
        keyPoints: [
          'Hai tải mắc song song vào nguồn U = 220 V, f = 50 Hz.',
          'Tải 1 (tính cảm): P₁ = 3000 W, cosφ₁ = 0,75.',
          'Tải 2 (tính cảm): Q₂ = 2000 VAr, cosφ₂ = 0,6.',
        ],
        formulasOrTerms: ['U = 220 V', 'Tải 1: 3000 W, 0,75', 'Tải 2: 2000 VAr, 0,6'],
        lecturerAddition:
          'Dạng bài gắn chặt với thực tế công nghiệp (nhà xưởng, trạm biến áp) và gần như chắc chắn có câu hỏi mở rộng về tụ bù.',
      },
      {
        slideNumber: 'Bài 4 · Lệnh 1',
        title: 'Bài 4 — Thông hiểu (2đ): Ý nghĩa nâng cao cosφ & Biện pháp tụ bù',
        keyPoints: [
          'Tăng khả năng khai thác công suất tác dụng của nguồn phát và máy biến áp (P_đm = S_đm·cosφ).',
          'Giảm dòng điện trên đường dây I = P/(U·cosφ) ⇒ giảm tiết diện dây dẫn (tiết kiệm chi phí đầu tư), giảm tổn hao ΔP = I²R_dây và giảm sụt áp ΔU.',
          'Biện pháp phổ biến: mắc tụ bù song song với tải để phát công suất phản kháng Q tại chỗ, tránh truyền tải Q đi xa.',
        ],
        formulasOrTerms: ['P_đm = S_đm·cosφ', 'I = P/(U·cosφ)', 'Mắc tụ bù song song'],
        lecturerAddition:
          'Mẹo trả lời ấn tượng: luôn liên hệ việc giảm dòng điện tới giảm tiết diện dây dẫn và tiết kiệm chi phí đầu tư đường dây.',
      },
      {
        slideNumber: 'Bài 4 · Lệnh 2',
        title: 'Bài 4 — Vận dụng (3đ): Cộng công suất P, Q và tính S, cosφ tổng',
        keyPoints: [
          'Tải 1: sinφ₁ = √(1 - 0,75²) = 0,661; I₁ = 3000/(220·0,75) = 18,18 A; Q₁ = U·I₁·sinφ₁ = 2642 VAr (hoặc P₁·tgφ₁).',
          'Tải 2: cosφ₂ = 0,6 ⇒ sinφ₂ = 0,8, tgφ₂ = 1,333; P₂ = Q₂/tgφ₂ = 1500 W; I₂ = Q₂/(U·sinφ₂) = 11,36 A.',
          'Cộng đại số (cùng tính cảm): P = 3000 + 1500 = 4500 W; Q = 2642 + 2000 = 4642 VAr; S = √(4500² + 4642²) = 6465 VA; cosφ = P/S = 0,696.',
        ],
        formulasOrTerms: ['P = 4500 W', 'Q = 4642 VAr', 'S = 6465 VA', 'cosφ = 0,696'],
        lecturerAddition:
          'Mẹo tính nhanh: cộng đại số P và Q (phương pháp cân bằng công suất) đơn giản và ít sai số hơn rất nhiều so với việc cộng dòng điện phức.',
      },
      {
        slideNumber: 'Bài 4 · Lệnh 3',
        title: 'Bài 4 — Vận dụng cao (3đ): Quy trình 5 bước bù Q lên cosφ = 0,95',
        keyPoints: [
          'Bước 1–2: Với cosφ_new = 0,95 ⇒ sinφ_new = 0,312, tgφ_new = 0,329 ⇒ Q_new = P·tgφ_new = 4500·0,329 = 1480 VAr.',
          'Bước 3–4: Công suất phản kháng tụ bù phát: Q_C = Q_new - Q = 1480 - 4642 = -3162 VAr ⇒ X_C = U²/|Q_C| = 220²/3162 = 15,31 Ω.',
          'Bước 5: C = 1/(ω·X_C) = 208 μF. S_new = √(4500² + 1480²) = 4737 VA ⇒ I_sau bù = 4737/220 = 21,53 A (giảm ~26,8% so với 29,4 A trước bù).',
        ],
        formulasOrTerms: ['Q_new = 1480 VAr', '|Q_C| = 3162 VAr', 'C = 208 μF', 'I giảm từ 29,4 A → 21,53 A (-26,8%)'],
        lecturerAddition:
          'Mẹo chốt bài cực mạnh: luôn tính ra con số phần trăm giảm dòng điện thực tế (~26,8%) để chứng minh hiệu quả của việc bù.',
      },
      {
        slideNumber: 'Bài 5 · Đề bài',
        title: 'Biểu diễn phức và hiện tượng cộng hưởng',
        keyPoints: [
          'Cho điện áp phức hiệu dụng U̇ = 100∠45° V và dòng điện phức hiệu dụng İ = 5∠-15° A (tần số góc ω).',
          'Yêu cầu: viết biểu thức tức thời u(t), i(t), tìm R, X_L, công suất P, Q, S và khảo sát khi ghép nối tiếp tụ để cộng hưởng.',
        ],
        formulasOrTerms: ['U̇ = 100∠45° V', 'İ = 5∠-15° A'],
        lecturerAddition:
          'Kiểm tra kỹ năng chuyển đổi qua lại giữa dạng số phức (cực ↔ đại số) và dạng hàm thời gian sin(ωt + ψ).',
      },
      {
        slideNumber: 'Bài 5 · Lệnh 1',
        title: 'Bài 5 — Thông hiểu (2đ): Biểu thức tức thời và Tổng trở phức',
        keyPoints: [
          'Biên độ cực đại bằng trị hiệu dụng nhân √2: u(t) = 100√2·sin(ωt + 45°) V; i(t) = 5√2·sin(ωt - 15°) A.',
          'Tổng trở phức được xác định theo định luật Ohm dạng phức: Z = U̇ / İ = R + jX.',
        ],
        formulasOrTerms: ['U_m = U√2', 'Z = U̇ / İ'],
        lecturerAddition:
          'Mẹo tránh bẫy: phải phân biệt rạch ròi U̇, İ trong Z = U̇/İ là trị hiệu dụng phức; khi viết biểu thức tức thời bắt buộc phải nhân thêm √2.',
      },
      {
        slideNumber: 'Bài 5 · Lệnh 2',
        title: 'Bài 5 — Vận dụng (3đ): Tính Z, R, X_L và P, Q, S',
        keyPoints: [
          'Z = 100∠45° / 5∠-15° = 20∠(45° - (-15°)) = 20∠60° Ω.',
          'Chuyển sang dạng đại số: Z = 20·cos60° + j20·sin60° = 10 + j17,32 Ω ⇒ R = 10 Ω, X_L = 17,32 Ω.',
          'φ = 60° ⇒ P = U·I·cos60° = 100·5·0,5 = 250 W; Q = U·I·sin60° = 433 VAr; S = U·I = 500 VA.',
        ],
        formulasOrTerms: ['Z = 20∠60° = 10 + j17,32 Ω', 'P = 250 W', 'Q = 433 VAr', 'S = 500 VA'],
        lecturerAddition:
          'Mẹo thực hành: luyện thật nhuyễn thao tác chia số phức dạng cực (chia môđun, trừ góc) và chuyển từ dạng cực sang đại số.',
      },
      {
        slideNumber: 'Bài 5 · Lệnh 3',
        title: 'Bài 5 — Vận dụng cao (3đ): Mắc nối tiếp tụ X_C = X_L để cộng hưởng',
        keyPoints: [
          'Mắc thêm nối tiếp tụ điện có X_C = X_L = 17,32 Ω ⇒ X = X_L - X_C = 0 ⇒ tổng trở mới Z\' = R = 10 Ω.',
          'Dòng điện mới: I\' = U / Z\' = 100 / 10 = 10 A (tăng gấp đôi từ 5 A lên 10 A).',
          'Công suất mới: P\' = U·I\' = 1000 W (gấp 4 lần P cũ), Q\' = 0, cosφ\' = 1.',
        ],
        formulasOrTerms: ['X_C = X_L = 17,32 Ω', 'Z\' = R = 10 Ω', 'I\' = 10 A', 'P\' = 1000 W'],
        lecturerAddition:
          'Mẹo kiểm tra: với mọi dạng bài "thêm phần tử nối tiếp để đạt cộng hưởng", luôn đối chiếu xem phần tử mới có triệt tiêu đúng phần kháng cũ hay không.',
      },
      {
        slideNumber: 'Bài 6 · Đề bài',
        title: 'Đèn huỳnh quang và chấn lưu (Bài 6)',
        keyPoints: [
          'Bóng đèn huỳnh quang công suất P = 36 W mắc nối tiếp với chấn lưu vào nguồn U = 220 V, f = 50 Hz.',
          'Đo dòng điện làm việc ổn định I = 0,35 A và hệ số công suất toàn bộ mạch cosφ = 0,5.',
          'Lưu ý: clip Phần 1 giải chi tiết Lệnh 1 và Lệnh 2; đề Lệnh 3 (tính Q và tụ bù C lên cosφ = 0,9) đã xuất hiện trên slide.',
        ],
        formulasOrTerms: ['P_đèn = 36 W', 'U = 220 V, f = 50 Hz', 'I = 0,35 A, cosφ = 0,5'],
        lecturerAddition:
          'Mô hình bài toán thực tế kiểm tra đồng thời hiểu biết thiết bị điện (chấn lưu) và kỹ năng giải mạch nối tiếp có tổn hao.',
      },
      {
        slideNumber: 'Bài 6 · Lệnh 1',
        title: 'Bài 6 — Thông hiểu (2đ): Sơ đồ tương đương & 2 vai trò chấn lưu',
        keyPoints: [
          'Sơ đồ tương đương: bóng đèn coi là điện trở thuần R₁ mắc nối tiếp với cuộn chấn lưu có tổn hao (R₂, X₂) vào nguồn U.',
          'Vai trò 1: Hạn chế dòng điện qua bóng đèn khi làm việc ổn định để tránh quá dòng làm cháy đèn.',
          'Vai trò 2: Tạo xung điện áp cao (nhờ tự cảm L·di/dt khi tắc te ngắt mạch) để mồi phóng điện ban đầu giúp đèn khởi động.',
        ],
        formulasOrTerms: ['Đèn: R₁', 'Chấn lưu: R₂ + jX₂', '2 vai trò: Hạn chế dòng + Tạo xung mồi'],
        lecturerAddition:
          'Cảnh báo mất điểm: rất nhiều sinh viên chỉ nhớ vai trò hạn chế dòng mà quên mất vai trò tạo xung áp cao mồi phóng điện ban đầu nên bị trừ điểm Lệnh 1.',
      },
      {
        slideNumber: 'Bài 6 · Lệnh 2',
        title: 'Bài 6 — Vận dụng (3đ): Tính R₁, R₂, X₂, U₁, U₂ và kiểm chứng véctơ',
        keyPoints: [
          'Z = U/I = 220/0,35 = 628,6 Ω; R_total = Z·cosφ = 628,6·0,5 = 314,3 Ω.',
          'R₁ = P/I² = 36/0,35² = 293,9 Ω ⇒ điện trở cuộn chấn lưu R₂ = R_total - R₁ = 314,3 - 293,9 = 20,4 Ω.',
          'X₂ = √(Z² - R_total²) = 544,3 Ω; U₁ = R₁·I = 102,9 V; U₂ = I·√(R₂² + X₂²) = 190,6 V.',
        ],
        formulasOrTerms: ['R₁ = 293,9 Ω', 'R₂ = 20,4 Ω', 'X₂ = 544,3 Ω', 'U₁ = 102,9 V', 'U₂ = 190,6 V'],
        lecturerAddition:
          'Mẹo tự kiểm tra ngay lúc thi: tổng đại số 102,9 + 190,6 = 293,5 V > 220 V là hoàn toàn bình thường vì phải cộng véctơ U̇₁ + U̇₂ = U̇ (trên trục thực và ảo cho ≈ 220 V), tuyệt đối KHÔNG cộng đại số!',
      },
      {
        slideNumber: 'Bài 6 · Lệnh 3',
        title: 'Bài 6 — Vận dụng cao (3đ): Tính Q và tụ bù C lên cosφ = 0,9',
        keyPoints: [
          'Bước 1: Q = U·I·sinφ = 220·0,35·0,866 = 66,68 VAr (từ cosφ = 0,5 suy ra sinφ = 0,866).',
          'Bước 2–3: Cần cosφ\' = 0,9 ⇒ tgφ\' = 0,4843; P = U·I·cosφ = 38,5 W ⇒ Q\' = P·tgφ\' = 18,65 VAr; Q_C = Q\' - Q = -48,03 VAr.',
          'Bước 4: X_C = U²/|Q_C| = 1007,7 Ω ⇒ C = 1/(ω·X_C) = 3,16 μF.',
        ],
        formulasOrTerms: ['Q_C = Q\' - Q', 'X_C = U²/|Q_C|', 'C = 1/(ω·X_C) = 3,16 μF'],
        lecturerAddition:
          'Mẹo khi vấn đáp: dù là mạch đèn dân dụng, cách tính tụ bù hoàn toàn giống bài toán bù công suất phản kháng ở Bài 4 — hãy áp dụng lại đúng quy trình 5 bước quen thuộc (lưu ý dùng P = 38,5 W của toàn mạch chứ không phải 36 W).',
      },
      {
        slideNumber: 'Bài 7 · Đề bài',
        title: 'Cộng hưởng và tính chọn lọc tần số',
        keyPoints: [
          'Cho mạch R-L-C mắc nối tiếp với R = 25 Ω, L = 0,2 H, nguồn xoay chiều U = 100 V, tần số f biến thiên.',
          'Ba lệnh: (1) Điều kiện cộng hưởng điện áp và ý nghĩa; (2) Tính C để cộng hưởng ở f = 100 Hz và dòng cộng hưởng; (3) Tăng lên f₂ = 150 Hz, tính lại X_L, X_C, Z, I₂ và nhận xét tính chọn lọc tần số.',
        ],
        formulasOrTerms: ['R = 25 Ω', 'L = 0,2 H', 'U = 100 V, f biến thiên'],
        lecturerAddition:
          'Bài tập khai thác sâu hơn hiện tượng cộng hưởng ở Bài 1 theo góc nhìn ứng dụng làm mạch lọc và dò đài vô tuyến.',
      },
      {
        slideNumber: 'Bài 7 · Lệnh 1',
        title: 'Bài 7 — Thông hiểu (2đ): Điều kiện cộng hưởng áp & Ý nghĩa chọn lọc tần số',
        keyPoints: [
          'Điều kiện cộng hưởng: X_L = X_C (hay ωL = 1/(ωC)).',
          'Khi đó tổng trở Z = R đạt giá trị nhỏ nhất, dòng điện I = U/R đạt cực đại và cosφ = 1.',
          'Ý nghĩa ứng dụng: mạch cộng hưởng có tính chọn lọc tần số (chỉ cho tín hiệu gần f₀ đi qua mạnh, suy giảm các tần số khác), ứng dụng trong mạch lọc và mạch cộng hưởng vô tuyến.',
        ],
        formulasOrTerms: ['X_L = X_C', 'Z = R (min), I = U/R (max)', 'Tính chọn lọc tần số'],
        lecturerAddition:
          'Mẹo khi vấn đáp: đây là câu lý thuyết nền tảng nên cần trả lời dứt khoát ngay lập tức, học thuộc như một định nghĩa cốt lõi.',
      },
      {
        slideNumber: 'Bài 7 · Lệnh 2',
        title: 'Bài 7 — Vận dụng (3đ): Thiết kế tụ C để cộng hưởng tại f = 100 Hz',
        keyPoints: [
          'Tính cảm kháng tại f = 100 Hz: X_L = 2πfL = 2π·100·0,2 = 125,66 Ω.',
          'Từ điều kiện cộng hưởng X_C = X_L ⇒ C = 1/(2πfX_L) = 12,67 μF.',
          'Dòng điện lúc cộng hưởng: I_res = U/R = 100/25 = 4 A.',
        ],
        formulasOrTerms: ['X_L = 125,66 Ω', 'C = 12,67 μF', 'I_res = 4 A'],
        lecturerAddition:
          'Mẹo kiểm chứng nhanh: ghi nhớ công thức f₀ = 1/(2π√(LC)) để kiểm tra chéo giá trị C vừa tìm — hai cách tính phải khớp nhau hoàn toàn.',
      },
      {
        slideNumber: 'Bài 7 · Lệnh 3',
        title: 'Bài 7 — Vận dụng cao (3đ): Lệch tần số lên f₂ = 150 Hz & Tính chọn lọc',
        keyPoints: [
          'Tại f₂ = 150 Hz (U vẫn 100 V): X_L2 = 2π·150·0,2 = 188,5 Ω; X_C2 = 1/(2π·150·12,67·10⁻⁶) = 83,77 Ω.',
          'X₂ = 188,5 - 83,77 = 104,7 Ω ⇒ Z₂ = √(25² + 104,7²) = 107,6 Ω ⇒ I₂ = 100/107,6 = 0,93 A.',
          'So sánh & nhận xét: so với dòng cộng hưởng I = 4 A, khi lệch tần số dòng giảm mạnh hơn 4 lần xuống còn 0,93 A dù tần số chỉ tăng 50% ⇒ mạch RLC có tính chọn lọc tần số rất rõ rệt.',
        ],
        formulasOrTerms: ['X_L2 = 188,5 Ω', 'X_C2 = 83,77 Ω', 'Z₂ = 107,6 Ω', 'I₂ = 0,93 A (so với 4 A)'],
        lecturerAddition:
          'Mẹo chốt điểm tối đa: con số so sánh 4 A với 0,93 A chính là minh chứng định lượng trực quan nhất — luôn đọc rõ tỉ lệ giảm khi trả lời.',
      },
      {
        slideNumber: 'Bài 8 · Đề bài',
        title: 'Sức điện động cảm ứng trong cuộn dây quay',
        keyPoints: [
          'Cuộn dây có N = 150 vòng, tiết diện S = 40 cm², quay đều với tốc độ n = 1500 vòng/phút trong từ trường đều B = 1,2 T.',
          'Nguyên lý máy phát điện xoay chiều: cuộn dây quay làm từ thông biến thiên sinh ra sức điện động cảm ứng hình sin.',
        ],
        formulasOrTerms: ['N = 150 vòng', 'S = 40 cm² = 0,004 m²', 'n = 1500 v/ph', 'B = 1,2 T'],
        lecturerAddition:
          'Bài chuyển sang nguồn gốc vật lý của dòng điện xoay chiều, chuẩn bị kiến thức cho chương Máy điện.',
      },
      {
        slideNumber: 'Bài 8 · Lệnh 1',
        title: 'Bài 8 — Thông hiểu (2đ): Biểu thức từ thông & Sđđ cảm ứng Faraday',
        keyPoints: [
          'Từ thông qua một vòng dây: Φ = B·S·cos(ωt + α) (từ thông móc vòng N·Φ).',
          'Theo định luật cảm ứng điện từ Faraday: e = -N·dΦ/dt = N·B·S·ω·sin(ωt + α) = E_m·sin(ωt + α).',
          'Dấu trừ thể hiện định luật Lenz — chiều sđđ cảm ứng luôn sinh dòng điện chống lại sự biến thiên của từ thông ban đầu (bảo toàn năng lượng).',
        ],
        formulasOrTerms: ['Φ = B·S·cos(ωt + α)', 'e = -N·dΦ/dt', 'E_m = N·B·S·ω', 'Định luật Lenz'],
        lecturerAddition:
          'Mẹo ghi điểm lý thuyết: luôn nhắc lại ý nghĩa dấu trừ (định luật Lenz) để chứng minh hiểu bản chất vật lý chứ không chỉ học vẹt công thức.',
      },
      {
        slideNumber: 'Bài 8 · Lệnh 2',
        title: 'Bài 8 — Vận dụng (3đ): Tính ω, f, biên độ E_m và trị hiệu dụng E',
        keyPoints: [
          'Tần số góc: ω = 2πn/60 = 2π·1500/60 = 157 rad/s; tần số f = n/60 = 25 Hz.',
          'Đổi S = 40 cm² = 0,004 m² ⇒ E_m = N·B·S·ω = 150·1,2·0,004·157 = 113 V.',
          'Trị số hiệu dụng: E = E_m/√2 = 113/√2 = 79,9 V.',
        ],
        formulasOrTerms: ['ω = 157 rad/s', 'f = 25 Hz', 'E_m = 113 V', 'E = 79,9 V'],
        lecturerAddition:
          'Cảnh báo lỗi kinh điển: phải đổi đơn vị S từ cm² sang m² (chia 10.000) trước khi thay số — quên bước này sẽ làm kết quả sai lệch đúng 10.000 lần!',
      },
      {
        slideNumber: 'Bài 8 · Lệnh 3',
        title: 'Bài 8 — Vận dụng cao (3đ): Tăng tốc độ quay gấp đôi (n\' = 3000 v/ph)',
        keyPoints: [
          'Khi n\' = 3000 vòng/phút: f\' = n\'/60 = 50 Hz; ω\' = 314 rad/s.',
          'E_m\' = N·B·S·ω\' = 150·1,2·0,004·314 = 226,1 V; E\' = E_m\'/√2 = 159,9 V.',
          'Nhận xét: vì E_m = N·B·S·ω phụ thuộc bậc nhất vào ω, nên E_m tỉ lệ thuận với tốc độ quay n (và tần số f) — khi n tăng gấp đôi thì E_m và E cũng tăng đúng gấp đôi.',
        ],
        formulasOrTerms: ['f\' = 50 Hz', 'E_m\' = 226,1 V', 'E\' = 159,9 V', 'E_m ~ n (tỉ lệ thuận)'],
        lecturerAddition:
          'Mẹo vấn đáp: câu nhận xét tỉ lệ thuận E_m ~ n giúp trả lời nhẩm nhanh mọi câu hỏi phụ (ví dụ tốc độ tăng 50% thì E tăng 50% mà không cần bấm lại từ đầu).',
      },
      {
        slideNumber: 'Bài 9 · Đề bài',
        title: 'Mạch phức hợp — tổng trở tương đương bằng số phức',
        keyPoints: [
          'Cho tổng trở các nhánh: Z₁ = 10 + j10 Ω nối tiếp với cụm song song (Z₂ // Z₃), trong đó Z₂ = 20 Ω (thuần trở), Z₃ = -j20 Ω (thuần dung).',
          'Bài tập phân hóa cao kiểm tra thuần thục quy tắc đại số phức và khả năng phát hiện hiện tượng cộng hưởng ẩn.',
        ],
        formulasOrTerms: ['Z₁ = 10 + j10 Ω', 'Z₂ = 20 Ω', 'Z₃ = -j20 Ω', 'Z₁ + (Z₂ // Z₃)'],
        lecturerAddition:
          'Bài toán thường dùng để phân loại thí sinh học hiểu bản chất với thí sinh áp dụng công thức máy móc.',
      },
      {
        slideNumber: 'Bài 9 · Lệnh 1',
        title: 'Bài 9 — Thông hiểu (2đ): Tổng trở song song & Quy tắc số phức',
        keyPoints: [
          'Tổng trở hai nhánh song song: Z₂ // Z₃ = (Z₂·Z₃) / (Z₂ + Z₃) (dạng phức).',
          'Khi nhân hoặc chia số phức: ưu tiên đưa về dạng mũ / dạng cực (môđun∠góc) — nhân/chia môđun, cộng/trừ góc pha.',
          'Khi cộng hoặc trừ số phức: đưa về dạng đại số — cộng/trừ phần thực với phần thực, phần ảo với phần ảo.',
        ],
        formulasOrTerms: ['Z₂//Z₃ = (Z₂·Z₃)/(Z₂+Z₃)', 'Nhân/chia → dạng cực', 'Cộng/trừ → dạng đại số'],
        lecturerAddition:
          'Mẹo trình bày: phải phát biểu rõ hai quy tắc chọn dạng số phức bằng lời trước khi bắt tay vào tính toán.',
      },
      {
        slideNumber: 'Bài 9 · Lệnh 2',
        title: 'Bài 9 — Vận dụng (3đ): Tính Z_tđ bằng kỹ thuật nhân liên hợp',
        keyPoints: [
          'Z₂ // Z₃ = (20·(-j20)) / (20 - j20) = -j400 / (20 - j20).',
          'Nhân liên hợp mẫu số với (20 + j20): = (-j400)(20 + j20)/(20² + 20²) = (8000 - j8000)/800 = 10 - j10 Ω.',
          'Tổng trở toàn mạch: Z_tđ = Z₁ + Z₂ // Z₃ = (10 + j10) + (10 - j10) = 20 + j0 = 20 Ω (thuần trở!).',
        ],
        formulasOrTerms: ['Z₂//Z₃ = 10 - j10 Ω', 'Nhân liên hợp mẫu', 'Z_tđ = 20 Ω (thuần trở)'],
        lecturerAddition:
          'Mẹo thực hành: kỹ thuật "nhân liên hợp mẫu số" để khử số ảo j ở mẫu khi chia hai số phức dạng đại số là kỹ năng bắt buộc phải thành thạo.',
      },
      {
        slideNumber: 'Bài 9 · Lệnh 3',
        title: 'Bài 9 — Vận dụng cao (3đ): Hiện tượng "cộng hưởng ẩn" trong mạch phức hợp',
        keyPoints: [
          'Đặt điện áp u = 100√2·sinωt V (U = 100 V): vì Z_tđ thuần trở (X = 0) ⇒ I = U/Z_tđ = 100/20 = 5 A, đồng pha với u.',
          'Công suất: P = U·I = 500 W (cosφ = 1), công suất phản kháng Q = 0.',
          'Giải thích: dù mạch chứa nhánh dung Z₃, cấu trúc phối hợp giữa các nhánh đã triệt tiêu hoàn toàn thành phần kháng ⇒ xuất hiện "cộng hưởng ẩn" dù không có điều kiện X_L = X_C tường minh.',
        ],
        formulasOrTerms: ['I = 5 A (đồng pha u)', 'P = 500 W, Q = 0', 'cosφ = 1', 'Cộng hưởng ẩn'],
        lecturerAddition:
          'Mẹo ghi điểm phân hóa cao: chủ động gọi tên và giải thích bản chất "cộng hưởng ẩn" trong mạch hỗn hợp — đây chính là ý giám khảo chờ đợi nhất.',
      },
      {
        slideNumber: 'Bài 10 · Đề bài',
        title: 'Truyền tải điện qua đường dây',
        keyPoints: [
          'Đường dây có điện trở R_d = 0,8 Ω và cảm kháng X_d = 2 Ω cấp cho tải ở cuối đường dây có U₂ = 220 V, I = 20 A, cosφ₂ = 0,85 (tính cảm).',
          'Bài toán công nghiệp tổng hợp liên kết chặt chẽ với bài toán bù công suất phản kháng ở Bài 4 và Bài 6.',
        ],
        formulasOrTerms: ['R_d = 0,8 Ω, X_d = 2 Ω', 'U₂ = 220 V, I = 20 A', 'cosφ₂ = 0,85 (cảm)'],
        lecturerAddition:
          'Lệnh 3 so sánh tải cảm và tải dung là điểm nhấn thực tế giải thích vì sao phải bù Q trên lưới điện.',
      },
      {
        slideNumber: 'Bài 10 · Lệnh 1',
        title: 'Bài 10 — Thông hiểu (2đ): Kirchhoff 2 dạng phức & Ý nghĩa ΔP, ΔQ',
        keyPoints: [
          'Phương trình Kirchhoff 2 dạng phức cho mạch đường dây – tải: U̇₁ = U̇₂ + İ·(R_d + jX_d).',
          'ΔP = R_d·I² là tổn hao công suất tác dụng (phát nhiệt) trên điện trở dây dẫn.',
          'ΔQ = X_d·I² là tổn hao công suất phản kháng để duy trì từ trường quanh đường dây; cả hai làm giảm hiệu suất và gây sụt áp cuối đường dây.',
        ],
        formulasOrTerms: ['U̇₁ = U̇₂ + İ·(R_d + jX_d)', 'ΔP = R_d·I²', 'ΔQ = X_d·I²'],
        lecturerAddition:
          'Mẹo khi vấn đáp: luôn viết phương trình dạng phức (có j) để thể hiện đúng bản chất véctơ của hiện tượng sụt áp chứ không cộng đại số.',
      },
      {
        slideNumber: 'Bài 10 · Lệnh 2',
        title: 'Bài 10 — Vận dụng (3đ): Tính U₁, P₁, Q₁, S₁ và hiệu suất η',
        keyPoints: [
          'Chọn U̇₂ = 220∠0° V làm trục chuẩn; sinφ₂ = 0,527 ⇒ İ = 20∠-31,79° = 16,99 - j10,54 A.',
          'Sụt áp phức: İ·(R_d + jX_d) = 34,67 + j25,55 V ⇒ U̇₁ = 254,67 + j25,55 V ⇒ U₁ = 255,9 V.',
          'P₂ = 3740 W, ΔP = 320 W ⇒ P₁ = 4060 W; Q₂ = 2318 VAr, ΔQ = 800 VAr ⇒ Q₁ = 3118 VAr; S₁ = 5119 VA; η = P₂/P₁ = 92,1%.',
        ],
        formulasOrTerms: ['U̇₂ = 220∠0° V', 'U₁ = 255,9 V', 'P₁ = 4060 W', 'Q₁ = 3118 VAr', 'η = 92,1%'],
        lecturerAddition:
          'Mẹo tính chuẩn: luôn thực hiện bước chọn U₂ làm trục chuẩn (góc 0°) đầu tiên để đơn giản hóa toàn bộ phép tính phức phía sau.',
      },
      {
        slideNumber: 'Bài 10 · Lệnh 3',
        title: 'Bài 10 — Vận dụng cao (3đ): Tải điện dung & Cơ sở bù Q cải thiện điện áp',
        keyPoints: [
          'Tải điện dung cùng cosφ₂ = 0,85 (dòng vượt trước áp): İ = 16,99 + j10,54 A (đổi dấu phần ảo so với tải cảm).',
          'İ·(R_d + jX_d) = -7,49 + j42,41 V ⇒ U̇₁ = 220 - 7,49 + j42,41 = 212,51 + j42,41 V ⇒ U₁(dung) = 216,7 V < U₁(cảm) = 255,9 V.',
          'Giải thích: với tải dung, thành phần phản kháng dòng điện ngược chiều với X_d làm giảm hẳn sụt áp (thậm chí điện áp cuối cao hơn đầu dây).',
        ],
        formulasOrTerms: ['İ = 16,99 + j10,54 A', 'U₁(dung) = 216,7 V < 255,9 V', 'Bù Q cải thiện điện áp'],
        lecturerAddition:
          'Mẹo liên hệ thực tế: bù công suất phản kháng (thêm tính dung) mang lại lợi ích kép — vừa nâng cosφ (Bài 4, Bài 6) vừa giảm sụt áp, cải thiện chất lượng điện áp cuối đường dây.',
      },
      {
        slideNumber: 'Tổng kết',
        title: '6 Bí quyết ôn thi vấn đáp phần Dòng điện sin',
        keyPoints: [
          '(1) Vẽ tam giác tổng trở / đồ thị véctơ minh họa quan hệ R, X, Z hoặc I_R, I_L, I_C trước khi tính số; (2) Thành thạo 4 phép toán số phức (cộng/trừ đại số, nhân/chia cực).',
          '(3) Phân biệt cộng hưởng áp (nối tiếp: Z_min, I_max) với cộng hưởng dòng (song song: I_min, Z_max); (4) Luôn kiểm chứng chéo bằng cân bằng công suất, Kirchhoff phức hoặc công thức chéo.',
          '(5) Câu vận dụng cao luôn phải có nhận xét xu hướng biến đổi hoặc ý nghĩa ứng dụng; (6) Phân bổ thời gian hợp lý: Lệnh 1 (2đ) ngắn gọn, dồn lực phân tích Lệnh 2 & 3 (3đ mỗi lệnh).',
        ],
        formulasOrTerms: ['Đồ thị véctơ', '4 phép toán phức', 'Áp vs Dòng', 'Kiểm chứng chéo', 'Nhận xét thực tế'],
        lecturerAddition:
          'Khi ôn ở nhà, hãy đặt các cặp khái niệm đối lập cạnh nhau (nối tiếp vs song song, cộng hưởng áp vs dòng, tải cảm vs tải dung) để không bao giờ bị hỏi vặn bất ngờ.',
      },
    ],
    cleanedLectureNotes: [
      {
        sectionTitle: '1. Cấu trúc đề & Chiến lược trả lời vấn đáp Dòng điện sin (Slide 01–02)',
        content:
          'Mỗi bài tập vấn đáp gồm 3 lệnh tương ứng 3 mức độ: Lệnh 1 (Thông hiểu · 2đ) yêu cầu nêu đúng bản chất vật lý, quan hệ tổng trở/tổng dẫn và đồ thị véctơ trước khi thay số; Lệnh 2 (Vận dụng · 3đ) tính toán chính xác X_L, X_C, Z, I, cosφ, P, Q, S và kết luận tính chất mạch; Lệnh 3 (Vận dụng cao · 3đ) biện luận cộng hưởng, khảo sát biến thiên tần số hoặc tính tụ bù công suất phản kháng kèm nhận xét thực tế.',
        emphasisNote:
          'Tuyệt đối phân biệt cộng hưởng điện áp (mạch nối tiếp: Z nhỏ nhất, I lớn nhất) với cộng hưởng dòng điện (mạch song song: Z tương đương lớn nhất, I tổng nhỏ nhất), đồng thời cẩn trọng dấu xét tính cảm/tính dung giữa hai loại mạch.',
      },
      {
        sectionTitle: '2. Mạch R-L-C nối tiếp & Cộng hưởng điện áp (Bài 1 & Bài 5)',
        content:
          'Trong mạch nối tiếp, X = X_L - X_C và Z = √(R² + X²), tgφ = X/R. Nếu X > 0 (X_L > X_C) mạch có tính cảm; nếu X < 0 (X_C > X_L) mạch có tính dung. Ở dạng phức, Z = U̇/İ = R + jX dùng trị hiệu dụng phức, còn biểu thức tức thời phải nhân √2 vào biên độ. Cộng hưởng điện áp xảy ra khi X_L = X_C (tần số f₀ = 1/(2π√(LC)) hoặc ghép thêm tụ có X_C = X_L), làm Z = R đạt cực tiểu, dòng I = U/R cực đại, Q = 0 và cosφ = 1.',
        emphasisNote:
          'Luôn vẽ tam giác tổng trở lên bảng ở Lệnh 1 và chốt đủ bộ 3 đặc điểm khi nói về cộng hưởng điện áp: Z_min, I_max, cosφ = 1.',
      },
      {
        sectionTitle: '3. Thực nghiệm xác định R, L của cuộn dây & Ảnh hưởng tần số (Bài 2)',
        content:
          'Ở chế độ DC xác lập, di/dt = 0 nên cuộn cảm thuần không gây sụt áp (u_L = 0), nhờ đó R = U_DC/I_DC. Khi cấp nguồn AC hình sin, Z = U_AC/I_AC, từ tam giác tổng trở rút ra X_L = √(Z² - R²) và L = X_L/ω. Khi tăng tần số f, X_L = 2πfL tăng tỉ lệ thuận kéo theo tổng trở Z tăng, làm dòng điện I giảm mạnh và hệ số công suất cosφ = R/Z giảm xuống.',
        emphasisNote:
          'Điện cảm L chỉ thể hiện tác dụng khi dòng điện biến thiên theo thời gian; khi làm Lệnh 3 về thay đổi tần số, không được bỏ sót câu nhận xét xu hướng.',
      },
      {
        sectionTitle: '4. Mạch R-L-C song song & Cộng hưởng dòng điện (Bài 3)',
        content:
          'Vì các nhánh chung điện áp U, ta cộng véctơ dòng nhánh İ = İ_R + İ_L + İ_C. Do I_L chậm sau U góc 90° còn I_C sớm trước U góc 90° (ngược pha 180°), môđun dòng tổng là I = √(I_R² + (I_L - I_C)²) và tgφ = (I_L - I_C)/I_R. Cộng hưởng dòng xảy ra khi I_L = I_C (X_C = X_L), khiến dòng tổng đạt cực tiểu I_min = I_R và mạch tương đương thuần trở với nguồn.',
        emphasisNote:
          'Cạm bẫy kinh điển: trong mạch song song, nếu X_C > X_L thì I_L = U/X_L > I_C = U/X_C nên dòng tổng chậm sau áp (φ > 0) — mạch mang TÍNH CẢM, ngược với kết luận ở mạch nối tiếp.',
      },
      {
        sectionTitle: '5. Nâng cao hệ số công suất cosφ & Quy trình 5 bước bù Q (Bài 4)',
        content:
          'Nâng cao cosφ giúp tăng khả năng khai thác công suất tác dụng nguồn/máy biến áp (P_đm = S_đm·cosφ), giảm dòng điện trên đường dây I = P/(U·cosφ) để giảm tiết diện dây dẫn (tiết kiệm chi phí đầu tư), giảm tổn hao nhiệt và sụt áp. Khi ghép nhiều tải song song, cộng đại số P = ΣP_i và Q = ΣQ_i trước khi tính S và cosφ. Để bù từ cosφ₁ lên cosφ₂, thực hiện 5 bước: tính tgφ_new → tính Q_new = P·tgφ_new → tính Q_C = Q_new - Q → tính X_C = U²/|Q_C| → tính C = 1/(ωX_C) và đối chiếu % dòng điện giảm.',
        emphasisNote:
          'Nhớ chốt bằng tỷ lệ phần trăm giảm dòng điện thực tế sau bù (ví dụ giảm 26,8% từ 29,4 A xuống 21,53 A) để thuyết phục ban giám khảo.',
      },
      {
        sectionTitle: '6. Bộ đèn huỳnh quang – chấn lưu thực tế (Bài 6)',
        content:
          'Bộ đèn gồm điện trở đèn R₁ mắc nối tiếp với chấn lưu (R₂, X₂). Chấn lưu thực hiện hai nhiệm vụ: (1) hạn chế dòng điện làm việc ổn định để không cháy bóng và (2) tạo xung điện áp cao khi tắc te ngắt mạch để mồi phóng điện ban đầu. Từ số đo U, I, cosφ và P_đèn, tính được Z = U/I, R_total = Z·cosφ, R₁ = P_đèn/I², suy ra điện trở tổn hao chấn lưu R₂ = R_total - R₁ và cảm kháng X₂ = √(Z² - R_total²).',
        emphasisNote:
          'Phải kiểm tra kết quả bằng cộng véctơ U̇₁ + U̇₂ = U̇ (điện áp từng phần tử cộng đại số lớn hơn 220 V là đúng bản chất lệch pha, tuyệt đối không cộng đại số để kiểm tra). Khi tính Q để bù lên cosφ = 0,9 (Lệnh 3), dùng P = 38,5 W của toàn mạch, Q = 66,68 VAr, Q\' = 18,65 VAr ⇒ C = 3,16 μF.',
      },
      {
        sectionTitle: '7. Cộng hưởng áp & Tính chọn lọc tần số (Bài 7)',
        content:
          'Điều kiện cộng hưởng điện áp là X_L = X_C (ωL = 1/(ωC)), khi đó Z = R cực tiểu, I = U/R cực đại và cosφ = 1. Do dòng điện chỉ đạt cực đại quanh tần số cộng hưởng f₀ và suy giảm rất nhanh khi tần số lệch khỏi f₀ (từ 4 A ở 100 Hz tụt hơn 4 lần xuống 0,93 A ở 150 Hz dù f chỉ tăng 50%), mạch R-L-C có tính chọn lọc tần số cao, làm nền tảng cho mạch lọc và mạch dò đài vô tuyến.',
        emphasisNote:
          'Nhớ công thức f₀ = 1/(2π√(LC)) để kiểm tra chéo điện dung C tìm được và luôn nêu tỉ lệ giảm dòng điện làm minh chứng định lượng.',
      },
      {
        sectionTitle: '8. Sức điện động cảm ứng trong cuộn dây quay & Quy luật tỉ lệ thuận (Bài 8)',
        content:
          'Khi cuộn dây N vòng tiết diện S quay đều với tốc độ n (vòng/phút) trong từ trường đều B, từ thông Φ = B·S·cos(ωt + α) biến thiên điều hòa; theo Faraday: e = -N·dΦ/dt = N·B·S·ω·sin(ωt + α) với E_m = N·B·S·ω và ω = 2πn/60, f = n/60. Dấu trừ thể hiện định luật Lenz (chống lại biến thiên từ thông). Vì ω xuất hiện ở bậc 1, E_m và E tỉ lệ thuận hoàn toàn với tốc độ quay n.',
        emphasisNote:
          'Lỗi tính toán hay gặp nhất là quên đổi diện tích S từ cm² sang m² (chia 10.000). Khi tốc độ tăng gấp đôi thì f, E_m và E đều tăng đúng gấp đôi.',
      },
      {
        sectionTitle: '9. Mạch phức hợp, Kỹ thuật nhân liên hợp & Cộng hưởng ẩn (Bài 9)',
        content:
          'Với mạch gồm các nhánh nối tiếp – song song tổng quát, áp dụng Z₂//Z₃ = (Z₂·Z₃)/(Z₂ + Z₃): ưu tiên dạng cực khi nhân/chia và dạng đại số khi cộng/trừ. Khi chia hai số phức dạng đại số, nhân cả tử và mẫu với số phức liên hợp của mẫu để khử phần ảo ở mẫu. Nếu tổng trở tương đương thu gọn thành số thực thuần (ví dụ Z_tđ = 20 + j0 Ω dù có nhánh tụ Z₃), mạch xảy ra "cộng hưởng ẩn" khiến I đạt cực đại, đồng pha với u, cosφ = 1 và Q = 0.',
        emphasisNote:
          'Phát hiện được hiện tượng "cộng hưởng ẩn" dù đề không có điều kiện X_L = X_C tường minh là điểm phân hóa cao nhất của Lệnh 3.',
      },
      {
        sectionTitle: '10. Truyền tải điện đường dây & So sánh tải cảm vs tải dung (Bài 10)',
        content:
          'Phương trình Kirchhoff 2 dạng phức: U̇₁ = U̇₂ + İ·(R_d + jX_d). Tổn hao công suất tác dụng ΔP = R_d·I² (tỏa nhiệt) và tổn hao phản kháng ΔQ = X_d·I² (duy trì từ trường) cùng gây sụt áp và giảm hiệu suất η = P₂/P₁. Khi giải bài toán đường dây, luôn chọn điện áp cuối U̇₂ = U₂∠0° làm trục chuẩn. Nếu tải chuyển từ tính cảm sang tính dung (cùng cosφ₂), phần ảo của İ đổi dấu (+) khiến sụt áp phức giảm mạnh (U₁ giảm từ 255,9 V xuống 216,7 V), chứng minh bù Q vừa nâng cosφ vừa cải thiện điện áp cuối đường dây.',
        emphasisNote:
          'Luôn chọn U₂ làm gốc pha (0°) ở bước đầu tiên và gắn kết quả Lệnh 3 với ý nghĩa thực tế của việc lắp tụ bù cuối lưới điện.',
      },
    ],
    oralExamTips: {
      emphasizedPoints: [
        {
          topic: 'Phản xạ đúng 3 mức độ trả lời (2đ – 3đ – 3đ)',
          whatLecturerSaid:
            'Lệnh 1 (Thông hiểu) không cần thay số vội, phải nêu quan hệ lý thuyết, bản chất vật lý và vẽ đồ thị/tam giác; Lệnh 2 mới thay số và phải kết luận tính chất mạch; Lệnh 3 phải biện luận và nhận xét xu hướng thực tế.',
          whyItMatters:
            'Nhiều thí sinh lao vào bấm máy tính ở Lệnh 1 hoặc bỏ quên câu nhận xét ở Lệnh 3 khiến mất điểm oan dù tính đúng.',
        },
        {
          topic: 'Tam giác tổng trở & Xét dấu X trong mạch nối tiếp (Bài 1)',
          whatLecturerSaid:
            'Luôn vẽ tam giác tổng trở lên bảng; X = X_L - X_C trừ nhau do ngược tác dụng pha; luôn xét dấu của X để kết luận mạch có tính cảm (X > 0) hay tính dung (X < 0).',
          whyItMatters:
            'Là kiến thức nền của mọi bài toán xoay chiều 1 pha; thầy cô thường hỏi vặn ngay lý do vì sao X_L và X_C không cộng lại.',
        },
        {
          topic: 'Bản chất DC vs AC khi đo cuộn dây (Bài 2)',
          whatLecturerSaid:
            'Ở chế độ DC xác lập di/dt = 0 nên u_L = 0, cuộn cảm chỉ bộc lộ điện trở dây quấn R; điện cảm L chỉ "thể hiện" khi dòng biến thiên theo thời gian.',
          whyItMatters:
            'Câu hỏi lý thuyết kinh điển kiểm tra hiểu biết vi phân u_L = L·di/dt thay vì học vẹt công thức X_L = ωL.',
        },
        {
          topic: 'Phân biệt cộng hưởng áp (nối tiếp) & cộng hưởng dòng (song song)',
          whatLecturerSaid:
            'Nối tiếp cộng hưởng cho Z nhỏ nhất và dòng I cực đại; song song cộng hưởng (I_L = I_C) cho dòng tổng I = I_R nhỏ nhất và chỉ trao đổi năng lượng nội bộ giữa L và C.',
          whyItMatters:
            'Cảnh báo nhầm lẫn số 1 trong slide 02 — rất dễ bị giảng viên hỏi xoáy ngay tại chỗ.',
        },
        {
          topic: 'Vai trò kép của chấn lưu đèn huỳnh quang (Bài 6)',
          whatLecturerSaid:
            'Chấn lưu có HAI vai trò: hạn chế dòng ổn định và tạo xung áp cao mồi phóng điện ban đầu; thiếu một trong hai ý là bị trừ điểm.',
          whyItMatters:
            'Thí sinh thường chỉ nhớ chức năng hạn chế dòng nên mất nửa số điểm Lệnh 1 Bài 6.',
        },
        {
          topic: 'Tính chọn lọc tần số & Tỉ lệ sụt giảm dòng điện (Bài 7)',
          whatLecturerSaid:
            'Con số so sánh 4 A lúc cộng hưởng với 0,93 A khi tần số lệch lên 150 Hz là minh chứng trực quan nhất cho tính chọn lọc tần số.',
          whyItMatters:
            'Giúp liên kết lý thuyết cộng hưởng (mạch lọc, radio) với định lượng thực tế thay vì chỉ nêu công thức suông.',
        },
        {
          topic: 'Đổi đơn vị S (cm² → m²), định luật Lenz & E_m ~ n (Bài 8)',
          whatLecturerSaid:
            'Nhắc ý nghĩa dấu trừ (định luật Lenz) khi viết Faraday; đổi S từ cm² sang m² trước khi thay số; nêu E_m = NBSω tỉ lệ thuận với tốc độ quay n.',
          whyItMatters:
            'Quên đổi cm² sang m² làm sai lệch kết quả 10.000 lần; hiểu quan hệ tỉ lệ thuận giúp suy luận nhanh mọi câu hỏi phụ.',
        },
        {
          topic: 'Nhân liên hợp & Phát hiện "cộng hưởng ẩn" (Bài 9)',
          whatLecturerSaid:
            'Nêu rõ quy tắc dạng cực/đại số khi tính toán; luyện nhân liên hợp mẫu số; nhận ra mạch triệt tiêu phần kháng (Z_tđ = 20 Ω) dù không có X_L = X_C tường minh.',
          whyItMatters:
            'Đây là câu phân loại cao nhất trong toàn bộ 10 bài nhằm kiểm tra tư duy bản chất số phức.',
        },
        {
          topic: 'Chọn U₂ làm gốc pha 0° & Lợi ích kép của tải dung/tụ bù (Bài 10)',
          whatLecturerSaid:
            'Luôn đặt U̇₂ = U₂∠0° làm trục chuẩn ở đầu bài; chỉ ra tải dung (hoặc bù Q) không chỉ nâng cosφ mà còn giảm sụt áp, cải thiện điện áp cuối đường dây.',
          whyItMatters:
            'Kết nối trọn vẹn lý thuyết đường dây truyền tải với bài toán tụ bù công nghiệp ở Bài 4 và Bài 6.',
        },
      ],
      predictedQuestions: [
        {
          id: 'ee-b1-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 1 (Lệnh 1): Trong mạch R-L-C mắc nối tiếp, hãy trình bày quan hệ tổng trở Z, điện kháng X và cách dựng tam giác tổng trở.',
          modelAnswerOutline: [
            'Điện kháng tổng X = X_L - X_C vì cảm kháng và dung kháng tác dụng ngược pha nhau (+90° và -90°) nên trừ đại số.',
            'Tổng trở Z = √(R² + X²) theo định lý Pythagoras.',
            'Vẽ tam giác vuông tổng trở: cạnh kề R, cạnh đối X, cạnh huyền Z, góc pha tgφ = X / R.',
          ],
          mandatoryKeywords: ['X = X_L - X_C', 'ngược dấu', 'Z = √(R² + X²)', 'tam giác tổng trở', 'tgφ = X/R'],
          commonTrap: 'Cộng X_L + X_C hoặc đọc công thức mà không vẽ tam giác tổng trở minh họa lên bảng.',
        },
        {
          id: 'ee-b1-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 1 (Lệnh 2): Cho R = 6 Ω, L = 31,8 mH, C = 212 μF, U = 120 V, f = 50 Hz. Tính X_L, X_C, Z, I, cosφ và kết luận tính chất mạch.',
          modelAnswerOutline: [
            'X_L = ωL = 2π·50·0,0318 = 10 Ω; X_C = 1/(ωC) = 1/(314·212·10⁻⁶) = 15 Ω.',
            'X = X_L - X_C = -5 Ω ⇒ Z = √(6² + (-5)²) = 7,81 Ω; I = 120/7,81 = 15,36 A.',
            'cosφ = R/Z = 0,768. Vì X_C > X_L (X < 0, φ < 0) nên mạch có tính điện dung.',
          ],
          mandatoryKeywords: ['10 Ω', '15 Ω', 'Z = 7,81 Ω', 'I = 15,36 A', 'cosφ = 0,768', 'tính điện dung'],
          commonTrap: 'Quên đổi mH sang H (10⁻³) hoặc μF sang F (10⁻⁶), hoặc tính đúng số nhưng quên kết luận tính cảm/tính dung.',
        },
        {
          id: 'ee-b1-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 1 (Lệnh 3): Tìm tần số f₀ để mạch R-L-C nối tiếp trên đạt cộng hưởng. Khi đó Z, I, P, Q, S và cosφ thay đổi thế nào?',
          modelAnswerOutline: [
            'f₀ = 1/(2π√(LC)) = 61,3 Hz.',
            'Tại f₀: X_L = X_C ⇒ X = 0 ⇒ Z = R = 6 Ω (cực tiểu) và I_res = U/R = 20 A (cực đại).',
            'P = R·I² = 2400 W, Q = 0 VAr, S = P = 2400 VA, cosφ = 1.',
          ],
          mandatoryKeywords: ['61,3 Hz', 'Z cực tiểu = R', 'I cực đại = 20 A', 'Q = 0', 'cosφ = 1'],
          commonTrap: 'Quên nêu đủ 3 đặc điểm song hành của cộng hưởng điện áp: Z nhỏ nhất, I lớn nhất và cosφ = 1.',
        },
        {
          id: 'ee-b2-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 2 (Lệnh 1): Tại sao khi đo cuộn dây bằng nguồn một chiều (DC) chỉ tìm được R mà không tìm được điện cảm L?',
          modelAnswerOutline: [
            'Ở chế độ DC xác lập, dòng điện không đổi theo thời gian nên tốc độ biến thiên di/dt = 0.',
            'Do u_L = L·(di/dt) = 0, cuộn cảm không gây sụt áp với dòng một chiều, lúc này chỉ còn điện trở thuần dây quấn R cản dòng.',
            'Muốn xác định L phải dùng nguồn xoay chiều (AC) biến thiên để xuất hiện cảm kháng X_L = ωL.',
          ],
          mandatoryKeywords: ['di/dt = 0', 'u_L = L·di/dt = 0', 'điện trở thuần R', 'dòng biến thiên AC'],
          commonTrap: 'Trả lời chung chung "do tần số f = 0 nên X_L = 0" mà không giải thích bản chất vật lý từ u_L = L·di/dt.',
        },
        {
          id: 'ee-b2-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 2 (Lệnh 2): Đo DC được 15 V – 0,6 A; đo AC 50 Hz được 200 V – 4 A. Hãy xác định R và L của cuộn dây.',
          modelAnswerOutline: [
            'Từ phép đo DC: R = U_DC / I_DC = 15 / 0,6 = 25 Ω.',
            'Từ phép đo AC: Z = U_AC / I_AC = 200 / 4 = 50 Ω.',
            'X_L = √(Z² - R²) = √(50² - 25²) = 43,3 Ω ⇒ L = X_L / ω = 43,3 / 314 = 0,138 H.',
          ],
          mandatoryKeywords: ['R = 25 Ω', 'Z = 50 Ω', 'X_L = 43,3 Ω', 'L = 0,138 H'],
          commonTrap: 'Lấy thẳng Z - R = 50 - 25 = 25 Ω để ra X_L thay vì dùng Pythagoras √(Z² - R²).',
        },
        {
          id: 'ee-b2-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 2 (Lệnh 3): Nếu giữ U = 200 V nhưng tăng tần số lên f\' = 100 Hz, tính X_L\', Z\', I\', cosφ\' và rút ra nhận xét.',
          modelAnswerOutline: [
            'X_L\' = 2π·100·0,138 = 86,7 Ω; Z\' = √(25² + 86,7²) = 90,2 Ω.',
            'I\' = 200 / 90,2 = 2,22 A; cosφ\' = 25 / 90,2 = 0,277.',
            'Nhận xét: khi f tăng ⇒ X_L tăng tỉ lệ thuận ⇒ tổng trở Z tăng ⇒ dòng điện I giảm mạnh và cosφ giảm (tính cảm kháng rõ rệt hơn).',
          ],
          mandatoryKeywords: ['X_L\' = 86,7 Ω', 'Z\' = 90,2 Ω', 'I\' = 2,22 A', 'cosφ\' = 0,277', 'f tăng → I giảm'],
          commonTrap: 'Chỉ đọc kết quả tính toán mà quên câu nhận xét xu hướng vật lý khi tần số tăng.',
        },
        {
          id: 'ee-b3-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 3 (Lệnh 1): Trong mạch R-L-C mắc song song, hãy viết quan hệ dòng điện các nhánh và giải thích công thức dòng tổng I.',
          modelAnswerOutline: [
            'Các nhánh chung điện áp U nên İ = İ_R + İ_L + İ_C.',
            'I_R cùng pha U; I_L chậm sau U góc 90°; I_C sớm trước U góc 90° nên I_L và I_C ngược pha nhau 180°.',
            'Vì ngược pha 180°, môđun dòng tổng là I = √(I_R² + (I_L - I_C)²).',
          ],
          mandatoryKeywords: ['chung điện áp U', 'İ = İ_R + İ_L + İ_C', 'ngược pha 180°', '√(I_R² + (I_L - I_C)²)'],
          commonTrap: 'Nhầm công thức sang tổng trở nối tiếp hoặc không nêu được lý do trừ (I_L - I_C).',
        },
        {
          id: 'ee-b3-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 3 (Lệnh 2): Mạch R-L-C song song có U = 100 V, R = 50 Ω, X_L = 25 Ω, X_C = 50 Ω. Tính I_R, I_L, I_C, I, φ và kết luận tính chất mạch.',
          modelAnswerOutline: [
            'I_R = 100/50 = 2 A; I_L = 100/25 = 4 A; I_C = 100/50 = 2 A.',
            'I = √(2² + (4 - 2)²) = 2,83 A.',
            'φ = arctg((I_L - I_C)/I_R) = arctg(1) = 45° > 0 ⇒ dòng tổng chậm sau áp 45° ⇒ mạch có tính cảm.',
          ],
          mandatoryKeywords: ['I_R = 2 A', 'I_L = 4 A', 'I_C = 2 A', 'I = 2,83 A', 'φ = 45°', 'tính cảm'],
          commonTrap: 'Thấy X_C = 50 > X_L = 25 rồi kết luận vội là tính dung giống mạch nối tiếp (bẫy ngược của mạch song song).',
        },
        {
          id: 'ee-b3-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 3 (Lệnh 3): Điều chỉnh C thành C\' để xảy ra cộng hưởng dòng trong mạch R-L-C song song. Tính C\', dòng cực tiểu và giải thích bản chất.',
          modelAnswerOutline: [
            'Điều kiện cộng hưởng dòng: I_L = I_C ⇒ X_C\' = X_L = 25 Ω ⇒ C\' = 1/(314·25) = 127,4 μF.',
            'Khi đó dòng tổng I = I_R = 2 A (đạt giá trị CỰC TIỂU), φ = 0.',
            'Bản chất: I_L và I_C triệt tiêu nhau trên đường dây chính, chỉ trao đổi năng lượng nội bộ giữa hai nhánh L và C; nguồn chỉ cấp phần tác dụng I_R.',
          ],
          mandatoryKeywords: ['I_L = I_C', 'C\' = 127,4 μF', 'I cực tiểu = 2 A', 'trao đổi nội bộ L và C'],
          commonTrap: 'Nhầm cộng hưởng dòng cho dòng I cực đại như cộng hưởng áp trong mạch nối tiếp.',
        },
        {
          id: 'ee-b4-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 4 (Lệnh 1): Nêu ý nghĩa kỹ thuật – kinh tế của việc nâng cao hệ số công suất cosφ và biện pháp thực hiện phổ biến.',
          modelAnswerOutline: [
            'Tăng khả năng khai thác công suất tác dụng của nguồn phát/máy biến áp (P_đm = S_đm·cosφ).',
            'Giảm dòng điện trên đường dây I = P/(U·cosφ) ⇒ giảm tiết diện dây dẫn (tiết kiệm chi phí đầu tư), giảm tổn hao ΔP và giảm sụt áp.',
            'Biện pháp: mắc tụ bù song song với tải để phát công suất phản kháng Q tại chỗ.',
          ],
          mandatoryKeywords: ['khai thác công suất nguồn', 'giảm dòng đường dây', 'giảm tiết diện dây', 'tụ bù song song'],
          commonTrap: 'Chỉ nói chung chung "tiết kiệm điện" mà không nhắc tới giảm dòng I, giảm tiết diện dây dẫn và tổn hao lưới.',
        },
        {
          id: 'ee-b4-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 4 (Lệnh 2): Nguồn 220 V cấp cho Tải 1 (P₁ = 3000 W, cosφ₁ = 0,75 cảm) song song Tải 2 (Q₂ = 2000 VAr, cosφ₂ = 0,6 cảm). Tính P, Q, S, cosφ tổng.',
          modelAnswerOutline: [
            'Tải 1: sinφ₁ = 0,661, I₁ = 18,18 A, Q₁ = U·I₁·sinφ₁ = 2642 VAr.',
            'Tải 2: tgφ₂ = 1,333, P₂ = Q₂/tgφ₂ = 1500 W, I₂ = 11,36 A.',
            'Cộng đại số: P = 4500 W, Q = 4642 VAr ⇒ S = √(4500² + 4642²) = 6465 VA; cosφ = P/S = 0,696.',
          ],
          mandatoryKeywords: ['Q₁ = 2642 VAr', 'P₂ = 1500 W', 'P = 4500 W', 'Q = 4642 VAr', 'S = 6465 VA', 'cosφ = 0,696'],
          commonTrap: 'Lấy trung bình cộng (0,75 + 0,6)/2 để tính cosφ tổng thay vì cộng đại số P và Q.',
        },
        {
          id: 'ee-b4-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 4 (Lệnh 3): Tính điện dung C tụ bù mắc song song để nâng cosφ tổng của hai tải trên lên 0,95 và đánh giá mức giảm dòng điện.',
          modelAnswerOutline: [
            'cosφ_new = 0,95 ⇒ tgφ_new = 0,329 ⇒ Q_new = 4500·0,329 = 1480 VAr.',
            'Q_C = Q_new - Q = -3162 VAr ⇒ X_C = 220²/3162 = 15,31 Ω ⇒ C = 1/(314·15,31) = 208 μF.',
            'S_new = 4737 VA ⇒ I_sau bù = 21,53 A so với I_trước bù = 29,4 A (giảm ~26,8%).',
          ],
          mandatoryKeywords: ['Q_new = 1480 VAr', '|Q_C| = 3162 VAr', 'C = 208 μF', 'I giảm 26,8%'],
          commonTrap: 'Quên lấy trị hiệu dụng bình phương U² chia |Q_C| hoặc quên chốt % dòng điện giảm sau bù.',
        },
        {
          id: 'ee-b5-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 5 (Lệnh 1): Từ biểu diễn phức hiệu dụng U̇, İ, hãy nêu quy tắc viết biểu thức tức thời u(t), i(t) và công thức tính tổng trở phức Z.',
          modelAnswerOutline: [
            'Biên độ cực đại của hàm tức thời bằng trị hiệu dụng nhân √2: u(t) = U√2·sin(ωt + ψ_u), i(t) = I√2·sin(ωt + ψ_i).',
            'Áp dụng cho U̇ = 100∠45° V và İ = 5∠-15° A: u(t) = 100√2·sin(ωt + 45°) V, i(t) = 5√2·sin(ωt - 15°) A.',
            'Tổng trở phức: Z = U̇ / İ = R + jX.',
          ],
          mandatoryKeywords: ['nhân √2', 'trị hiệu dụng phức', 'Z = U̇ / İ'],
          commonTrap: 'Quên nhân √2 khi chuyển từ môđun số phức hiệu dụng sang biên độ hàm tức thời u(t), i(t).',
        },
        {
          id: 'ee-b5-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 5 (Lệnh 2): Cho U̇ = 100∠45° V và İ = 5∠-15° A. Tính Z, R, X_L và các công suất P, Q, S.',
          modelAnswerOutline: [
            'Z = 100∠45° / 5∠-15° = 20∠60° = 10 + j17,32 Ω ⇒ R = 10 Ω, X_L = 17,32 Ω.',
            'Góc lệch pha φ = 45° - (-15°) = 60°.',
            'P = U·I·cos60° = 250 W; Q = U·I·sin60° = 433 VAr; S = U·I = 500 VA.',
          ],
          mandatoryKeywords: ['Z = 20∠60°', 'R = 10 Ω', 'X_L = 17,32 Ω', 'P = 250 W', 'Q = 433 VAr', 'S = 500 VA'],
          commonTrap: 'Trừ nhầm dấu góc khi chia số phức: viết 45° - 15° = 30° thay vì 45° - (-15°) = 60°.',
        },
        {
          id: 'ee-b5-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 5 (Lệnh 3): Ghép nối tiếp thêm một tụ điện có X_C = 17,32 Ω vào mạch trên. Tính Z\', I\', P\' và giải thích hiện tượng.',
          modelAnswerOutline: [
            'Vì X_C = X_L = 17,32 Ω nên X = X_L - X_C = 0 ⇒ Z\' = R = 10 Ω.',
            'I\' = U / Z\' = 100 / 10 = 10 A; P\' = U·I\' = 1000 W; cosφ = 1.',
            'Giải thích: xảy ra cộng hưởng điện áp — tổng trở đạt cực tiểu, dòng điện và công suất tác dụng P đạt cực đại (P = S).',
          ],
          mandatoryKeywords: ['X = 0', 'Z\' = 10 Ω', 'I\' = 10 A', 'P\' = 1000 W', 'cộng hưởng điện áp'],
          commonTrap: 'Quên kiểm tra xem phần tử mới mắc vào có triệt tiêu đúng phần cảm kháng cũ X_L hay không.',
        },
        {
          id: 'ee-b6-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 6 (Lệnh 1): Vẽ sơ đồ thay thế bộ đèn huỳnh quang – chấn lưu và trình bày đầy đủ các vai trò của chấn lưu.',
          modelAnswerOutline: [
            'Sơ đồ: đèn huỳnh quang (điện trở R₁) mắc nối tiếp với cuộn chấn lưu có tổn hao (R₂, X₂) vào nguồn U.',
            'Vai trò 1: Hạn chế dòng điện qua đèn khi làm việc ổn định để tránh quá dòng làm hỏng đèn.',
            'Vai trò 2: Tạo xung điện áp cao (nhờ tự cảm L·di/dt khi ngắt mạch) để mồi phóng điện ban đầu giúp đèn khởi động.',
          ],
          mandatoryKeywords: ['R₁ nối tiếp (R₂, X₂)', 'hạn chế dòng', 'tạo xung áp cao', 'mồi phóng điện'],
          commonTrap: 'Chỉ nêu 1 vai trò (thường quên chức năng tạo xung áp cao mồi phóng điện ban đầu).',
        },
        {
          id: 'ee-b6-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 6 (Lệnh 2): Đèn P = 36 W nối tiếp chấn lưu vào nguồn 220 V – 50 Hz, đo được I = 0,35 A, cosφ = 0,5. Tính R₁, R₂, X₂, U₁, U₂.',
          modelAnswerOutline: [
            'Z = 220/0,35 = 628,6 Ω; R_total = Z·cosφ = 314,3 Ω.',
            'R₁ = P/I² = 36/0,35² = 293,9 Ω ⇒ R₂ = 314,3 - 293,9 = 20,4 Ω; X₂ = √(628,6² - 314,3²) = 544,3 Ω.',
            'U₁ = R₁·I = 102,9 V; U₂ = I·√(R₂² + X₂²) = 190,6 V (kiểm tra bằng cộng véctơ U̇₁ + U̇₂ ≈ 220 V).',
          ],
          mandatoryKeywords: ['Z = 628,6 Ω', 'R₁ = 293,9 Ω', 'R₂ = 20,4 Ω', 'X₂ = 544,3 Ω', 'U₁ = 102,9 V', 'U₂ = 190,6 V'],
          commonTrap: 'Hoang mang khi thấy U₁ + U₂ = 293,5 V > 220 V rồi tưởng tính sai, hoặc chia nhầm P/U² thay vì P/I² khi tìm R₁.',
        },
        {
          id: 'ee-b6-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 6 (Lệnh 3): Tính công suất phản kháng Q của bộ đèn huỳnh quang – chấn lưu trên và trị số tụ bù C mắc song song để nâng cosφ lên 0,9.',
          modelAnswerOutline: [
            'Q = U·I·sinφ = 220·0,35·0,866 = 66,68 VAr; P = U·I·cosφ = 38,5 W (gồm đèn 36 W và tổn hao trên chấn lưu R₂).',
            'Với cosφ\' = 0,9 ⇒ tgφ\' = 0,4843 ⇒ Q\' = P·tgφ\' = 18,65 VAr ⇒ Q_C = Q\' - Q = -48,03 VAr.',
            'X_C = U²/|Q_C| = 1007,7 Ω ⇒ C = 1/(ω·X_C) = 3,16 μF.',
          ],
          mandatoryKeywords: ['Q = 66,68 VAr', 'P = 38,5 W', 'Q\' = 18,65 VAr', 'X_C = 1007,7 Ω', 'C = 3,16 μF'],
          commonTrap: 'Lấy P_đèn = 36 W thay vì P = 38,5 W (bỏ sót tổn hao 2,5 W trên điện trở R₂ của chấn lưu) hoặc quên quy trình 5 bước giống Bài 4.',
        },
        {
          id: 'ee-b7-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 7 (Lệnh 1): Nêu điều kiện cộng hưởng điện áp của mạch R-L-C nối tiếp và ý nghĩa của hiện tượng này.',
          modelAnswerOutline: [
            'Điều kiện cộng hưởng điện áp: X_L = X_C (hay ωL = 1/(ωC)).',
            'Khi đó tổng trở Z = R đạt giá trị nhỏ nhất, dòng điện I = U/R đạt cực đại và cosφ = 1.',
            'Ý nghĩa: mạch cộng hưởng có tính chọn lọc tần số (ưu tiên tín hiệu gần f₀), ứng dụng trong mạch lọc và mạch cộng hưởng vô tuyến.',
          ],
          mandatoryKeywords: ['X_L = X_C', 'Z = R nhỏ nhất', 'I = U/R cực đại', 'cosφ = 1', 'tính chọn lọc tần số'],
          commonTrap: 'Chỉ đọc công thức X_L = X_C mà quên nêu ý nghĩa chọn lọc tần số và ứng dụng mạch lọc/vô tuyến.',
        },
        {
          id: 'ee-b7-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 7 (Lệnh 2): Cho mạch R-L-C nối tiếp có R = 25 Ω, L = 0,2 H, U = 100 V. Xác định C để mạch cộng hưởng ở f = 100 Hz và tính dòng điện lúc cộng hưởng.',
          modelAnswerOutline: [
            'Tính cảm kháng: X_L = 2πfL = 2π·100·0,2 = 125,66 Ω.',
            'Điều kiện cộng hưởng X_C = X_L ⇒ C = 1/(2πfX_L) = 12,67 μF (kiểm tra chéo bằng f₀ = 1/(2π√(LC))).',
            'Dòng điện lúc cộng hưởng: I_res = U/R = 100/25 = 4 A.',
          ],
          mandatoryKeywords: ['X_L = 125,66 Ω', 'C = 12,67 μF', 'I_res = 4 A'],
          commonTrap: 'Quên đổi đơn vị F sang μF hoặc quên kiểm tra chéo bằng công thức tần số cộng hưởng f₀.',
        },
        {
          id: 'ee-b7-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 7 (Lệnh 3): Nếu tăng tần số lên f₂ = 150 Hz (giữ U = 100 V), tính lại X_L2, X_C2, Z₂, I₂ và nêu nhận xét về tính chọn lọc tần số.',
          modelAnswerOutline: [
            'Tại f₂ = 150 Hz: X_L2 = 2π·150·0,2 = 188,5 Ω; X_C2 = 1/(2π·150·12,67·10⁻⁶) = 83,77 Ω.',
            'X₂ = 188,5 - 83,77 = 104,7 Ω ⇒ Z₂ = √(25² + 104,7²) = 107,6 Ω ⇒ I₂ = 100/107,6 = 0,93 A.',
            'Nhận xét: so với dòng cộng hưởng I = 4 A, khi lệch tần số dòng giảm mạnh hơn 4 lần còn 0,93 A ⇒ mạch RLC có tính chọn lọc tần số rõ rệt.',
          ],
          mandatoryKeywords: ['X_L2 = 188,5 Ω', 'X_C2 = 83,77 Ω', 'Z₂ = 107,6 Ω', 'I₂ = 0,93 A', 'giảm từ 4 A xuống 0,93 A'],
          commonTrap: 'Quên tính lại X_C khi tần số đổi (chỉ đổi mỗi X_L), hoặc quên so sánh tỉ lệ giảm 4 A → 0,93 A.',
        },
        {
          id: 'ee-b8-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 8 (Lệnh 1): Viết biểu thức từ thông móc vòng qua cuộn dây quay trong từ trường đều và biểu thức sđđ cảm ứng theo định luật Faraday.',
          modelAnswerOutline: [
            'Từ thông qua một vòng: Φ = B·S·cos(ωt + α) (móc vòng N vòng là N·Φ).',
            'Theo định luật Faraday: e = -N·dΦ/dt = N·B·S·ω·sin(ωt + α) = E_m·sin(ωt + α).',
            'Dấu trừ thể hiện định luật Lenz — chiều sđđ cảm ứng luôn chống lại sự biến thiên của từ thông ban đầu.',
          ],
          mandatoryKeywords: ['Φ = B·S·cos(ωt + α)', 'e = -N·dΦ/dt', 'E_m = N·B·S·ω', 'định luật Lenz'],
          commonTrap: 'Quên giải thích ý nghĩa vật lý của dấu trừ (định luật Lenz) hoặc nhầm dấu đạo hàm cos.',
        },
        {
          id: 'ee-b8-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 8 (Lệnh 2): Cuộn dây N = 150 vòng, S = 40 cm², quay n = 1500 vòng/phút trong từ trường B = 1,2 T. Tính ω, f, E_m và E.',
          modelAnswerOutline: [
            'ω = 2πn/60 = 2π·1500/60 = 157 rad/s; f = n/60 = 25 Hz.',
            'Đổi S = 40 cm² = 0,004 m² ⇒ E_m = N·B·S·ω = 150·1,2·0,004·157 = 113 V.',
            'E = E_m/√2 = 113/√2 = 79,9 V.',
          ],
          mandatoryKeywords: ['ω = 157 rad/s', 'f = 25 Hz', 'S = 0,004 m²', 'E_m = 113 V', 'E = 79,9 V'],
          commonTrap: 'Quên đổi S từ cm² sang m² (40 → 0,004 m²), làm đáp số E_m tăng sai gấp 10.000 lần!',
        },
        {
          id: 'ee-b8-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 8 (Lệnh 3): Nếu tốc độ quay tăng gấp đôi lên n\' = 3000 vòng/phút, tính f\', E_m\', E\' và rút ra nhận xét về mối quan hệ giữa tốc độ quay và sđđ cảm ứng.',
          modelAnswerOutline: [
            'f\' = 3000/60 = 50 Hz; ω\' = 314 rad/s.',
            'E_m\' = 150·1,2·0,004·314 = 226,1 V; E\' = 159,9 V.',
            'Nhận xét: E_m tỉ lệ thuận với tốc độ quay n (và tần số f) theo công thức E_m = N·B·S·ω; khi n tăng gấp đôi thì E_m và E tăng đúng gấp đôi.',
          ],
          mandatoryKeywords: ['f\' = 50 Hz', 'E_m\' = 226,1 V', 'E\' = 159,9 V', 'tỉ lệ thuận với n'],
          commonTrap: 'Chỉ bấm lại số mà không phát biểu được quy luật tỉ lệ thuận E_m ~ n.',
        },
        {
          id: 'ee-b9-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 9 (Lệnh 1): Viết công thức tính tổng trở phức tương đương của hai nhánh song song và nêu quy tắc cộng/trừ/nhân/chia số phức.',
          modelAnswerOutline: [
            'Tổng trở hai nhánh song song: Z₂ // Z₃ = (Z₂·Z₃) / (Z₂ + Z₃).',
            'Khi nhân hoặc chia số phức: đưa về dạng cực/mũ (môđun∠góc) — nhân/chia môđun và cộng/trừ góc pha.',
            'Khi cộng hoặc trừ số phức: đưa về dạng đại số — cộng/trừ phần thực với phần thực, phần ảo với phần ảo.',
          ],
          mandatoryKeywords: ['(Z₂·Z₃)/(Z₂+Z₃)', 'nhân/chia dạng cực', 'cộng/trừ dạng đại số'],
          commonTrap: 'Chỉ viết công thức tổng trở song song mà quên nêu bằng lời quy tắc chọn dạng số phức cho 4 phép toán.',
        },
        {
          id: 'ee-b9-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 9 (Lệnh 2): Cho Z₁ = 10 + j10 Ω, Z₂ = 20 Ω, Z₃ = -j20 Ω. Tính tổng trở tương đương Z_tđ = Z₁ + Z₂ // Z₃.',
          modelAnswerOutline: [
            'Z₂ // Z₃ = (20·(-j20)) / (20 - j20) = -j400 / (20 - j20).',
            'Nhân cả tử và mẫu với số phức liên hợp (20 + j20): = (-j400)(20 + j20)/(20² + 20²) = (8000 - j8000)/800 = 10 - j10 Ω.',
            'Z_tđ = Z₁ + Z₂ // Z₃ = (10 + j10) + (10 - j10) = 20 + j0 = 20 Ω (thuần trở).',
          ],
          mandatoryKeywords: ['nhân liên hợp (20 + j20)', 'Z₂//Z₃ = 10 - j10 Ω', 'Z_tđ = 20 Ω'],
          commonTrap: 'Sai dấu khi nhân (-j400)·(j20) = -j²·8000 = +8000 (quên j² = -1), hoặc cộng nhầm Z₁ + Z₂ + Z₃.',
        },
        {
          id: 'ee-b9-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 9 (Lệnh 3): Đặt vào mạch điện áp u = 100√2·sinωt V. Tính dòng điện I, công suất P, Q toàn mạch trên và giải thích ý nghĩa kết quả.',
          modelAnswerOutline: [
            'Vì Z_tđ = 20 Ω thuần trở (X = 0): U = 100 V ⇒ I = U/Z_tđ = 100/20 = 5 A, đồng pha với u.',
            'P = U·I = 500 W (vì cosφ = 1), Q = 0 VAr.',
            'Giải thích: đây là hiện tượng "cộng hưởng ẩn" trong mạch phức hợp — dù mạch chứa nhánh dung Z₃ và không có điều kiện X_L = X_C tường minh, cấu trúc phối hợp giữa các nhánh vẫn triệt tiêu hoàn toàn thành phần kháng.',
          ],
          mandatoryKeywords: ['I = 5 A', 'đồng pha u', 'P = 500 W', 'Q = 0', 'cộng hưởng ẩn'],
          commonTrap: 'Quên bỏ √2 khi lấy trị hiệu dụng U = 100 V từ u = 100√2·sinωt, hoặc không nhận ra bản chất "cộng hưởng ẩn".',
        },
        {
          id: 'ee-b10-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 10 (Lệnh 1): Viết phương trình Kirchhoff 2 dạng phức cho mạch đường dây – tải và nêu ý nghĩa của tổn hao ΔP, ΔQ.',
          modelAnswerOutline: [
            'Phương trình Kirchhoff 2 dạng phức: U̇₁ = U̇₂ + İ·(R_d + jX_d).',
            'ΔP = R_d·I² là tổn hao công suất tác dụng (nhiệt) trên điện trở dây dẫn.',
            'ΔQ = X_d·I² là công suất phản kháng tiêu tốn để duy trì từ trường xung quanh đường dây; cả hai gây sụt áp và giảm hiệu suất truyền tải.',
          ],
          mandatoryKeywords: ['U̇₁ = U̇₂ + İ·(R_d + jX_d)', 'ΔP = R_d·I²', 'ΔQ = X_d·I²', 'sụt áp & giảm hiệu suất'],
          commonTrap: 'Viết phương trình sụt áp dạng đại số U₁ = U₂ + I·Z_d thay vì phương trình số phức có j.',
        },
        {
          id: 'ee-b10-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 10 (Lệnh 2): Đường dây R_d = 0,8 Ω, X_d = 2 Ω cấp cho tải cảm U₂ = 220 V, I = 20 A, cosφ₂ = 0,85. Tính U₁, P₁, Q₁, S₁ và hiệu suất η.',
          modelAnswerOutline: [
            'Chọn U̇₂ = 220∠0° V làm trục chuẩn; sinφ₂ = 0,527 ⇒ İ = 20∠-31,79° = 16,99 - j10,54 A.',
            'İ·(R_d + jX_d) = 34,67 + j25,55 V ⇒ U̇₁ = 254,67 + j25,55 V ⇒ U₁ = 255,9 V.',
            'P₂ = 3740 W, ΔP = 320 W ⇒ P₁ = 4060 W; Q₂ = 2318 VAr, ΔQ = 800 VAr ⇒ Q₁ = 3118 VAr; S₁ = 5119 VA; η = P₂/P₁ = 92,1%.',
          ],
          mandatoryKeywords: ['U̇₂ = 220∠0°', 'İ = 16,99 - j10,54 A', 'U₁ = 255,9 V', 'P₁ = 4060 W', 'Q₁ = 3118 VAr', 'η = 92,1%'],
          commonTrap: 'Quên chọn U̇₂ làm trục chuẩn 0° hoặc viết dấu góc dòng điện thành +31,79° cho tải cảm.',
        },
        {
          id: 'ee-b10-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 10 (Lệnh 3): Nếu tải giữ cosφ₂ = 0,85 nhưng có tính điện dung (dòng vượt trước áp), tính lại U₁, so sánh với tải cảm và giải thích ý nghĩa thực tế.',
          modelAnswerOutline: [
            'Tải điện dung: dòng vượt trước áp ⇒ đổi dấu phần ảo İ = 16,99 + j10,54 A.',
            'Sụt áp phức: İ·(R_d + jX_d) = -7,49 + j42,41 V ⇒ U̇₁ = 212,51 + j42,41 V ⇒ U₁(dung) = 216,7 V < U₁(cảm) = 255,9 V.',
            'Giải thích: thành phần phản kháng dòng điện ngược chiều với X_d làm giảm sụt áp — chứng minh bù công suất phản kháng vừa nâng cosφ vừa cải thiện điện áp cuối đường dây.',
          ],
          mandatoryKeywords: ['İ = 16,99 + j10,54 A', 'U₁ = 216,7 V', 'U₁(dung) < U₁(cảm)', 'cải thiện điện áp cuối dây'],
          commonTrap: 'Quên đổi dấu phần ảo của dòng İ từ -j10,54 sang +j10,54 hoặc quên liên hệ tới lợi ích kép của tụ bù Q.',
        },
      ],
      trapWarnings: [
        {
          mistake: 'Nhầm điều kiện tính cảm/dung giữa mạch nối tiếp và mạch song song (Bài 1 vs Bài 3)',
          howToAvoid:
            'Mạch nối tiếp xét hiệu điện kháng (X_L - X_C) nên X_C > X_L là tính dung; mạch song song xét hiệu dòng nhánh (I_L - I_C) nên khi X_C > X_L lại dẫn đến I_L > I_C và mạch mang tính cảm.',
        },
        {
          mistake: 'Đánh đồng cộng hưởng dòng (I cực tiểu) với cộng hưởng điện áp (I cực đại)',
          howToAvoid:
            'Nhớ cặp đối xứng: Nối tiếp (cộng hưởng áp) → Z cực tiểu → I cực đại; Song song (cộng hưởng dòng) → dòng nhánh L, C triệt tiêu trên dây chính → I tổng cực tiểu = I_R.',
        },
        {
          mistake: 'Quên nhân √2 khi viết biểu thức tức thời hoặc sai dấu góc/nhân liên hợp số phức (Bài 5 & Bài 9)',
          howToAvoid:
            'Luôn tách rõ U̇, İ là trị hiệu dụng phức còn u(t), i(t) dùng biên độ cực đại U√2, I√2; chia cực thì trừ góc mẫu, chia đại số thì nhân liên hợp và nhớ j² = -1.',
        },
        {
          mistake: 'Cộng đại số U₁ + U₂ = U hoặc quên một vai trò của chấn lưu (Bài 6)',
          howToAvoid:
            'Luôn nhắc đủ 2 vai trò chấn lưu (hạn chế dòng + tạo xung áp mồi) và kiểm tra điện áp bằng cộng véctơ U̇₁ + U̇₂ = U̇ (đừng lấy 102,9 + 190,6 rồi kết luận sai).',
        },
        {
          mistake: 'Quên đổi S từ cm² sang m² khi tính E_m = N·B·S·ω (Bài 8)',
          howToAvoid:
            'Luôn kiểm tra đơn vị diện tích ngay khi đọc đề: 40 cm² = 40·10⁻⁴ = 0,004 m² trước khi thay vào công thức.',
        },
        {
          mistake: 'Viết sụt áp đường dây dạng đại số hoặc quên đặt U̇₂ = U₂∠0° làm chuẩn (Bài 10)',
          howToAvoid:
            'Luôn mở đầu bằng chọn U̇₂ làm trục chuẩn 0°, xét đúng dấu pha của dòng İ (-φ cho tải cảm, +φ cho tải dung) rồi cộng phức với İ·(R_d + jX_d).',
        },
      ],
      deliveryTips: [
        'Vẽ tam giác tổng trở / đồ thị véctơ minh họa quan hệ R, X, Z hoặc I_R, I_L, I_C trước khi bấm máy tính.',
        'Luyện thuần thục 4 phép toán số phức: cộng/trừ dùng dạng đại số, nhân/chia cực trừ góc hoặc nhân liên hợp mẫu số.',
        'Luôn kiểm chứng chéo kết quả (công thức f₀ = 1/(2π√(LC)), cân bằng công suất, cộng véctơ U̇₁ + U̇₂ hoặc Kirchhoff phức).',
        'Câu Lệnh 3 (Vận dụng cao 3đ) luôn phải chốt bằng nhận xét xu hướng biến đổi (% giảm dòng, tỉ lệ giảm 4 A → 0,93 A, E_m ~ n, cộng hưởng ẩn, cải thiện điện áp cuối dây).',
        'Phân bổ thời gian hợp lý: trả lời gọn, chắc Lệnh 1 (2đ) để dành thời gian phân tích sâu Lệnh 2 và Lệnh 3 (3đ mỗi lệnh).',
      ],
    },
  },
  {
    id: 'c-programming-oral-review-part1',
    courseName: 'Lập trình ngôn ngữ C',
    sessionTitle: 'Hướng dẫn ôn tập Thi Vấn Đáp (Trọn bộ 40 Đề · Phần 1 & 2)',
    lecturerName: 'Khoa Công nghệ Thông tin',
    createdAt: '2026-12-16T10:00:00.000Z',
    updatedAt: '2026-12-17T03:30:00.000Z',
    slideCount: 49,
    durationLabel: '47:33',
    rawTranscript:
      '[PHẦN 1 — 00:00–26:19]\n' +
      '00:00–01:55: Giới thiệu tài liệu Hướng dẫn ôn tập thi vấn đáp môn Lập trình ngôn ngữ C (40 câu hỏi lý thuyết Câu 1 trích từ Ngân hàng đề thi vấn đáp, hệ thống theo 6 chủ đề). Thời gian chuẩn bị 15 phút, trả lời 15–20 phút/đề. Câu 1 lý thuyết (mức độ Biết) 2 điểm, Câu 2 bài tập thực hành 8 điểm. Lưu ý cách học: không đọc thuộc lòng vẹt, diễn đạt bằng lời của mình thành câu hoàn chỉnh, nêu khái niệm/định nghĩa trước rồi mới tới ví dụ; quản lý thời gian trả lời Câu 1 trong 1–2 phút để dành thời gian cho Câu 2 thực hành 8 điểm.\n\n' +
      '01:56–10:14 (Chủ đề 1 — Tổng quan lập trình & Chương trình C, Đề 1–7): Hình dung vòng đời chương trình C từ ý tưởng tới khi chạy. Đề 1: 5 bước giải bài toán bằng máy tính (xác định Input/Output -> xây dựng thuật toán -> viết chương trình -> biên dịch & chạy thử -> kiểm thử & hiệu chỉnh debug). Đề 2: Khái niệm giải thuật và 5 tính chất (xác định, hữu hạn, đúng đắn, phổ dụng, hiệu quả). Đề 3: 4 bước viết và chạy chương trình C (Edit .c -> Compile -> Link -> Run). Đề 4: Cấu trúc chung chương trình C (tiền xử lý #include/#define -> biến toàn cục/prototype -> hàm main() -> hàm con; trong mỗi hàm có biến cục bộ, câu lệnh, return). Đề 5: Phân biệt Compiler (dịch từng file .c sang object code, kiểm tra lỗi cú pháp) và Linker (ghép object files + thư viện thành file thực thi, giải quyết tham chiếu liên file). Đề 6: Thư viện chuẩn <stdio.h> (Standard Input/Output) và hai hàm printf() (xuất ra màn hình), scanf() (nhập từ bàn phím). Đề 7: Quy tắc đặt tên biến/hàm (chữ cái, số, _; không bắt đầu bằng số; không trùng từ khóa; phân biệt hoa/thường; không khoảng trắng/ký tự đặc biệt).\n\n' +
      '10:15–18:15 (Chủ đề 2 — Kiểu dữ liệu trong C, Đề 8–14): Nhóm quan trọng nhất vì liên quan tới 30/40 đề bài tập! Đề 8: Số nguyên char (1 byte), short (2 byte), int (4 byte), long (4 hoặc 8 byte), long long (8 byte) và dạng unsigned không âm cùng kích thước. Đề 9: float (đơn, 4 byte, ~6–7 chữ số có nghĩa) vs double (kép, 8 byte, ~15–16 chữ số có nghĩa). Đề 10: Biến (vùng nhớ thay đổi được) và Hằng (cố định, khai báo bằng #define hoặc const). Đề 11: Ép kiểu tường minh (kiểu_dữ_liệu) biểu_thức, ví dụ (float)a / b để tránh chia nguyên; phân biệt với ép kiểu ngầm định. Đề 12: Toán tử sizeof trả về số byte của kiểu dữ liệu hoặc biến (sizeof(int) = 4, sizeof(double) = 8). Đề 13: Đặc tả định dạng %d (int), %f (float; printf dùng cho cả float/double), %lf (scanf nhập double), %c (char). Đề 14: Kiểu char chiếm 1 byte, bản chất lưu mã ASCII dạng số nguyên nên tính toán số học được.\n\n' +
      '18:16–24:49 (Chủ đề 3 — Cấu trúc rẽ nhánh, Đề 15–20): Nêu cú pháp trước rồi giải thích khi nào dùng cấu trúc nào. Đề 15: if (điều_kiện) { ... } else { ... } (khác 0 là đúng, bằng 0 là sai; có thể bỏ else). Đề 16: switch(biểu_thức) { case gt1: ... break; ... default: ... } (biểu thức kiểu nguyên/ký tự). Đề 17: So sánh if dạng thiếu (không có else, sai thì bỏ qua) và if dạng đủ. Đề 18: Toán tử ba ngôi điều_kiện ? gt_đúng : gt_sai. Đề 19: Công dụng của break trong switch...case — thoát khối switch ngay, nếu thiếu sẽ bị rơi xuống (fall-through) chạy tiếp các case bên dưới. Đề 20: if lồng nhau (nested if) kiểm tra điều kiện nhiều tầng phụ thuộc nhau (ví dụ kiểm tra số dương trước rồi mới xét chẵn/lẻ).\n\n' +
      '24:50–26:19 (Chủ đề 4 — Cấu trúc vòng lặp, Đề 21): Xoay quanh for, while, do...while, break, continue; mấu chốt là thời điểm kiểm tra điều kiện và số lần lặp tối thiểu. Đề 21: Vòng lặp for (khởi_tạo; điều_kiện; bước_nhảy) { khối_lệnh; } (khởi_tạo chạy 1 lần đầu, điều_kiện kiểm tra trước mỗi lần lặp, bước_nhảy chạy sau mỗi lần lặp).\n\n' +
      '[PHẦN 2 — 00:00–21:14]\n' +
      '00:06–05:40 (Chủ đề 4 tiếp theo — Đề 22–27): Đề 22: Cú pháp while (điều_kiện) { khối_lệnh; } (kiểm tra điều kiện trước) và do { khối_lệnh; } while (điều_kiện); (làm trước, kiểm tra sau, có dấu ; ở cuối, luôn chạy ít nhất 1 lần). Đề 23: Khác nhau cơ bản giữa while (có thể chạy 0 lần nếu điều kiện sai ngay đầu) và do...while (luôn chạy tối thiểu 1 lần). Đề 24: Công dụng break (thoát ngay khỏi vòng lặp hiện tại) và continue (bỏ qua phần còn lại của lần lặp hiện tại, chuyển sang lần lặp kế tiếp). Đề 25: Vòng lặp vô hạn (điều kiện dừng không bao giờ sai do quên cập nhật biến điều khiển hoặc điều kiện không thể đạt tới) và cách tránh (cập nhật biến điều khiển đúng hướng, dùng break có điều kiện). Đề 26: Ý nghĩa 3 thành phần của for (khởi_tạo chạy 1 lần đầu; điều_kiện kiểm tra trước mỗi lần lặp; bước_nhảy cập nhật sau mỗi lần lặp). Đề 27: Vòng lặp lồng nhau (nested loop — vòng lặp ngoài chạy 1 lần thì vòng lặp trong chạy hết toàn bộ số lần, ví dụ mảng 2 chiều, bảng cửu chương).\n\n' +
      '05:41–13:09 (Chủ đề 5 — Mảng và chuỗi, Đề 28–34): Ôn tập mảng 1 chiều, mảng 2 chiều và chuỗi ký tự gắn với ký tự kết thúc \'\\0\'. Đề 28: Mảng 1 chiều là tập hợp các phần tử cùng kiểu dữ liệu lưu liên tiếp trong bộ nhớ, truy xuất qua chỉ số (index), khai báo kiểu_dữ_liệu tên_mảng[số_phần_tử];. Đề 29: Mảng 2 chiều khai báo kiểu tên_mảng[số_dòng][số_cột];, khởi tạo {{hàng1}, {hàng2}, ...}, truy xuất tên_mảng[i][j]. Đề 30: Chuỗi ký tự (string) là mảng các ký tự kết thúc bằng ký tự null \'\\0\', khai báo char tên_chuỗi[kích_thước]; hoặc con trỏ char *tên_chuỗi;. Đề 31: Các hàm trong <string.h>: strlen(s) trả về độ dài không tính \'\\0\', strcpy(dest, src) sao chép chuỗi src sang dest, strcmp(s1, s2) so sánh chuỗi trả về 0 nếu bằng nhau và khác 0 nếu khác nhau. Đề 32: Truy xuất phần tử mảng qua tên_mảng[chỉ_số], chỉ số bắt đầu từ 0, hợp lệ từ 0 đến (số_phần_tử - 1). Đề 33: Ký tự kết thúc chuỗi \'\\0\' (null, mã ASCII = 0) đánh dấu điểm dừng chuỗi để strlen, strcpy, printf(%s) biết chuỗi kết thúc ở đâu. Đề 34: Khác nhau giữa mảng số (không có ký tự kết thúc đặc biệt, phải lưu độ dài riêng) và chuỗi ký tự (có \'\\0\' cuối chuỗi, tính độ dài tự động bằng strlen()).\n\n' +
      '13:10–20:03 (Chủ đề 6 — Kiểu dữ liệu tự định nghĩa, Đề 35–40): Nhóm nâng cao xoay quanh struct, typedef, enum, union; chú ý so sánh cấp phát bộ nhớ giữa struct và union. Đề 35: struct gom nhiều thành phần (field) có thể khác kiểu; khai báo struct tên_struct { ... }; và tạo biến struct tên_struct tên_biến;. Đề 36: Truy xuất thành phần struct dùng dấu chấm (biến_struct.thành_phần) với biến thường và dấu mũi tên (con_trỏ->thành_phần, tương đương (*con_trỏ).thành_phần) với con trỏ. Đề 37: typedef đặt bí danh cho kiểu dữ liệu đã có giúp khai báo ngắn gọn (ví dụ typedef struct { ... } SinhVien;). Đề 38: enum (kiểu liệt kê) là tập hằng số nguyên có tên gợi nhớ, mặc định bắt đầu từ 0 và tăng dần 1 (ví dụ enum XepLoai { YEU, TRUNG_BINH, KHA, GIOI };). Đề 39: struct vs union: struct cấp vùng nhớ riêng cho từng thành phần (kích thước = tổng các thành phần), còn union dùng chung 1 vùng nhớ (kích thước = thành phần lớn nhất, tại 1 thời điểm chỉ 1 thành phần hợp lệ). Đề 40: Mảng cấu trúc (array of struct) khai báo struct tên_struct tên_mảng[số_phần_tử];, truy xuất tên_mảng[i].tên_thành_phần để quản lý danh sách như danh sách sinh viên.\n\n' +
      '20:04–21:14 (Mẹo chuẩn bị thi vấn đáp): Học theo 6 chủ đề thay vì học thuộc lòng theo thứ tự đề; tập trả lời mỗi câu 1–2 phút (định nghĩa/khái niệm trước, ví dụ sau); ôn song song với bài tập lập trình Câu 2 của cùng chủ đề; luyện nói to thành câu hoàn chỉnh thay vì chỉ đọc gạch đầu dòng.',
    summary:
      'Trọn bộ ôn tập thi vấn đáp môn Lập trình ngôn ngữ C (Phần 1 & 2, 47:33): đầy đủ 40 câu hỏi lý thuyết (Đề 1–40) hệ thống theo 6 chủ đề trọng tâm cùng chiến lược trình bày 1–2 phút cho Câu 1 (2 điểm) và liên kết chặt chẽ với Câu 2 bài tập thực hành (8 điểm).',
    slideNotes: [
      {
        slideNumber: 'Slide 01',
        title: 'Hướng dẫn ôn tập thi vấn đáp — Lập trình ngôn ngữ C',
        keyPoints: [
          '40 câu hỏi lý thuyết (Câu 1) trích từ Ngân hàng đề thi vấn đáp, hệ thống theo 6 chủ đề kèm gợi ý nội dung trả lời.',
          'Thời gian chuẩn bị: 15 phút | Thời gian trả lời vấn đáp: 15–20 phút / đề.',
          'Cơ cấu điểm: Câu 1 (Lý thuyết — mức độ Biết): 2 điểm; Câu 2 (Bài tập thực hành): 8 điểm.',
        ],
        formulasOrTerms: ['Khoa CNTT', '40 câu lý thuyết', '2đ Lý thuyết + 8đ Thực hành'],
        lecturerAddition:
          'Giảng viên nhấn mạnh Câu 1 chỉ chiếm 2 điểm và ở mức độ Biết; sinh viên phải trả lời chắc, gọn trong 1–2 phút để giữ trọn thời gian và sức lực cho Câu 2 bài tập (8 điểm).',
      },
      {
        slideNumber: 'Slide 02',
        title: 'Cách sử dụng tài liệu & Cấu trúc 6 chủ đề (40 câu)',
        keyPoints: [
          '6 chủ đề: (1) Tổng quan lập trình & Chương trình C (Đề 1–7); (2) Kiểu dữ liệu trong C (Đề 8–14); (3) Cấu trúc rẽ nhánh (Đề 15–20); (4) Cấu trúc vòng lặp (Đề 21–27); (5) Mảng và chuỗi (Đề 28–34); (6) Kiểu dữ liệu tự định nghĩa (Đề 35–40).',
          'Mỗi slide gồm Đề bài (nguyên văn ngân hàng đề) và Gợi ý trả lời (ý chính ngắn gọn).',
          'Không đọc thuộc lòng kiểu học vẹt: hãy diễn đạt lại bằng lời của mình thành câu hoàn chỉnh và lấy thêm ví dụ minh họa.',
        ],
        formulasOrTerms: ['6 chủ đề', '1–2 phút / Câu 1', 'Nêu định nghĩa trước -> Ví dụ sau'],
        lecturerAddition:
          'Chủ đề 2 (Kiểu dữ liệu) là nhóm quan trọng nhất vì có tới 30/40 đề bài tập thực hành liên quan trực tiếp đến kiểu dữ liệu.',
      },
      {
        slideNumber: 'Chủ đề 1',
        title: 'Tổng quan lập trình & Chương trình C (Đề 1–7)',
        keyPoints: [
          'Bao gồm 7 câu hỏi đầu tiên về tư duy giải quyết bài toán bằng máy tính, thuật toán, vòng đời biên dịch chương trình C, cấu trúc hàm main(), thư viện <stdio.h> và quy tắc đặt tên định danh.',
        ],
        formulasOrTerms: ['Vòng đời chương trình C', 'Đề 1–7'],
        lecturerAddition:
          'Mẹo ôn tập: hãy hình dung liền mạch một chương trình C từ lúc phân tích ý tưởng trên giấy, gõ mã nguồn .c, biên dịch, liên kết cho tới khi chạy ra kết quả.',
      },
      {
        slideNumber: 'Đề 01',
        title: 'Trình bày các bước cơ bản để giải quyết một bài toán bằng máy tính',
        keyPoints: [
          'Xác định bài toán: dữ liệu đầu vào (Input) và kết quả cần có (Output).',
          'Xây dựng thuật toán / phương pháp giải quyết bài toán.',
          'Viết chương trình: cài đặt thuật toán bằng ngôn ngữ lập trình.',
          'Biên dịch và chạy thử chương trình.',
          'Kiểm tra, chạy thử với nhiều bộ test và hiệu chỉnh (debug) đến khi đạt yêu cầu.',
        ],
        formulasOrTerms: ['Input / Output', 'Thuật toán', 'Test & Debug'],
        lecturerAddition:
          'Khi trả lời miệng, cần nói rõ thứ tự 5 bước từ xác định Input/Output trước khi nhảy vào viết code.',
      },
      {
        slideNumber: 'Đề 02',
        title: 'Nêu khái niệm giải thuật (thuật toán) và các tính chất cơ bản của một giải thuật',
        keyPoints: [
          'Khái niệm: Giải thuật (thuật toán) là một dãy hữu hạn các bước (chỉ dẫn) rõ ràng để giải quyết một bài toán.',
          'Tính xác định: mỗi bước phải rõ ràng, đơn nghĩa, không mơ hồ.',
          'Tính hữu hạn: phải dừng lại và kết thúc sau một số hữu hạn bước.',
          'Tính đúng đắn: cho kết quả chính xác với mọi dữ liệu vào hợp lệ.',
          'Tính phổ dụng (áp dụng cho lớp bài toán tổng quát) và tính hiệu quả (thời gian chạy, bộ nhớ hợp lý).',
        ],
        formulasOrTerms: ['Xác định', 'Hữu hạn', 'Đúng đắn', 'Phổ dụng', 'Hiệu quả'],
        lecturerAddition:
          'Bắt buộc nêu khái niệm thuật toán trước khi liệt kê các tính chất; thiếu tính hữu hạn hoặc tính xác định dễ bị giảng viên hỏi lại.',
      },
      {
        slideNumber: 'Đề 03',
        title: 'Trình bày các bước cơ bản khi viết và chạy một chương trình C',
        keyPoints: [
          'Soạn thảo (Edit): viết mã nguồn chương trình vào tệp có phần mở rộng .c.',
          'Biên dịch (Compile): dịch mã nguồn .c sang mã đối tượng (object code), kiểm tra và báo lỗi cú pháp.',
          'Liên kết (Link): kết hợp các tệp mã đối tượng với thư viện để tạo tệp thực thi (.exe / binary).',
          'Thực thi (Run): nạp và chạy chương trình để quan sát kết quả.',
        ],
        formulasOrTerms: ['Edit (.c)', 'Compile (.obj/.o)', 'Link (.exe)', 'Run'],
        lecturerAddition:
          'Nêu đúng chuỗi 4 khâu Edit → Compile → Link → Run thay vì chỉ nói chung chung "gõ code rồi bấm Run".',
      },
      {
        slideNumber: 'Đề 04',
        title: 'Nêu cấu trúc chung của một chương trình C (các thành phần chính)',
        keyPoints: [
          'Phần tiền xử lý (Preprocessor): các chỉ thị bắt đầu bằng # như #include, #define.',
          'Khai báo biến toàn cục và khai báo nguyên mẫu hàm (function prototype).',
          'Hàm main(): điểm bắt đầu thực thi bắt buộc của mọi chương trình C.',
          'Các hàm con (nếu có): đảm nhận các chức năng xử lý riêng biệt.',
          'Bên trong mỗi hàm gồm: khai báo biến cục bộ, các câu lệnh xử lý và lệnh return.',
        ],
        formulasOrTerms: ['#include', '#define', 'prototype', 'main()', 'return 0;'],
        lecturerAddition:
          'Giảng viên thường hỏi phụ: chương trình C có bắt buộc có hàm main() không và chương trình chạy bắt đầu từ đâu? Câu trả lời là luôn bắt đầu từ main().',
      },
      {
        slideNumber: 'Đề 05',
        title: 'Chức năng của trình biên dịch (Compiler) và trình liên kết (Linker)',
        keyPoints: [
          'Compiler (Trình biên dịch): dịch từng tệp mã nguồn (.c) sang mã đối tượng (object code) và phát hiện lỗi cú pháp.',
          'Linker (Trình liên kết): ghép các tệp đối tượng và các thư viện chuẩn/ngoài thành một tệp thực thi duy nhất.',
          'Điểm phân biệt cốt lõi: Compiler xử lý riêng lẻ từng file nguồn, còn Linker giải quyết các tham chiếu hàm/biến giữa nhiều file và thư viện.',
        ],
        formulasOrTerms: ['Compiler (dịch + kiểm tra cú pháp)', 'Linker (ghép thư viện + giải quyết tham chiếu)'],
        lecturerAddition:
          'Đây là câu rất hay bị hỏi xoáy để phân biệt lỗi Compile Error (sai cú pháp) với lỗi Linker Error (gọi hàm chưa định nghĩa thân hàm hoặc thiếu thư viện).',
      },
      {
        slideNumber: 'Đề 06',
        title: 'Công dụng thư viện chuẩn <stdio.h> và hai hàm thường dùng',
        keyPoints: [
          '<stdio.h> (Standard Input/Output): thư viện chuẩn phục vụ các thao tác nhập/xuất dữ liệu trong C.',
          'Cung cấp các hàm đọc/ghi dữ liệu giữa chương trình với bàn phím, màn hình và tệp tin.',
          'Hàm printf(): xuất (in) dữ liệu có định dạng ra màn hình.',
          'Hàm scanf(): nhập dữ liệu có định dạng từ bàn phím vào biến.',
        ],
        formulasOrTerms: ['#include <stdio.h>', 'printf()', 'scanf()'],
        lecturerAddition:
          'Lưu ý đọc đúng tên thư viện là stdio.h (Standard Input/Output) và nhắc tới toán tử & lấy địa chỉ khi dùng scanf() nếu giảng viên hỏi thêm.',
      },
      {
        slideNumber: 'Đề 07',
        title: 'Các quy tắc đặt tên biến, tên hàm hợp lệ trong ngôn ngữ C',
        keyPoints: [
          'Chỉ được chứa chữ cái (a–z, A–Z), chữ số (0–9) và dấu gạch dưới (_).',
          'Không được bắt đầu bằng chữ số (ví dụ 2sum là sai).',
          'Không được trùng với từ khóa (keyword) của C như int, for, if, return...',
          'Có phân biệt chữ hoa và chữ thường (case-sensitive: sum khác Sum).',
          'Không chứa khoảng trắng hay ký tự đặc biệt (!, @, #, $...).',
        ],
        formulasOrTerms: ['a-z, A-Z, 0-9, _', 'Case-sensitive', 'Không trùng keyword'],
        lecturerAddition:
          'Nên chuẩn bị sẵn 1 ví dụ tên đúng (diemTB, _count) và 1 ví dụ tên sai (1abc, tong diem) để trả lời thuyết phục.',
      },
      {
        slideNumber: 'Chủ đề 2',
        title: 'Kiểu dữ liệu trong C (Đề 8–14) — Trọng tâm số 1',
        keyPoints: [
          'Nội dung chiếm tỷ trọng lớn nhất trong chương trình và xuất hiện ở tới 30/40 đề bài tập thực hành.',
          'Cần nắm chắc: kích thước theo byte, phạm vi biểu diễn, cách khai báo biến/hằng, ép kiểu, sizeof và ký hiệu định dạng nhập/xuất.',
        ],
        formulasOrTerms: ['30/40 đề bài tập', 'Byte & Phạm vi', 'Format Specifier'],
        lecturerAddition:
          'Giảng viên cảnh báo phần này quyết định trực tiếp việc làm bài tập Câu 2 không bị tràn số, sai kiểu hoặc nhập/xuất sai.',
      },
      {
        slideNumber: 'Đề 08',
        title: 'Các kiểu dữ liệu số nguyên cơ bản và kích thước (số byte)',
        keyPoints: [
          'char: 1 byte (dùng lưu ký tự hoặc số nguyên nhỏ).',
          'short (short int): 2 byte.',
          'int: thường là 4 byte trên các hệ thống 32/64-bit hiện đại.',
          'long: 4 byte (Windows 64-bit) hoặc 8 byte (Linux/macOS 64-bit) tùy hệ thống và trình biên dịch.',
          'long long: 8 byte.',
          'Mỗi kiểu đều có biến thể unsigned (không dấu) cùng kích thước byte nhưng chỉ biểu diễn số không âm (>= 0), giúp tăng gấp đôi giới hạn dương.',
        ],
        formulasOrTerms: ['char (1B)', 'short (2B)', 'int (4B)', 'long (4/8B)', 'long long (8B)', 'unsigned'],
        lecturerAddition:
          'Khi nói về int và long, nên nhắc câu "tùy thuộc kiến trúc hệ thống và trình biên dịch, hiện nay int thường 4 byte" để thể hiện hiểu bản chất.',
      },
      {
        slideNumber: 'Đề 09',
        title: 'Phân biệt kiểu dữ liệu float và kiểu dữ liệu double',
        keyPoints: [
          'float: số thực dấu chấm động độ chính xác đơn (single precision), chiếm 4 byte.',
          'double: số thực dấu chấm động độ chính xác kép (double precision), chiếm 8 byte.',
          'Độ chính xác: float giữ khoảng 6–7 chữ số có nghĩa; double giữ khoảng 15–16 chữ số có nghĩa.',
          'Đánh đổi: double chính xác và phạm vi lớn hơn nhưng tốn bộ nhớ và chi phí tính toán hơn float.',
        ],
        formulasOrTerms: ['float (4B, ~6–7 chữ số)', 'double (8B, ~15–16 chữ số)'],
        lecturerAddition:
          'Nhấn mạnh 2 tiêu chí so sánh rõ ràng: kích thước (4 byte vs 8 byte) và số chữ số chính xác có nghĩa (6–7 vs 15–16).',
      },
      {
        slideNumber: 'Đề 10',
        title: 'Khái niệm Biến, Hằng và cách khai báo trong ngôn ngữ C',
        keyPoints: [
          'Biến: vùng nhớ được đặt tên để lưu trữ dữ liệu có thể thay đổi giá trị trong quá trình chương trình chạy.',
          'Cú pháp khai báo biến: kiểu_dữ_liệu tên_biến; (có thể gán giá trị khởi tạo ngay).',
          'Hằng: đại lượng lưu giá trị cố định, không thể thay đổi trong suốt vòng đời chương trình.',
          '2 cách khai báo hằng: dùng tiền xử lý #define TEN GIA_TRI hoặc từ khóa const kiểu_dữ_liệu ten = giá_trị;.',
        ],
        formulasOrTerms: ['kiểu_dữ_liệu tên_biến;', '#define PI 3.14', 'const float PI = 3.14;'],
        lecturerAddition:
          'Lưu ý nhớ đủ cả hai cách khai báo hằng (#define và const) và không có dấu chấm phẩy cuối dòng #define.',
      },
      {
        slideNumber: 'Đề 11',
        title: 'Cú pháp và ý nghĩa của toán tử ép kiểu (Type Casting) trong C',
        keyPoints: [
          'Cú pháp ép kiểu tường minh: (kiểu_dữ_liệu) biểu_thức',
          'Ý nghĩa: chuyển đổi giá trị của biến hoặc biểu thức từ kiểu dữ liệu này sang kiểu khác một cách chủ động.',
          'Ví dụ kinh điển: (float)a / b — ép a sang float trước khi chia để tránh phép chia hai số nguyên bị mất phần thập phân.',
          'Phân biệt ép kiểu tường minh (explicit — lập trình viên chủ động ghi) với ép kiểu ngầm định (implicit — trình biên dịch tự chuyển).',
        ],
        formulasOrTerms: ['(kiểu_dữ_liệu) biểu_thức', '(float)a / b', 'Explicit vs Implicit casting'],
        lecturerAddition:
          'Phép chia 5 / 2 ra 2 thay vì 2.5 là lỗi cực kỳ phổ biến trong Câu 2 thực hành; dùng (float)a / b là ví dụ ghi điểm tuyệt đối.',
      },
      {
        slideNumber: 'Đề 12',
        title: 'Công dụng của toán tử sizeof và ví dụ minh họa',
        keyPoints: [
          'Công dụng: trả về kích thước (tính bằng byte) mà một kiểu dữ liệu hoặc một biến đang chiếm trong bộ nhớ.',
          'Cú pháp: sizeof(kiểu_dữ_liệu) hoặc sizeof(biến).',
          'Ví dụ: sizeof(int) trả về 4; sizeof(double) trả về 8 (trên hệ thống 64-bit phổ biến).',
        ],
        formulasOrTerms: ['sizeof(kiểu_dữ_liệu)', 'sizeof(biến)', 'Đơn vị: byte'],
        lecturerAddition:
          'Lưu ý sizeof là một toán tử (operator) được tính tại thời điểm biên dịch, không phải hàm thư viện.',
      },
      {
        slideNumber: 'Đề 13',
        title: 'Ký hiệu định dạng (Format Specifier) cho int, float, double, char',
        keyPoints: [
          '%d: dùng cho kiểu số nguyên int.',
          '%f: dùng cho kiểu float (cả trong printf và scanf).',
          '%lf: dùng khi nhập kiểu double bằng hàm scanf() (khi xuất bằng printf() vẫn có thể dùng %f hoặc %lf).',
          '%c: dùng cho kiểu ký tự char.',
        ],
        formulasOrTerms: ['%d (int)', '%f (float)', '%lf (scanf double)', '%c (char)'],
        lecturerAddition:
          'Bẫy rất hay hỏi thi: tại sao nhập double bằng scanf() bắt buộc dùng %lf mà không dùng %f? Vì scanf cần biết chính xác kích thước vùng nhớ 8 byte (double) để ghi đúng dữ liệu.',
      },
      {
        slideNumber: 'Đề 14',
        title: 'Kiểu dữ liệu char và cách lưu trữ ký tự trong bộ nhớ',
        keyPoints: [
          'char: kiểu dữ liệu lưu trữ một ký tự đơn, chiếm đúng 1 byte bộ nhớ.',
          'Cách lưu trữ: máy tính không lưu hình dáng chữ cái mà lưu mã ASCII (một số nguyên) tương ứng của ký tự đó (ví dụ "A" là 65, "a" là 97, "0" là 48).',
          'Hệ quả: vì bản chất là số nguyên, ta có thể thực hiện phép toán số học trên char (ví dụ c + 32 để đổi chữ hoa sang thường).',
        ],
        formulasOrTerms: ['1 byte', 'Mã ASCII', "'A' = 65, 'a' = 97"],
        lecturerAddition:
          'Điểm ăn điểm nhất của câu này là nói được bản chất "char lưu mã số nguyên ASCII" và giải thích vì sao cộng trừ trên char vẫn hợp lệ.',
      },
      {
        slideNumber: 'Chủ đề 3',
        title: 'Cấu trúc rẽ nhánh (Đề 15–20)',
        keyPoints: [
          'Gồm 6 câu hỏi xoay quanh if, if...else, switch...case, toán tử điều kiện ?: , từ khóa break và if lồng nhau.',
        ],
        formulasOrTerms: ['if / else', 'switch / case', 'Toán tử ?:'],
        lecturerAddition:
          'Lời khuyên: luôn nêu đúng cú pháp trước, sau đó mới phân tích khi nào chọn switch...case (các giá trị rời rạc cố định) và khi nào chọn if...else (khoảng giá trị, điều kiện phức tạp).',
      },
      {
        slideNumber: 'Đề 15',
        title: 'Cú pháp câu lệnh rẽ nhánh if...else trong C',
        keyPoints: [
          'Cú pháp: if (điều_kiện) { khối_lệnh_1; } else { khối_lệnh_2; }',
          'Nguyên lý: nếu điều_kiện đúng (giá trị khác 0) thì chạy khối_lệnh_1; nếu điều_kiện sai (giá trị bằng 0) thì chạy khối_lệnh_2.',
          'Phần else có thể lược bỏ nếu bài toán chỉ cần xử lý một nhánh khi điều kiện đúng.',
        ],
        formulasOrTerms: ['if (điều_kiện) { ... } else { ... }', 'Khác 0 = Đúng, 0 = Sai'],
        lecturerAddition:
          'Nhấn mạnh trong C không có kiểu boolean gốc ở chuẩn C89: mọi biểu thức khác 0 được coi là đúng, bằng 0 là sai.',
      },
      {
        slideNumber: 'Đề 16',
        title: 'Cú pháp và công dụng của câu lệnh switch...case',
        keyPoints: [
          'Cú pháp: switch (biểu_thức) { case gt1: lệnh; break; case gt2: lệnh; break; default: lệnh; }',
          'Công dụng: rẽ nhánh nhiều trường hợp rời rạc dựa trên giá trị của một biểu thức kiểu số nguyên hoặc ký tự.',
          'break dùng để thoát khỏi switch ngay sau khi thực thi nhánh phù hợp; default xử lý khi không khớp case nào.',
        ],
        formulasOrTerms: ['switch(biểu_thức)', 'case', 'break', 'default'],
        lecturerAddition:
          'Lưu ý bẫy: biểu thức trong switch() chỉ nhận giá trị kiểu nguyên hoặc ký tự (int, char), không dùng được cho float/double hay chuỗi.',
      },
      {
        slideNumber: 'Đề 17',
        title: 'Phân biệt câu lệnh if dạng thiếu và if dạng đủ',
        keyPoints: [
          'if dạng thiếu (if): chỉ có khối lệnh xử lý khi điều kiện đúng, không có nhánh else.',
          'if dạng đủ (if...else): có cả nhánh xử lý khi điều kiện đúng và nhánh else khi điều kiện sai.',
          'Hành vi khi điều kiện sai: với if dạng thiếu, chương trình bỏ qua khối if và chạy tiếp lệnh kế sau.',
        ],
        formulasOrTerms: ['if thiếu (1 nhánh)', 'if...else đủ (2 nhánh)'],
        lecturerAddition:
          'Trả lời gọn bằng cách so sánh trực tiếp điều gì xảy ra ở trường hợp điều kiện sai.',
      },
      {
        slideNumber: 'Đề 18',
        title: 'Cú pháp và ý nghĩa của toán tử điều kiện (toán tử ba ngôi ?:) trong C',
        keyPoints: [
          'Cú pháp: điều_kiện ? giá_trị_nếu_đúng : giá_trị_nếu_sai',
          'Ý nghĩa: trả về giá_trị_nếu_đúng nếu điều_kiện đúng (khác 0), ngược lại trả về giá_trị_nếu_sai.',
          'Thường dùng để viết gọn cấu trúc if...else đơn giản khi gán giá trị cho một biến (ví dụ tìm max 2 số).',
        ],
        formulasOrTerms: ['điều_kiện ? biểu_thức_1 : biểu_thức_2', 'int max = (a > b) ? a : b;'],
        lecturerAddition:
          'Gọi là toán tử ba ngôi vì cần đúng 3 toán hạng (điều kiện, nhánh đúng, nhánh sai).',
      },
      {
        slideNumber: 'Đề 19',
        title: 'Công dụng của từ khóa break trong câu lệnh switch...case',
        keyPoints: [
          'break dùng để thoát ngay lập tức khỏi khối lệnh switch sau khi xử lý xong một case.',
          'Nếu thiếu break, chương trình sẽ rơi xuống (fall-through) thực thi liên tiếp các câu lệnh của các case phía dưới mà không kiểm tra lại điều kiện, cho tới khi gặp break hoặc hết switch.',
        ],
        formulasOrTerms: ['break', 'Fall-through (trôi/rơi xuống case dưới)'],
        lecturerAddition:
          'Thuật ngữ "fall-through" và giải thích hậu quả chạy nhầm các case bên dưới là điểm bắt buộc để ăn trọn điểm.',
      },
      {
        slideNumber: 'Đề 20',
        title: 'Cách sử dụng câu lệnh if lồng nhau (nested if) và ví dụ',
        keyPoints: [
          'Khái niệm: đặt một câu lệnh if (hoặc if...else) nằm bên trong thân của một câu lệnh if khác.',
          'Mục đích: kiểm tra các điều kiện có quan hệ phụ thuộc nhiều tầng (phải thỏa điều kiện ngoài mới xét tiếp điều kiện trong).',
          'Ví dụ: kiểm tra n > 0 ở tầng ngoài, bên trong tiếp tục kiểm tra n % 2 == 0 để kết luận số dương chẵn hay dương lẻ.',
        ],
        formulasOrTerms: ['Nested if', 'Điều kiện phân tầng'],
        lecturerAddition:
          'Lưu ý dùng dấu ngoặc nhọn {} rõ ràng khi lồng nhiều if...else để tránh lỗi "dangling else" (else ghép nhầm vào if gần nhất).',
      },
      {
        slideNumber: 'Chủ đề 4',
        title: 'Cấu trúc vòng lặp (Đề 21–27 · 7 câu hỏi lý thuyết)',
        keyPoints: [
          'Xoay quanh 3 vòng lặp for, while, do...while cùng từ khóa break, continue, vòng lặp vô hạn và vòng lặp lồng nhau.',
          'Điểm mấu chốt phân biệt các vòng lặp: thời điểm kiểm tra điều kiện (trước hay sau khi chạy thân vòng lặp) và số lần thực thi tối thiểu (0 lần vs 1 lần).',
        ],
        formulasOrTerms: ['for / while / do...while', 'Kiểm tra trước vs sau', 'Số lần lặp tối thiểu'],
        lecturerAddition:
          'Luôn đọc đúng cú pháp, nhấn mạnh sự khác biệt giữa while (tối thiểu 0 lần) và do...while (tối thiểu 1 lần) cũng như phân biệt break và continue.',
      },
      {
        slideNumber: 'Đề 21',
        title: 'Trình bày cú pháp của vòng lặp for trong ngôn ngữ C',
        keyPoints: [
          'Cú pháp: for (khởi_tạo; điều_kiện; bước_nhảy) { khối_lệnh; }',
          'khởi_tạo: thực hiện duy nhất 1 lần trước khi vòng lặp bắt đầu.',
          'điều_kiện: được kiểm tra trước mỗi lần lặp; còn đúng thì thực thi khối_lệnh, sai thì thoát vòng lặp.',
          'bước_nhảy: thực hiện sau mỗi lần lặp xong (thường dùng tăng hoặc giảm biến đếm như i++).',
        ],
        formulasOrTerms: ['for (khởi_tạo; điều_kiện; bước_nhảy)', 'Thứ tự: khởi_tạo -> kiểm tra -> thân -> bước_nhảy'],
        lecturerAddition:
          'Giảng viên hay hỏi thứ tự chạy thực tế của 3 biểu thức trong ngoặc tròn for(...;...;...) — nhớ rõ bước_nhảy chạy SAU thân vòng lặp.',
      },
      {
        slideNumber: 'Đề 22',
        title: 'Trình bày cú pháp của vòng lặp while và vòng lặp do...while trong C',
        keyPoints: [
          'Cú pháp while: while (điều_kiện) { khối_lệnh; } — kiểm tra điều kiện trước khi thực hiện thân vòng lặp.',
          'Cú pháp do...while: do { khối_lệnh; } while (điều_kiện); — thực hiện thân vòng lặp trước, kiểm tra điều kiện sau.',
          'Vòng lặp do...while luôn thực hiện thân vòng lặp ít nhất một lần dù điều kiện sai ngay từ đầu.',
        ],
        formulasOrTerms: ['while (điều_kiện) { ... }', 'do { ... } while (điều_kiện);', 'Dấu ; cuối do...while'],
        lecturerAddition:
          'Khi viết hoặc đọc cú pháp do...while, lưu ý bắt buộc có dấu chấm phẩy (;) ngay sau while (điều_kiện); — đây là lỗi cú pháp sinh viên hay quên.',
      },
      {
        slideNumber: 'Đề 23',
        title: 'Nêu sự khác nhau cơ bản giữa vòng lặp while và vòng lặp do...while',
        keyPoints: [
          'while: kiểm tra điều kiện trước rồi mới chạy thân, nên có thể không thực hiện lần nào (0 lần) nếu điều kiện sai ngay từ đầu.',
          'do...while: thực hiện thân vòng lặp trước rồi mới kiểm tra điều kiện, nên luôn chạy tối thiểu 1 lần.',
        ],
        formulasOrTerms: ['while: trước -> tối thiểu 0 lần', 'do...while: sau -> tối thiểu 1 lần'],
        lecturerAddition:
          'Khi trả lời chỉ cần chốt 2 tiêu chí: thời điểm kiểm tra điều kiện và số lần chạy tối thiểu (0 lần vs 1 lần), kèm ví dụ thực tế như kiểm tra nhập dữ liệu (do...while).',
      },
      {
        slideNumber: 'Đề 24',
        title: 'Nêu công dụng của lệnh break và lệnh continue trong vòng lặp',
        keyPoints: [
          'break: thoát ngay lập tức khỏi vòng lặp hiện tại, không thực hiện các lần lặp còn lại.',
          'continue: bỏ qua các câu lệnh còn lại trong lần lặp hiện tại, chuyển ngay sang lần lặp kế tiếp.',
        ],
        formulasOrTerms: ['break (thoát hẳn vòng lặp)', 'continue (bỏ qua lượt hiện tại)'],
        lecturerAddition:
          'Lưu ý nếu có vòng lặp lồng nhau, break chỉ thoát vòng lặp chứa nó trực tiếp ở bên trong chứ không thoát toàn bộ cả vòng lặp ngoài.',
      },
      {
        slideNumber: 'Đề 25',
        title: 'Trình bày khái niệm vòng lặp vô hạn và cách kiểm soát để tránh vòng lặp vô hạn',
        keyPoints: [
          'Khái niệm: vòng lặp vô hạn là vòng lặp mà điều kiện dừng không bao giờ trở thành sai (luôn đúng).',
          'Nguyên nhân thường gặp: quên cập nhật biến điều khiển, hoặc viết điều kiện dừng không thể đạt tới.',
          'Cách kiểm soát / tránh: đảm bảo biến điều khiển thay đổi đúng hướng sau mỗi lần lặp; dùng lệnh break khi cần thoát có điều kiện.',
        ],
        formulasOrTerms: ['Điều kiện luôn đúng', 'Cập nhật biến điều khiển', 'break có điều kiện'],
        lecturerAddition:
          'Ví dụ dễ nhớ: viết while (i <= 10) nhưng quên i++ bên trong thân vòng lặp hoặc dùng i-- khiến i ngày càng nhỏ hơn 10.',
      },
      {
        slideNumber: 'Đề 26',
        title: 'Nêu ý nghĩa của ba thành phần trong câu lệnh for (khởi_tạo, điều_kiện, bước_nhảy)',
        keyPoints: [
          'khởi_tạo: gán giá trị ban đầu cho biến điều khiển vòng lặp, chỉ chạy một lần duy nhất.',
          'điều_kiện: biểu thức được kiểm tra trước mỗi lần lặp; còn đúng thì vòng lặp tiếp tục, sai thì dừng.',
          'bước_nhảy: cập nhật (tăng hoặc giảm) giá trị biến điều khiển sau khi kết thúc mỗi lần lặp.',
        ],
        formulasOrTerms: ['khởi_tạo (1 lần)', 'điều_kiện (trước mỗi lượt)', 'bước_nhảy (sau mỗi lượt)'],
        lecturerAddition:
          'Có thể nhấn mạnh thêm cả 3 thành phần trong for đều có thể để trống (như for(;;)), khi đó điều kiện mặc định coi là đúng (tạo vòng lặp vô hạn).',
      },
      {
        slideNumber: 'Đề 27',
        title: 'Trình bày khái niệm vòng lặp lồng nhau (nested loop) và cho ví dụ minh họa',
        keyPoints: [
          'Khái niệm: vòng lặp lồng nhau là một vòng lặp được đặt bên trong thân của một vòng lặp khác.',
          'Nguyên lý chạy: mỗi khi vòng lặp ngoài chạy 1 lần thì vòng lặp trong chạy hết toàn bộ số lần của nó.',
          'Ứng dụng minh họa: xử lý dữ liệu nhiều chiều như duyệt mảng hai chiều (ma trận) hoặc in bảng cửu chương.',
        ],
        formulasOrTerms: ['Nested loop', 'Ngoài 1 lần -> Trong chạy hết', 'Mảng 2 chiều / Bảng cửu chương'],
        lecturerAddition:
          'Nếu được hỏi số lần thực hiện tổng cộng, hãy trả lời bằng tích số lần lặp của vòng ngoài nhân với số lần lặp của vòng trong.',
      },
      {
        slideNumber: 'Chủ đề 5',
        title: 'Mảng và chuỗi (Đề 28–34 · 7 câu hỏi lý thuyết)',
        keyPoints: [
          'Ôn tập mảng một chiều, mảng hai chiều và chuỗi ký tự — kiểu dữ liệu đặc biệt gắn liền với ký tự kết thúc \'\\0\'.',
          'Nắm chắc cách truy xuất phần tử qua chỉ số (bắt đầu từ 0) và công dụng 3 hàm chuẩn trong <string.h>: strlen, strcpy, strcmp.',
        ],
        formulasOrTerms: ['Mảng 1D & 2D', 'Chỉ số từ 0', "Ký tự '\\0'", '<string.h>'],
        lecturerAddition:
          'Nhắc lại mối liên hệ mật thiết với bài tập Câu 2: mảng số cần truyền hoặc lưu kích thước riêng, còn chuỗi ký tự dựa vào \'\\0\' để tự nhận biết điểm kết thúc.',
      },
      {
        slideNumber: 'Đề 28',
        title: 'Nêu khái niệm mảng một chiều và cách khai báo một mảng trong C',
        keyPoints: [
          'Khái niệm: mảng một chiều là tập hợp các phần tử có cùng kiểu dữ liệu, được lưu trữ liên tiếp nhau trong bộ nhớ.',
          'Mỗi phần tử được truy xuất thông qua một chỉ số (index).',
          'Cú pháp khai báo: kiểu_dữ_liệu tên_mảng[số_phần_tử]; (ví dụ: int a[100];).',
        ],
        formulasOrTerms: ['Cùng kiểu dữ liệu', 'Lưu liên tiếp', 'kiểu tên_mảng[số_phần_tử];'],
        lecturerAddition:
          'Nhớ nêu đủ 2 đặc điểm cốt lõi trong định nghĩa: các phần tử phải CÙNG kiểu dữ liệu và nằm LIÊN TIẾP trong bộ nhớ.',
      },
      {
        slideNumber: 'Đề 29',
        title: 'Trình bày cách khai báo và khởi tạo một mảng hai chiều trong C',
        keyPoints: [
          'Khai báo: kiểu_dữ_liệu tên_mảng[số_dòng][số_cột];',
          'Khởi tạo: kiểu_dữ_liệu tên_mảng[][cols] = { {hàng1}, {hàng2}, ... }; (có thể bỏ trống số dòng khi khởi tạo đủ, nhưng bắt buộc ghi số cột).',
          'Truy xuất phần tử thông qua hai chỉ số: tên_mảng[i][j] (i là chỉ số dòng, j là chỉ số cột).',
        ],
        formulasOrTerms: ['tên_mảng[dòng][cột]', 'tên_mảng[i][j]', 'Bắt buộc ghi số cột'],
        lecturerAddition:
          'Thường dùng biểu diễn bảng số hoặc ma trận; chỉ số dòng và chỉ số cột đều bắt đầu đếm từ 0.',
      },
      {
        slideNumber: 'Đề 30',
        title: 'Nêu khái niệm chuỗi ký tự (string) trong C và cách khai báo một chuỗi',
        keyPoints: [
          'Khái niệm: chuỗi ký tự (string) trong C thực chất là một mảng các ký tự, kết thúc bằng ký tự null \'\\0\'.',
          'Khai báo bằng mảng kích thước cố định: char tên_chuỗi[kích_thước];',
          'Khai báo bằng con trỏ ký tự: char *tên_chuỗi;',
        ],
        formulasOrTerms: ["Mảng char kết thúc bởi '\\0'", 'char s[100];', 'char *s;'],
        lecturerAddition:
          'Khác với nhiều ngôn ngữ bậc cao có kiểu String riêng, ngôn ngữ C biểu diễn chuỗi bằng mảng char kết hợp ký tự \'\\0\' ở cuối.',
      },
      {
        slideNumber: 'Đề 31',
        title: 'Trình bày công dụng của các hàm thư viện <string.h>: strlen, strcpy, strcmp',
        keyPoints: [
          'strlen(s): trả về độ dài của chuỗi s (số ký tự trước \'\\0\', không tính ký tự kết thúc \'\\0\').',
          'strcpy(dest, src): sao chép toàn bộ nội dung chuỗi nguồn src vào chuỗi đích dest.',
          'strcmp(s1, s2): so sánh hai chuỗi theo thứ tự từ điển (ASCII); trả về 0 nếu bằng nhau, khác 0 (< 0 hoặc > 0) nếu khác nhau.',
        ],
        formulasOrTerms: ['#include <string.h>', 'strlen(s)', 'strcpy(dest, src)', 'strcmp(s1, s2) == 0'],
        lecturerAddition:
          'Cẩn thận lỗi rất hay gặp khi dùng strcmp: hai chuỗi GIỐNG NHAU thì strcmp trả về 0 (chứ không phải 1); khi dùng strcpy phải đảm bảo mảng dest đủ lớn.',
      },
      {
        slideNumber: 'Đề 32',
        title: 'Nêu cách truy xuất một phần tử của mảng thông qua chỉ số (index)',
        keyPoints: [
          'Cú pháp truy xuất: tên_mảng[chỉ_số]',
          'Chỉ số mảng trong C luôn bắt đầu từ 0, nên phần tử đầu tiên là tên_mảng[0].',
          'Chỉ số hợp lệ nằm trong khoảng từ 0 đến (số_phần_tử - 1).',
        ],
        formulasOrTerms: ['tên_mảng[chỉ_số]', '0 đến (n - 1)', 'Tránh truy cập ngoài biên'],
        lecturerAddition:
          'Nếu truy cập vào vị trí >= n (ngoài biên mảng), C không tự báo lỗi biên dịch mà đọc/ghi nhầm vùng nhớ khác gây lỗi logic hoặc sập chương trình.',
      },
      {
        slideNumber: 'Đề 33',
        title: 'Trình bày về ký tự kết thúc chuỗi (ký tự null \'\\0\') và ý nghĩa của nó',
        keyPoints: [
          '\'\\0\' là ký tự null, có mã ASCII bằng 0.',
          'Công dụng: dùng để đánh dấu điểm kết thúc của một chuỗi ký tự trong C.',
          'Ý nghĩa thực tế: các hàm xử lý chuỗi như strlen, strcpy, printf với %s... đều duyệt từ đầu mảng và dựa vào \'\\0\' để biết chuỗi kết thúc ở đâu.',
        ],
        formulasOrTerms: ["'\\0' (Null)", 'Mã ASCII = 0', 'Đánh dấu dừng chuỗi'],
        lecturerAddition:
          'Chú ý phân biệt ký tự \'\\0\' (mã ASCII = 0) với ký tự chữ số \'0\' (mã ASCII = 48); khai báo mảng chuỗi tối đa N ký tự phải cấp ít nhất N + 1 ô nhớ.',
      },
      {
        slideNumber: 'Đề 34',
        title: 'Nêu sự khác nhau giữa mảng số và chuỗi ký tự trong C',
        keyPoints: [
          'Mảng số: tập hợp các phần tử kiểu số (int, float...), không có ký tự đánh dấu kết thúc đặc biệt ở cuối.',
          'Quản lý độ dài mảng số: phải lưu và quản lý số phần tử bằng một biến riêng (ví dụ biến n).',
          'Chuỗi ký tự: là mảng ký tự có thêm ký tự \'\\0\' ở cuối để đánh dấu kết thúc.',
          'Quản lý độ dài chuỗi: có thể xác định tự động tại thời điểm chạy bằng hàm strlen().',
        ],
        formulasOrTerms: ['Mảng số: tự lưu biến độ dài n', "Chuỗi: tự kết thúc bằng '\\0' + strlen()"],
        lecturerAddition:
          'Đây là câu tổng hợp rất hay dùng để kiểm tra sinh viên xem có hiểu vì sao hàm xử lý mảng số luôn phải truyền kèm tham số n, còn hàm chuỗi thì chỉ cần truyền tên chuỗi.',
      },
      {
        slideNumber: 'Chủ đề 6',
        title: 'Kiểu dữ liệu tự định nghĩa (Đề 35–40 · 6 câu hỏi lý thuyết)',
        keyPoints: [
          'Nhóm câu hỏi nâng cao xoay quanh struct, typedef, enum và union cùng mảng cấu trúc (array of struct).',
          'Khi ôn tập cần so sánh rõ struct với union về cách cấp phát bộ nhớ, đồng thời luyện thành thạo hai toán tử truy xuất . và ->.',
        ],
        formulasOrTerms: ['struct', 'typedef', 'enum', 'union', 'array of struct'],
        lecturerAddition:
          'Nhiều sinh viên hay bỏ qua phần cuối giáo trình này, nhưng thực tế cấu trúc câu hỏi rất ngắn và dễ lấy trọn 2 điểm nếu nhớ đúng từ khóa.',
      },
      {
        slideNumber: 'Đề 35',
        title: 'Nêu khái niệm kiểu dữ liệu struct và cách khai báo một kiểu struct trong C',
        keyPoints: [
          'Khái niệm: struct (cấu trúc) là kiểu dữ liệu do người dùng tự định nghĩa, cho phép gom nhóm nhiều thành phần (field) có thể khác kiểu dữ liệu lại thành một thực thể thống nhất.',
          'Khai báo kiểu: struct tên_struct { kiểu thành_phần_1; kiểu thành_phần_2; ... };',
          'Khai báo biến từ kiểu struct đã tạo: struct tên_struct tên_biến;',
        ],
        formulasOrTerms: ['Gom nhiều trường khác kiểu', 'struct tên_struct { ... };', 'struct tên_struct biến;'],
        lecturerAddition:
          'Khác với mảng (các phần tử bắt buộc cùng một kiểu), struct gom được nhiều thành phần khác kiểu nhau như char ten[50]; int tuoi; float diem;.',
      },
      {
        slideNumber: 'Đề 36',
        title: 'Trình bày cách truy xuất các thành phần (member) của một biến kiểu struct',
        keyPoints: [
          'Với biến struct thông thường: dùng toán tử chấm (.) → biến_struct.tên_thành_phần',
          'Với con trỏ trỏ đến struct: dùng toán tử mũi tên (->) → con_trỏ->tên_thành_phần',
          'Bản chất tương đương: con_trỏ->x hoàn toàn tương đương với (*con_trỏ).x',
        ],
        formulasOrTerms: ['Toán tử chấm (.)', 'Toán tử mũi tên (->)', 'p->x === (*p).x'],
        lecturerAddition:
          'Giảng viên hay hỏi phụ: tại sao phải có dấu ngoặc trong (*p).x? Vì độ ưu tiên của toán tử chấm (.) cao hơn toán tử giải tham chiếu (*).',
      },
      {
        slideNumber: 'Đề 37',
        title: 'Nêu công dụng của từ khóa typedef trong C',
        keyPoints: [
          'Công dụng: typedef dùng để đặt một tên gọi khác (bí danh / alias) cho một kiểu dữ liệu đã có sẵn.',
          'Lợi ích: giúp việc khai báo biến trở nên ngắn gọn, rõ ràng và dễ đọc hơn, đặc biệt với các kiểu struct, union hoặc enum phức tạp.',
          'Ví dụ: typedef struct { char ten[50]; float diem; } SinhVien; — sau đó chỉ cần khai báo SinhVien sv1; thay vì phải viết struct SinhVien sv1;.',
        ],
        formulasOrTerms: ['Đặt bí danh (alias)', 'typedef struct { ... } SinhVien;', 'Code ngắn gọn, dễ đọc'],
        lecturerAddition:
          'Lưu ý typedef KHÔNG tạo ra kiểu dữ liệu mới hoàn toàn mà chỉ đặt tên gợi nhớ/rút gọn cho kiểu đã tồn tại.',
      },
      {
        slideNumber: 'Đề 38',
        title: 'Trình bày khái niệm kiểu dữ liệu enum và cho một ví dụ minh họa',
        keyPoints: [
          'Khái niệm: enum (kiểu liệt kê) là tập hợp các hằng số nguyên được đặt tên gợi nhớ, giúp mã nguồn dễ đọc và dễ bảo trì hơn.',
          'Khai báo: enum tên_enum { GIÁ_TRỊ_1, GIÁ_TRỊ_2, ... };',
          'Quy ước giá trị: mặc định phần tử đầu tiên mang giá trị 0, các phần tử tiếp theo tự động tăng dần thêm 1 (có thể gán tường minh nếu muốn).',
          'Ví dụ minh họa: enum XepLoai { YEU, TRUNG_BINH, KHA, GIOI }; (khi đó YEU = 0, TRUNG_BINH = 1, KHA = 2, GIOI = 3).',
        ],
        formulasOrTerms: ['Kiểu liệt kê (hằng số nguyên)', 'Mặc định 0, 1, 2...', 'enum XepLoai { ... };'],
        lecturerAddition:
          'Thay vì dùng các "con số ma" (magic numbers) như 0, 1, 2, 3 trong switch...case, dùng enum giúp người đọc hiểu ngay ý nghĩa nghiệp vụ.',
      },
      {
        slideNumber: 'Đề 39',
        title: 'Nêu sự khác nhau giữa kiểu dữ liệu struct và union trong C',
        keyPoints: [
          'struct: mỗi thành phần được cấp phát một vùng nhớ riêng biệt; kích thước của struct xấp xỉ tổng kích thước các thành phần (tính cả căn lề bộ nhớ).',
          'union: tất cả các thành phần dùng chung một vùng nhớ duy nhất; kích thước của union bằng kích thước của thành phần lớn nhất.',
          'Hệ quả sử dụng: trong struct các thành phần lưu trữ độc lập đồng thời; trong union tại một thời điểm chỉ có một thành phần mang giá trị hợp lệ.',
        ],
        formulasOrTerms: ['struct: vùng nhớ riêng (tổng kích thước)', 'union: dùng chung vùng nhớ (max kích thước)'],
        lecturerAddition:
          'Câu hỏi rất kinh điển của Chủ đề 6: chỉ cần nêu đúng 2 điểm khác biệt về cấp phát bộ nhớ và số thành phần hợp lệ tại cùng một thời điểm.',
      },
      {
        slideNumber: 'Đề 40',
        title: 'Trình bày cách khai báo và sử dụng mảng các cấu trúc (array of struct) trong C',
        keyPoints: [
          'Khai báo: struct tên_struct tên_mảng[số_phần_tử]; (hoặc TênBíDanh tên_mảng[số_phần_tử]; nếu đã dùng typedef).',
          'Truy xuất một phần tử struct thứ i trong mảng: tên_mảng[i]',
          'Truy xuất thành phần bên trong phần tử thứ i: tên_mảng[i].tên_thành_phần',
          'Ứng dụng: dùng để quản lý danh sách nhiều đối tượng có cùng cấu trúc thông tin, ví dụ: danh sách sinh viên, danh sách nhân viên.',
        ],
        formulasOrTerms: ['struct SV ds[100];', 'ds[i].tên_thành_phần', 'Quản lý danh sách đối tượng'],
        lecturerAddition:
          'Kết hợp mảng cấu trúc với vòng lặp for (i = 0; i < n; i++) là nền tảng cho các bài toán quản lý danh sách trong lập trình C.',
      },
      {
        slideNumber: 'Tổng kết',
        title: 'Mẹo chuẩn bị thi vấn đáp — Chúc các bạn ôn tập hiệu quả!',
        keyPoints: [
          'Học theo từng chủ đề (6 nhóm) thay vì học thuộc lòng theo thứ tự đề 1–40 — nhiều câu hỏi lặp lại và bổ trợ khái niệm cho nhau.',
          'Với mỗi câu lý thuyết, tập trả lời gọn trong 1–2 phút: nêu định nghĩa/khái niệm trước, ví dụ minh họa sau (vì Câu 1 chỉ chiếm 2/10 điểm).',
          'Ôn song song phần lý thuyết (Câu 1) với bài tập lập trình (Câu 2) của cùng chủ đề để hiểu sâu bản chất và vận dụng ngay khi viết code.',
          'Luyện nói to thành câu hoàn chỉnh trước gương hoặc theo nhóm, tuyệt đối không chỉ đọc lướt các gạch đầu dòng — giám khảo chấm cả khả năng diễn đạt.',
        ],
        formulasOrTerms: ['Học theo 6 chủ đề', '1–2 phút / Câu 1', 'Gắn với Câu 2 thực hành', 'Luyện nói thành câu'],
        lecturerAddition:
          'Kết thúc bộ 40 đề: giữ tâm thế bình tĩnh, trả lời dứt khoát phần lý thuyết trong 1–2 phút để dành trọn thời gian thuyết minh giải thuật và code ở Câu 2 (8 điểm).',
      },
    ],
    cleanedLectureNotes: [
      {
        sectionTitle: '0. Cấu trúc đề thi vấn đáp & Chiến lược phân bổ thời gian',
        content:
          'Đề thi vấn đáp môn Lập trình ngôn ngữ C cho 15 phút chuẩn bị trên giấy và 15–20 phút trả lời trực tiếp. Cấu trúc điểm chia làm 2 câu: Câu 1 lý thuyết mức độ Biết (2 điểm, chọn từ bộ 40 câu theo 6 chủ đề) và Câu 2 bài tập thực hành (8 điểm). Sinh viên cần diễn đạt lại gợi ý thành câu văn hoàn chỉnh của bản thân thay vì đọc thuộc lòng, luôn trình bày theo thứ tự: Khái niệm/Cú pháp trước → Giải thích/Ví dụ minh họa sau.',
        emphasisNote:
          'Chỉ nên dành 1–2 phút trả lời gọn, chắc cho Câu 1 (2 điểm) để tập trung thời gian giải thích và bảo vệ Câu 2 bài tập (8 điểm).',
      },
      {
        sectionTitle: '1. Chủ đề 1: Tổng quan lập trình & Chương trình C (Đề 1–7)',
        content:
          'Chủ đề mở đầu kiểm tra tư duy nền tảng về cách giải một bài toán bằng máy tính (5 bước từ xác định Input/Output đến debug), khái niệm và 5 tính chất của giải thuật (xác định, hữu hạn, đúng đắn, phổ dụng, hiệu quả), quy trình 4 bước tạo chương trình C (Edit → Compile → Link → Run), cấu trúc một chương trình chuẩn với hàm main() làm điểm vào, vai trò thư viện <stdio.h> (printf/scanf) và 5 quy tắc đặt tên biến/hàm hợp lệ.',
        emphasisNote:
          'Cần phân biệt rạch ròi Compiler (dịch từng tệp .c sang mã đối tượng và bắt lỗi cú pháp) với Linker (kết nối các mã đối tượng với thư viện thành tệp thực thi hoàn chỉnh).',
      },
      {
        sectionTitle: '2. Chủ đề 2: Kiểu dữ liệu trong C (Đề 8–14)',
        content:
          'Đây là mảng kiến thức quan trọng nhất của phần lý thuyết vì liên quan trực tiếp đến khoảng 30/40 đề bài tập thực hành. Sinh viên phải nắm vững kích thước byte của char (1B), short (2B), int (4B), long (4/8B), long long (8B) và bản chất unsigned; phân biệt float (4B, ~6–7 chữ số có nghĩa) với double (8B, ~15–16 chữ số có nghĩa); cách khai báo biến và hằng (#define, const); ép kiểu tường minh (float)a / b; toán tử sizeof(); đặc tả định dạng %d, %f, %lf, %c; và bản chất char lưu mã số nguyên ASCII.',
        emphasisNote:
          'Chú ý đặc biệt khi dùng hàm scanf() cho biến double phải dùng %lf, còn với float dùng %f; nếu ép kiểu sai khi chia 2 số int sẽ bị mất phần thập phân.',
      },
      {
        sectionTitle: '3. Chủ đề 3: Cấu trúc rẽ nhánh (Đề 15–20)',
        content:
          'Khi trả lời các câu hỏi về rẽ nhánh, luôn đọc đúng cú pháp trước rồi mới giải thích ngữ cảnh áp dụng: if...else dùng cho điều kiện logic linh hoạt hoặc khoảng giá trị (khác 0 là đúng, 0 là sai), phân biệt rõ if thiếu và if đủ; switch...case dùng cho nhiều giá trị rời rạc của biểu thức nguyên/ký tự kèm break và default; toán tử ba ngôi (điều_kiện ? a : b) rút gọn phép gán; và if lồng nhau để kiểm tra điều kiện nhiều tầng.',
        emphasisNote:
          'Nếu thiếu từ khóa break trong switch...case, luồng thực thi sẽ rơi xuống (fall-through) chạy tiếp các case bên dưới gây sai logic.',
      },
      {
        sectionTitle: '4. Chủ đề 4: Cấu trúc vòng lặp (Đề 21–27)',
        content:
          'Nhóm câu hỏi vòng lặp (Đề 21–27) bao gồm cú pháp và thứ tự thực thi của for (khởi_tạo chỉ chạy 1 lần, điều_kiện kiểm tra trước mỗi lượt, bước_nhảy chạy sau mỗi lượt), so sánh while với do...while, công dụng của break (thoát hẳn vòng lặp) vs continue (bỏ qua lượt hiện tại để sang lượt tiếp), cách phòng tránh vòng lặp vô hạn (cập nhật biến điều khiển đúng hướng, break có điều kiện) và cơ chế hoạt động của vòng lặp lồng nhau (nested loop).',
        emphasisNote:
          'Điểm mấu chốt khi đối đáp về vòng lặp là phân biệt thời điểm kiểm tra điều kiện: while kiểm tra trước nên có thể chạy 0 lần, còn do...while kiểm tra sau nên luôn chạy ít nhất 1 lần (và nhớ dấu ; ở cuối).',
      },
      {
        sectionTitle: '5. Chủ đề 5: Mảng và chuỗi (Đề 28–34)',
        content:
          'Chủ đề 5 hệ thống lại mảng một chiều (cùng kiểu, lưu liên tiếp, truy xuất từ chỉ số 0 đến n - 1), mảng hai chiều (khai báo [dòng][cột], bắt buộc ghi số cột khi khởi tạo, truy xuất a[i][j]), và chuỗi ký tự (string) trong C thực chất là mảng char kết thúc bằng ký tự null \'\\0\' (mã ASCII = 0). Các hàm xử lý chuỗi chuẩn trong <string.h> gồm strlen(s) đếm độ dài không tính \'\\0\', strcpy(dest, src) sao chép chuỗi và strcmp(s1, s2) trả về 0 khi hai chuỗi bằng nhau.',
        emphasisNote:
          'Mảng số không có ký tự đánh dấu kết thúc nên luôn phải lưu và truyền kèm biến độ dài n; chuỗi ký tự thì có \'\\0\' ở cuối nên các hàm như strlen(), printf("%s") tự nhận biết được điểm dừng.',
      },
      {
        sectionTitle: '6. Chủ đề 6: Kiểu dữ liệu tự định nghĩa (Đề 35–40)',
        content:
          'Nhóm cuối cùng kiểm tra kiến thức về struct (gom nhiều thành phần có thể khác kiểu), hai cách truy xuất thành phần bằng dấu chấm (biến.field) hoặc mũi tên (con_trỏ->field, tương đương (*con_trỏ).field), từ khóa typedef đặt bí danh rút gọn cho kiểu dữ liệu, kiểu liệt kê enum (hằng số nguyên tăng dần mặc định từ 0), sự khác biệt giữa struct và union về cấp phát bộ nhớ, và mảng các cấu trúc (array of struct) để quản lý danh sách đối tượng như danh sách sinh viên.',
        emphasisNote:
          'Câu hay hỏi xoáy nhất ở Chủ đề 6: struct cấp vùng nhớ riêng cho từng thành phần (kích thước bằng tổng các thành phần), còn union dùng chung một vùng nhớ (kích thước bằng thành phần lớn nhất, tại 1 thời điểm chỉ lưu hợp lệ 1 thành phần).',
      },
      {
        sectionTitle: '7. Tổng kết: Chiến lược ôn tập & Trình bày thi vấn đáp',
        content:
          'Giảng viên khép lại 40 đề với 4 nguyên tắc ôn thi hiệu quả: (1) học theo 6 nhóm chủ đề thay vì học thuộc máy móc theo thứ tự đề 1–40; (2) rèn nhịp trả lời mỗi câu lý thuyết trong 1–2 phút theo cấu trúc định nghĩa/cú pháp trước → ví dụ minh họa sau; (3) gắn chặt lý thuyết Câu 1 với bài tập thực hành Câu 2 của cùng chủ đề; và (4) luyện nói to thành câu văn hoàn chỉnh thay vì đọc từng gạch đầu dòng rời rạc.',
        emphasisNote:
          'Câu 1 lý thuyết chỉ chiếm 2/10 điểm — nói đúng, đủ từ khóa trong 1–2 phút rồi chuyển ngay sang phần bài tập lập trình (8 điểm).',
      },
    ],
    oralExamTips: {
      emphasizedPoints: [
        {
          topic: 'Chiến lược điểm 2/8 & Quản lý thời gian 1–2 phút',
          whatLecturerSaid:
            'Câu 1 lý thuyết mức độ Biết chỉ 2 điểm, Câu 2 bài tập tới 8 điểm. Hãy trả lời Câu 1 gọn trong 1–2 phút, đúng trọng tâm để giữ thời gian cho bài tập.',
          whyItMatters:
            'Sa đà nói lan man ở Câu 1 vừa dễ bị bắt lỗi vặt, vừa rút ngắn thời gian trình bày code Câu 2 quyết định 80% điểm số.',
        },
        {
          topic: 'Chủ đề 2 (Kiểu dữ liệu) liên quan 30/40 đề bài tập',
          whatLecturerSaid:
            'Đây là chủ đề quan trọng nhất: có tới 30/40 đề phần bài tập thực hành gắn trực tiếp với kích thước byte, phạm vi biểu diễn và định dạng kiểu dữ liệu.',
          whyItMatters:
            'Nắm chắc Đề 8–14 giúp vừa ăn trọn 2 điểm lý thuyết vừa tránh lỗi tràn số, chia lấy nguyên hay nhập sai định dạng khi làm Câu 2.',
        },
        {
          topic: 'Không học vẹt — Định nghĩa trước, Ví dụ sau',
          whatLecturerSaid:
            'Không đọc thuộc lòng từng chữ trên slide; diễn đạt lại bằng lời của mình thành câu hoàn chỉnh, nêu khái niệm/cú pháp trước rồi mới lấy ví dụ.',
          whyItMatters:
            'Giám khảo vấn đáp rất dễ nhận ra thí sinh học vẹt và thường cắt ngang bằng câu hỏi phụ nếu nghe đọc máy móc.',
        },
        {
          topic: 'Phân biệt Compiler vs Linker (Đề 5)',
          whatLecturerSaid:
            'Compiler xử lý từng tệp mã nguồn .c riêng lẻ sang object code và báo lỗi cú pháp; Linker ghép các tệp đối tượng với thư viện và giải quyết tham chiếu giữa các tệp.',
          whyItMatters:
            'Đây là cặp khái niệm dễ nhầm nhất ở Chủ đề 1, hay được dùng để hỏi xoáy phân loại sinh viên hiểu bản chất.',
        },
        {
          topic: 'Đặc tả %f vs %lf và ép kiểu (float)a / b (Đề 11, 13)',
          whatLecturerSaid:
            'scanf nhập kiểu double phải dùng %lf (float dùng %f); khi chia hai số nguyên muốn giữ thập phân phải ép kiểu tường minh (float)a / b.',
          whyItMatters:
            'Hai lỗi thực hành kinh điển khiến chương trình chạy sai kết quả dù không báo lỗi biên dịch.',
        },
        {
          topic: 'Cơ chế fall-through khi thiếu break trong switch...case (Đề 19)',
          whatLecturerSaid:
            'Nếu thiếu break, chương trình sẽ trôi xuống thực thi luôn các case phía dưới cho đến khi gặp break hoặc hết khối switch.',
          whyItMatters:
            'Câu hỏi kiểm tra trực tiếp khả năng đọc hiểu luồng thực thi (control flow) của sinh viên.',
        },
        {
          topic: 'while vs do...while và break vs continue (Đề 22–24)',
          whatLecturerSaid:
            'while kiểm tra trước (có thể chạy 0 lần), do...while kiểm tra sau (luôn chạy tối thiểu 1 lần và có dấu ; ở cuối). break thoát ngay khỏi vòng lặp, continue bỏ qua phần còn lại của lượt hiện tại để sang lượt kế.',
          whyItMatters:
            'Bộ câu hỏi cốt lõi của Chủ đề 4; chỉ cần nhầm 0 lần vs 1 lần hoặc nhầm break với continue là mất điểm ngay.',
        },
        {
          topic: 'Ký tự kết thúc \'\\0\' & hàm strcmp() == 0 (Đề 31, 33, 34)',
          whatLecturerSaid:
            'Chuỗi trong C là mảng ký tự kết thúc bằng ký tự null \'\\0\' (mã ASCII = 0), khác hẳn mảng số vốn phải quản lý độ dài bằng biến riêng. Hàm strcmp(s1, s2) trả về 0 khi hai chuỗi bằng nhau.',
          whyItMatters:
            'Hiểu sai \'\\0\' hoặc viết if (strcmp(s1, s2)) để kiểm tra bằng nhau là lỗi kinh điển trong cả lý thuyết và bài tập chuỗi.',
        },
        {
          topic: 'Phân biệt struct vs union & toán tử . vs -> (Đề 36, 39)',
          whatLecturerSaid:
            'struct cấp vùng nhớ riêng cho từng thành phần, còn union cho tất cả thành phần dùng chung một vùng nhớ nên kích thước bằng thành phần lớn nhất. Truy xuất qua biến dùng dấu chấm (.), qua con trỏ dùng mũi tên (->).',
          whyItMatters:
            'Hai điểm phân hóa trọng tâm của Chủ đề 6; giám khảo rất hay hỏi sâu về bản chất cấp phát bộ nhớ của union.',
        },
        {
          topic: 'Học theo 6 chủ đề & Luyện nói thành câu hoàn chỉnh',
          whatLecturerSaid:
            'Không học thuộc lòng theo thứ tự đề 1–40 mà học gom theo 6 chủ đề, gắn Câu 1 với bài tập Câu 2 cùng chủ đề và tập nói to thành câu hoàn chỉnh trong 1–2 phút.',
          whyItMatters:
            'Giúp ghi nhớ theo hệ thống, phản xạ tự nhiên khi giám khảo đảo ý hỏi và phân bổ đúng trọng tâm điểm 2/8.',
        },
      ],
      predictedQuestions: [
        {
          id: 'c-de-01',
          difficulty: 'Cơ bản',
          question: 'Đề 01: Trình bày các bước cơ bản để giải quyết một bài toán bằng máy tính.',
          modelAnswerOutline: [
            'Bước 1 — Xác định bài toán: làm rõ dữ liệu đầu vào (Input) và kết quả cần đạt (Output).',
            'Bước 2 — Xây dựng thuật toán: tìm phương pháp giải quyết theo từng bước rõ ràng.',
            'Bước 3 — Viết chương trình: cài đặt thuật toán bằng ngôn ngữ lập trình (như C).',
            'Bước 4 & 5 — Biên dịch, chạy thử với nhiều bộ test và hiệu chỉnh (debug) đến khi đúng yêu cầu.',
          ],
          mandatoryKeywords: ['Input / Output', 'thuật toán', 'viết chương trình', 'biên dịch', 'kiểm thử & debug'],
          commonTrap: 'Nhảy thẳng vào bước viết code mà bỏ qua bước xác định Input/Output và xây dựng thuật toán.',
        },
        {
          id: 'c-de-02',
          difficulty: 'Cơ bản',
          question: 'Đề 02: Nêu khái niệm giải thuật (thuật toán) và các tính chất cơ bản của một giải thuật.',
          modelAnswerOutline: [
            'Khái niệm: Giải thuật là một dãy hữu hạn các bước (chỉ dẫn) rõ ràng để giải quyết một bài toán.',
            'Tính xác định: mỗi bước phải rõ ràng, đơn nghĩa, không mơ hồ.',
            'Tính hữu hạn: phải dừng lại và kết thúc sau một số hữu hạn bước.',
            'Tính đúng đắn (cho kết quả chính xác), tính phổ dụng (áp dụng cho lớp bài toán) và tính hiệu quả (thời gian, bộ nhớ hợp lý).',
          ],
          mandatoryKeywords: ['dãy hữu hạn các bước', 'xác định', 'hữu hạn', 'đúng đắn', 'phổ dụng', 'hiệu quả'],
          commonTrap: 'Liệt kê các tính chất luôn mà quên nêu định nghĩa giải thuật trước, hoặc bỏ sót tính hữu hạn/xác định.',
        },
        {
          id: 'c-de-03',
          difficulty: 'Cơ bản',
          question: 'Đề 03: Trình bày các bước cơ bản khi viết và chạy một chương trình C.',
          modelAnswerOutline: [
            '1. Soạn thảo (Edit): viết mã nguồn chương trình vào tệp có phần mở rộng .c.',
            '2. Biên dịch (Compile): dịch mã nguồn .c sang mã đối tượng (object code), kiểm tra và báo lỗi cú pháp.',
            '3. Liên kết (Link): ghép các tệp mã đối tượng với thư viện chuẩn/ngoài thành tệp thực thi (.exe / binary).',
            '4. Thực thi (Run): nạp tệp thực thi vào bộ nhớ và chạy để quan sát kết quả.',
          ],
          mandatoryKeywords: ['Edit (.c)', 'Compile (mã đối tượng)', 'Link (thư viện)', 'Run (thực thi)'],
          commonTrap: 'Nói chung chung "viết code rồi bấm Run" mà bỏ qua khâu Compile và Link riêng biệt.',
        },
        {
          id: 'c-de-04',
          difficulty: 'Cơ bản',
          question: 'Đề 04: Nêu cấu trúc chung của một chương trình C (các thành phần chính).',
          modelAnswerOutline: [
            'Phần tiền xử lý (Preprocessor): các chỉ thị bắt đầu bằng # như #include, #define.',
            'Khai báo biến toàn cục và khai báo nguyên mẫu hàm (function prototype).',
            'Hàm main(): điểm bắt đầu thực thi bắt buộc của mọi chương trình C.',
            'Các hàm con (nếu có): bên trong mỗi hàm gồm khai báo biến cục bộ, các câu lệnh xử lý và lệnh return.',
          ],
          mandatoryKeywords: ['tiền xử lý (#include/#define)', 'biến toàn cục', 'prototype', 'hàm main()', 'return'],
          commonTrap: 'Quên nhấn mạnh hàm main() là điểm bắt đầu thực thi bắt buộc duy nhất của chương trình C.',
        },
        {
          id: 'c-de-05',
          difficulty: 'Phản biện',
          question: 'Đề 05: Phân biệt chức năng của trình biên dịch (Compiler) và trình liên kết (Linker).',
          modelAnswerOutline: [
            'Compiler: dịch từng tệp mã nguồn (.c) sang mã đối tượng (object code) và kiểm tra lỗi cú pháp.',
            'Linker: kết hợp các tệp đối tượng với các thư viện chuẩn/ngoài để tạo thành tệp thực thi hoàn chỉnh.',
            'Điểm phân biệt: Compiler làm việc độc lập trên từng file; Linker giải quyết tham chiếu hàm/biến giữa nhiều file và thư viện.',
          ],
          mandatoryKeywords: ['mã nguồn .c', 'mã đối tượng', 'lỗi cú pháp', 'thư viện', 'tệp thực thi', 'tham chiếu'],
          commonTrap: 'Gộp chung rằng "Compiler dịch thẳng ra file .exe" mà quên vai trò ghép thư viện của Linker.',
        },
        {
          id: 'c-de-06',
          difficulty: 'Cơ bản',
          question: 'Đề 06: Trình bày công dụng thư viện chuẩn <stdio.h> và hai hàm nhập/xuất thường dùng.',
          modelAnswerOutline: [
            '<stdio.h> (Standard Input/Output): thư viện chuẩn phục vụ các thao tác nhập/xuất dữ liệu với bàn phím, màn hình và tệp.',
            'Hàm printf(): dùng để xuất (in) dữ liệu có định dạng ra màn hình.',
            'Hàm scanf(): dùng để nhập dữ liệu có định dạng từ bàn phím vào biến (kèm toán tử & lấy địa chỉ).',
          ],
          mandatoryKeywords: ['Standard Input/Output', 'nhập/xuất', 'printf()', 'scanf()'],
          commonTrap: 'Quên toán tử & trước tên biến thông thường khi sử dụng scanf().',
        },
        {
          id: 'c-de-07',
          difficulty: 'Cơ bản',
          question: 'Đề 07: Trình bày các quy tắc đặt tên biến, tên hàm hợp lệ trong ngôn ngữ C.',
          modelAnswerOutline: [
            'Chỉ được chứa chữ cái (a–z, A–Z), chữ số (0–9) và dấu gạch dưới (_).',
            'Không được bắt đầu bằng chữ số và không chứa khoảng trắng hay ký tự đặc biệt.',
            'Không được trùng với từ khóa (keyword) của C như int, for, if, return...',
            'Có phân biệt chữ hoa và chữ thường (case-sensitive: sum khác Sum).',
          ],
          mandatoryKeywords: ['a-z, A-Z, 0-9, _', 'không bắt đầu bằng số', 'không trùng từ khóa', 'phân biệt hoa/thường'],
          commonTrap: 'Quên quy tắc phân biệt hoa/thường hoặc quên chuẩn bị sẵn 1 ví dụ tên hợp lệ và 1 ví dụ sai.',
        },
        {
          id: 'c-de-08',
          difficulty: 'Cơ bản',
          question: 'Đề 08: Kể tên các kiểu dữ liệu số nguyên cơ bản trong C và kích thước (số byte) của chúng.',
          modelAnswerOutline: [
            'char: 1 byte; short: 2 byte; int: thường 4 byte; long: 4 hoặc 8 byte (tùy hệ thống/trình biên dịch); long long: 8 byte.',
            'Mỗi kiểu đều có dạng unsigned (không dấu) cùng kích thước byte, chỉ lưu số không âm (>= 0) nên gấp đôi giới hạn dương.',
          ],
          mandatoryKeywords: ['char (1B)', 'short (2B)', 'int (4B)', 'long (4/8B)', 'long long (8B)', 'unsigned'],
          commonTrap: 'Nói cứng long luôn là 4 byte hoặc 8 byte mà không nhắc yếu tố phụ thuộc kiến trúc hệ thống và trình biên dịch.',
        },
        {
          id: 'c-de-09',
          difficulty: 'Cơ bản',
          question: 'Đề 09: Phân biệt kiểu dữ liệu số thực float và double trong ngôn ngữ C.',
          modelAnswerOutline: [
            'float (độ chính xác đơn — single precision): chiếm 4 byte, lưu khoảng 6–7 chữ số có nghĩa.',
            'double (độ chính xác kép — double precision): chiếm 8 byte, lưu khoảng 15–16 chữ số có nghĩa.',
            'Đánh đổi: double chính xác và phạm vi lớn hơn nhưng tốn gấp đôi bộ nhớ so với float.',
          ],
          mandatoryKeywords: ['float (4 byte)', 'double (8 byte)', '6–7 chữ số', '15–16 chữ số'],
          commonTrap: 'Nhầm lẫn số chữ số chính xác hoặc quên nêu kích thước byte của cả hai kiểu.',
        },
        {
          id: 'c-de-10',
          difficulty: 'Cơ bản',
          question: 'Đề 10: Trình bày khái niệm Biến, Hằng và hai cách khai báo hằng trong C.',
          modelAnswerOutline: [
            'Biến: vùng nhớ được đặt tên để lưu dữ liệu có thể thay đổi giá trị khi chạy (kiểu_dữ_liệu tên_biến;).',
            'Hằng: đại lượng lưu giá trị cố định, không thể thay đổi trong suốt chương trình.',
            'Hai cách khai báo hằng: chỉ thị tiền xử lý #define TEN GIA_TRI hoặc từ khóa const kiểu_dữ_liệu ten = giá_trị;.',
          ],
          mandatoryKeywords: ['biến (thay đổi được)', 'hằng (cố định)', '#define', 'const'],
          commonTrap: 'Chỉ nhớ const mà quên #define, hoặc đặt nhầm dấu chấm phẩy (;) ở cuối dòng #define.',
        },
        {
          id: 'c-de-11',
          difficulty: 'Vận dụng',
          question: 'Đề 11: Nêu cú pháp và ý nghĩa của toán tử ép kiểu (Type Casting) trong C; cho ví dụ.',
          modelAnswerOutline: [
            'Cú pháp ép kiểu tường minh: (kiểu_dữ_liệu) biểu_thức.',
            'Ý nghĩa: chủ động chuyển giá trị biến/biểu thức sang kiểu dữ liệu khác tại thời điểm tính toán.',
            'Ví dụ: (float)a / b để ép a sang float trước khi chia, tránh phép chia hai số nguyên bị mất phần thập phân.',
          ],
          mandatoryKeywords: ['(kiểu_dữ_liệu) biểu_thức', 'ép kiểu tường minh', '(float)a / b', 'ép kiểu ngầm định'],
          commonTrap: 'Viết sai thành (float)(a / b) khiến phép chia nguyên chạy xong trước rồi mới ép sang float.',
        },
        {
          id: 'c-de-12',
          difficulty: 'Cơ bản',
          question: 'Đề 12: Trình bày công dụng của toán tử sizeof và cho ví dụ minh họa.',
          modelAnswerOutline: [
            'Công dụng: trả về kích thước (tính bằng byte) mà một kiểu dữ liệu hoặc một biến đang chiếm trong bộ nhớ.',
            'Cú pháp: sizeof(kiểu_dữ_liệu) hoặc sizeof(tên_biến).',
            'Ví dụ: sizeof(int) trả về 4, sizeof(double) trả về 8 (trên hệ thống 64-bit phổ biến).',
          ],
          mandatoryKeywords: ['kích thước (byte)', 'sizeof(kiểu_dữ_liệu)', 'sizeof(biến)', 'toán tử'],
          commonTrap: 'Gọi nhầm sizeof là hàm thư viện thay vì toán tử (operator) của ngôn ngữ C.',
        },
        {
          id: 'c-de-13',
          difficulty: 'Vận dụng',
          question: 'Đề 13: Nêu ký hiệu định dạng (Format Specifier) cho int, float, double, char trong printf/scanf.',
          modelAnswerOutline: [
            '%d: dùng cho kiểu số nguyên int.',
            '%f: dùng cho kiểu float (cả printf và scanf); printf có thể dùng %f hoặc %lf cho double.',
            '%lf: bắt buộc dùng khi nhập kiểu double bằng scanf().',
            '%c: dùng cho kiểu ký tự char.',
          ],
          mandatoryKeywords: ['%d (int)', '%f (float)', '%lf (scanf double)', '%c (char)'],
          commonTrap: 'Dùng %f trong hàm scanf() để nhập biến kiểu double gây lỗi ghi sai vùng nhớ 8 byte.',
        },
        {
          id: 'c-de-14',
          difficulty: 'Vận dụng',
          question: 'Đề 14: Trình bày về kiểu dữ liệu char và cách lưu trữ ký tự trong bộ nhớ.',
          modelAnswerOutline: [
            'Kiểu char chiếm đúng 1 byte bộ nhớ dùng để lưu một ký tự đơn.',
            'Trong bộ nhớ, char lưu trữ mã ASCII dạng số nguyên tương ứng với ký tự đó (ví dụ "A" là 65, "a" là 97).',
            'Vì bản chất là số nguyên nên thực hiện được phép toán số học trên biến char (như c + 32 để đổi hoa sang thường).',
          ],
          mandatoryKeywords: ['1 byte', 'mã ASCII', 'số nguyên', 'phép toán số học'],
          commonTrap: 'Cho rằng máy tính lưu trực tiếp hình ảnh chữ cái hoặc quên nhắc kích thước 1 byte.',
        },
        {
          id: 'c-de-15',
          difficulty: 'Cơ bản',
          question: 'Đề 15: Trình bày cú pháp và nguyên lý hoạt động của câu lệnh rẽ nhánh if...else.',
          modelAnswerOutline: [
            'Cú pháp: if (điều_kiện) { khối_lệnh_1; } else { khối_lệnh_2; }.',
            'Nguyên lý: nếu điều_kiện đúng (giá trị khác 0) thì chạy khối_lệnh_1; nếu sai (bằng 0) thì chạy khối_lệnh_2.',
            'Nhánh else có thể lược bỏ khi chỉ cần xử lý trường hợp điều kiện đúng.',
          ],
          mandatoryKeywords: ['if (điều_kiện)', 'else', 'khác 0 là đúng', 'bằng 0 là sai'],
          commonTrap: 'Viết nhầm dấu = (phép gán) thành điều kiện so sánh trong ngoặc if thay vì ==.',
        },
        {
          id: 'c-de-16',
          difficulty: 'Cơ bản',
          question: 'Đề 16: Trình bày cú pháp và công dụng của câu lệnh rẽ nhánh switch...case.',
          modelAnswerOutline: [
            'Cú pháp: switch (biểu_thức) { case gt1: lệnh; break; ... default: lệnh; }.',
            'Công dụng: rẽ nhánh nhiều trường hợp rời rạc dựa trên giá trị của biểu thức kiểu nguyên hoặc ký tự.',
            'break dùng để thoát khỏi switch ngay sau khi chạy xong nhánh khớp; default chạy khi không khớp case nào.',
          ],
          mandatoryKeywords: ['switch(biểu_thức)', 'kiểu nguyên / ký tự', 'case', 'break', 'default'],
          commonTrap: 'Dùng switch...case cho biểu thức số thực (float/double) hoặc điều kiện khoảng giá trị.',
        },
        {
          id: 'c-de-17',
          difficulty: 'Cơ bản',
          question: 'Đề 17: Phân biệt câu lệnh if dạng thiếu và câu lệnh if dạng đủ trong C.',
          modelAnswerOutline: [
            'if dạng thiếu (if): chỉ có khối lệnh xử lý khi điều kiện đúng, không có nhánh else.',
            'if dạng đủ (if...else): có cả khối lệnh cho điều kiện đúng và nhánh else cho điều kiện sai.',
            'Điểm khác khi điều kiện sai: if dạng thiếu bỏ qua khối if và chạy tiếp lệnh kế sau.',
          ],
          mandatoryKeywords: ['if thiếu (1 nhánh)', 'if...else đủ (2 nhánh)', 'khi điều kiện sai'],
          commonTrap: 'Mô tả dài dòng mà không nêu trực tiếp hành vi khác nhau ở nhánh điều kiện sai.',
        },
        {
          id: 'c-de-18',
          difficulty: 'Vận dụng',
          question: 'Đề 18: Nêu cú pháp và ý nghĩa của toán tử điều kiện (toán tử ba ngôi ?:) trong C.',
          modelAnswerOutline: [
            'Cú pháp: điều_kiện ? giá_trị_nếu_đúng : giá_trị_nếu_sai.',
            'Ý nghĩa: trả về giá_trị_nếu_đúng nếu điều kiện đúng (khác 0), ngược lại trả về giá_trị_nếu_sai.',
            'Dùng để viết gọn cấu trúc if...else đơn giản khi gán giá trị (ví dụ int max = (a > b) ? a : b;).',
          ],
          mandatoryKeywords: ['3 toán hạng', 'điều_kiện ? đúng : sai', 'rút gọn if...else'],
          commonTrap: 'Đảo ngược thứ tự dấu ? và : hoặc nhầm vị trí biểu thức đúng và sai.',
        },
        {
          id: 'c-de-19',
          difficulty: 'Vận dụng',
          question: 'Đề 19: Nêu công dụng của từ khóa break trong câu lệnh switch...case và điều gì xảy ra nếu thiếu.',
          modelAnswerOutline: [
            'break dùng để thoát ngay lập tức khỏi khối lệnh switch sau khi xử lý xong một case.',
            'Nếu thiếu break sẽ xảy ra hiện tượng fall-through: chương trình trôi xuống chạy tiếp các case bên dưới mà không kiểm tra lại điều kiện, cho tới khi gặp break hoặc hết switch.',
          ],
          mandatoryKeywords: ['thoát khối switch', 'fall-through', 'rơi xuống các case dưới'],
          commonTrap: 'Chỉ nói "thiếu break bị lỗi" mà không giải thích được cơ chế chạy xuyên xuống các case dưới.',
        },
        {
          id: 'c-de-20',
          difficulty: 'Vận dụng',
          question: 'Đề 20: Trình bày cách sử dụng câu lệnh if lồng nhau (nested if) và cho ví dụ minh họa.',
          modelAnswerOutline: [
            'Khái niệm: đặt một câu lệnh if (hoặc if...else) nằm bên trong thân của một câu lệnh if khác.',
            'Mục đích: kiểm tra các điều kiện có quan hệ phụ thuộc nhiều tầng (thỏa điều kiện ngoài mới xét tiếp điều kiện trong).',
            'Ví dụ: kiểm tra n > 0 ở tầng ngoài, bên trong kiểm tra n % 2 == 0 để kết luận số dương chẵn hay lẻ.',
          ],
          mandatoryKeywords: ['if trong if', 'điều kiện phụ thuộc nhiều tầng', 'ngoặc nhọn {} rõ ràng'],
          commonTrap: 'Thiếu ngoặc nhọn {} khi lồng nhiều if...else gây lỗi ghép nhầm else (dangling else).',
        },
        {
          id: 'c-de-21',
          difficulty: 'Phản biện',
          question: 'Đề 21: Trình bày cú pháp vòng lặp for và thứ tự thực thi của các thành phần bên trong.',
          modelAnswerOutline: [
            'Cú pháp: for (khởi_tạo; điều_kiện; bước_nhảy) { khối_lệnh; }.',
            'Lần đầu tiên: chạy khởi_tạo (1 lần duy nhất) → kiểm tra điều_kiện → đúng thì chạy khối_lệnh.',
            'Sau mỗi lần lặp: chạy bước_nhảy → quay lại kiểm tra điều_kiện → lặp tiếp hoặc thoát.',
          ],
          mandatoryKeywords: ['khởi_tạo (1 lần)', 'điều_kiện (trước mỗi lượt)', 'bước_nhảy (sau thân vòng lặp)'],
          commonTrap: 'Nói nhầm rằng bước_nhảy chạy trước thân vòng lặp ngay ở lần lặp đầu tiên.',
        },
        {
          id: 'c-de-22',
          difficulty: 'Cơ bản',
          question: 'Đề 22: Trình bày cú pháp của vòng lặp while và vòng lặp do...while trong C.',
          modelAnswerOutline: [
            'while: while (điều_kiện) { khối_lệnh; } — kiểm tra điều kiện trước khi thực hiện thân vòng lặp.',
            'do...while: do { khối_lệnh; } while (điều_kiện); — thực hiện thân vòng lặp trước, kiểm tra điều kiện sau.',
            'Vòng lặp do...while luôn chạy thân vòng lặp ít nhất một lần và bắt buộc có dấu chấm phẩy (;) ở cuối.',
          ],
          mandatoryKeywords: ['while (điều_kiện) { ... }', 'do { ... } while (điều_kiện);', 'dấu ; cuối do...while'],
          commonTrap: 'Quên dấu chấm phẩy (;) ngay sau while (điều_kiện); của vòng lặp do...while.',
        },
        {
          id: 'c-de-23',
          difficulty: 'Cơ bản',
          question: 'Đề 23: Nêu sự khác nhau cơ bản giữa vòng lặp while và vòng lặp do...while.',
          modelAnswerOutline: [
            'while: kiểm tra điều kiện trước rồi mới chạy thân, nên có thể không chạy lần nào (0 lần) nếu điều kiện sai ngay từ đầu.',
            'do...while: thực hiện thân vòng lặp trước rồi mới kiểm tra điều kiện, nên luôn chạy tối thiểu 1 lần.',
          ],
          mandatoryKeywords: ['kiểm tra trước (0 lần)', 'kiểm tra sau (tối thiểu 1 lần)'],
          commonTrap: 'Nhầm lẫn số lần chạy tối thiểu của while là 1 lần hoặc quên mốc thời điểm kiểm tra điều kiện.',
        },
        {
          id: 'c-de-24',
          difficulty: 'Vận dụng',
          question: 'Đề 24: Nêu công dụng của lệnh break và lệnh continue trong vòng lặp.',
          modelAnswerOutline: [
            'break: thoát ngay lập tức khỏi vòng lặp hiện tại, không thực hiện các lần lặp còn lại.',
            'continue: bỏ qua các câu lệnh còn lại trong lần lặp hiện tại và chuyển ngay sang lần lặp kế tiếp.',
          ],
          mandatoryKeywords: ['break (thoát ngay vòng lặp)', 'continue (bỏ qua lượt hiện tại)'],
          commonTrap: 'Nhầm rằng continue cũng thoát hẳn vòng lặp như break, hoặc nhầm break thoát luôn cả vòng ngoài khi lồng nhau.',
        },
        {
          id: 'c-de-25',
          difficulty: 'Vận dụng',
          question: 'Đề 25: Trình bày khái niệm vòng lặp vô hạn và cách kiểm soát để tránh vòng lặp vô hạn.',
          modelAnswerOutline: [
            'Khái niệm: vòng lặp mà điều kiện dừng không bao giờ trở thành sai (luôn đúng).',
            'Nguyên nhân thường gặp: quên cập nhật biến điều khiển hoặc viết điều kiện dừng không thể đạt tới.',
            'Cách tránh: đảm bảo biến điều khiển thay đổi đúng hướng mỗi lượt lặp; dùng break khi cần thoát có điều kiện.',
          ],
          mandatoryKeywords: ['điều kiện luôn đúng', 'quên cập nhật biến điều khiển', 'break có điều kiện'],
          commonTrap: 'Chỉ nêu khái niệm mà không chỉ ra nguyên nhân phổ biến và cách phòng tránh.',
        },
        {
          id: 'c-de-26',
          difficulty: 'Cơ bản',
          question: 'Đề 26: Nêu ý nghĩa của ba thành phần trong câu lệnh for (khởi_tạo, điều_kiện, bước_nhảy).',
          modelAnswerOutline: [
            'khởi_tạo: gán giá trị ban đầu cho biến điều khiển vòng lặp, chạy duy nhất 1 lần.',
            'điều_kiện: biểu thức kiểm tra trước mỗi lần lặp; còn đúng thì lặp tiếp, sai thì dừng.',
            'bước_nhảy: cập nhật (tăng/giảm) giá trị biến điều khiển sau khi kết thúc mỗi lần lặp.',
          ],
          mandatoryKeywords: ['khởi_tạo (1 lần)', 'điều_kiện (trước mỗi lượt)', 'bước_nhảy (sau mỗi lượt)'],
          commonTrap: 'Nói chung chung tên 3 phần mà không chỉ rõ thời điểm chạy của từng thành phần.',
        },
        {
          id: 'c-de-27',
          difficulty: 'Vận dụng',
          question: 'Đề 27: Trình bày khái niệm vòng lặp lồng nhau (nested loop) và cho một ví dụ minh họa.',
          modelAnswerOutline: [
            'Khái niệm: một vòng lặp được đặt bên trong thân của một vòng lặp khác.',
            'Nguyên lý chạy: vòng lặp ngoài chạy 1 lần thì vòng lặp trong chạy hết toàn bộ số lần của nó.',
            'Ví dụ ứng dụng: duyệt mảng hai chiều (ma trận) hoặc in bảng cửu chương.',
          ],
          mandatoryKeywords: ['vòng lặp trong vòng lặp', 'ngoài 1 lần -> trong chạy hết', 'mảng 2 chiều / bảng cửu chương'],
          commonTrap: 'Tính sai tổng số lần lặp (phải là tích số lần vòng ngoài nhân số lần vòng trong).',
        },
        {
          id: 'c-de-28',
          difficulty: 'Cơ bản',
          question: 'Đề 28: Nêu khái niệm mảng một chiều và cách khai báo một mảng trong C.',
          modelAnswerOutline: [
            'Khái niệm: tập hợp các phần tử có cùng kiểu dữ liệu, được lưu trữ liên tiếp nhau trong bộ nhớ.',
            'Mỗi phần tử được truy xuất thông qua một chỉ số (index).',
            'Cú pháp khai báo: kiểu_dữ_liệu tên_mảng[số_phần_tử]; (ví dụ int a[100];).',
          ],
          mandatoryKeywords: ['cùng kiểu dữ liệu', 'lưu liên tiếp', 'chỉ số (index)', 'kiểu tên_mảng[số_phần_tử];'],
          commonTrap: 'Quên đặc điểm các phần tử phải cùng kiểu dữ liệu và nằm liên tiếp nhau trong bộ nhớ.',
        },
        {
          id: 'c-de-29',
          difficulty: 'Cơ bản',
          question: 'Đề 29: Trình bày cách khai báo và khởi tạo một mảng hai chiều trong C.',
          modelAnswerOutline: [
            'Khai báo: kiểu_dữ_liệu tên_mảng[số_dòng][số_cột];.',
            'Khởi tạo: kiểu_dữ_liệu tên_mảng[][cols] = { {hàng1}, {hàng2}, ... }; (có thể bỏ số dòng nhưng bắt buộc ghi số cột).',
            'Truy xuất phần tử qua hai chỉ số: tên_mảng[i][j].',
          ],
          mandatoryKeywords: ['tên_mảng[số_dòng][số_cột]', 'bắt buộc ghi số cột', 'tên_mảng[i][j]'],
          commonTrap: 'Bỏ trống cả số cột khi khởi tạo mảng hai chiều hoặc nhầm thứ tự chỉ số dòng trước cột sau.',
        },
        {
          id: 'c-de-30',
          difficulty: 'Cơ bản',
          question: 'Đề 30: Nêu khái niệm chuỗi ký tự (string) trong C và cách khai báo một chuỗi.',
          modelAnswerOutline: [
            'Khái niệm: chuỗi ký tự (string) trong C là một mảng các ký tự, kết thúc bằng ký tự null \'\\0\'.',
            'Khai báo mảng cố định: char tên_chuỗi[kích_thước];.',
            'Khai báo bằng con trỏ: char *tên_chuỗi;.',
          ],
          mandatoryKeywords: ['mảng ký tự', 'kết thúc bằng \\0', 'char tên_chuỗi[kích_thước];', 'char *tên_chuỗi;'],
          commonTrap: 'Quên nêu ký tự kết thúc \'\\0\' trong định nghĩa chuỗi của C.',
        },
        {
          id: 'c-de-31',
          difficulty: 'Vận dụng',
          question: 'Đề 31: Trình bày công dụng của các hàm thư viện <string.h>: strlen, strcpy, strcmp.',
          modelAnswerOutline: [
            'strlen(s): trả về độ dài chuỗi s (không tính ký tự \'\\0\').',
            'strcpy(dest, src): sao chép nội dung chuỗi src vào chuỗi dest.',
            'strcmp(s1, s2): so sánh hai chuỗi theo ASCII; trả về 0 nếu bằng nhau, khác 0 nếu khác nhau.',
          ],
          mandatoryKeywords: ['<string.h>', 'strlen (không tính \\0)', 'strcpy(dest, src)', 'strcmp == 0 nếu bằng nhau'],
          commonTrap: 'Viết if (strcmp(s1, s2)) để kiểm tra bằng nhau — thực tế bằng nhau trả về 0 nên phải viết strcmp(s1, s2) == 0.',
        },
        {
          id: 'c-de-32',
          difficulty: 'Cơ bản',
          question: 'Đề 32: Nêu cách truy xuất một phần tử của mảng thông qua chỉ số (index).',
          modelAnswerOutline: [
            'Cú pháp: tên_mảng[chỉ_số].',
            'Chỉ số trong C bắt đầu từ 0, nên phần tử đầu tiên là tên_mảng[0].',
            'Chỉ số hợp lệ nằm trong khoảng từ 0 đến (số_phần_tử - 1).',
          ],
          mandatoryKeywords: ['tên_mảng[chỉ_số]', 'bắt đầu từ 0', '0 đến (số_phần_tử - 1)'],
          commonTrap: 'Nhầm chỉ số bắt đầu từ 1 hoặc truy xuất quá giới hạn n - 1 gây lỗi ngoài biên mảng.',
        },
        {
          id: 'c-de-33',
          difficulty: 'Vận dụng',
          question: 'Đề 33: Trình bày về ký tự kết thúc chuỗi (ký tự null \'\\0\') và ý nghĩa của nó.',
          modelAnswerOutline: [
            '\'\\0\' là ký tự null, có mã ASCII bằng 0.',
            'Dùng để đánh dấu điểm kết thúc của một chuỗi ký tự trong bộ nhớ.',
            'Các hàm xử lý chuỗi (strlen, strcpy, printf với %s...) dựa vào \'\\0\' để biết chuỗi kết thúc ở đâu.',
          ],
          mandatoryKeywords: ["ký tự null '\\0'", 'mã ASCII bằng 0', 'đánh dấu kết thúc chuỗi', 'strlen / printf(%s)'],
          commonTrap: 'Nhầm ký tự \'\\0\' (ASCII 0) với ký tự chữ số \'0\' (ASCII 48), hoặc quên dành thêm 1 byte cho \'\\0\'.',
        },
        {
          id: 'c-de-34',
          difficulty: 'Phản biện',
          question: 'Đề 34: Nêu sự khác nhau giữa mảng số và chuỗi ký tự trong C.',
          modelAnswerOutline: [
            'Mảng số: tập hợp các phần tử kiểu số, không có ký tự đánh dấu kết thúc đặc biệt ở cuối.',
            'Độ dài mảng số phải được lưu và quản lý riêng bằng một biến đếm (như biến n).',
            'Chuỗi ký tự: mảng ký tự có thêm ký tự \'\\0\' ở cuối để đánh dấu kết thúc, nên xác định được độ dài tự động bằng strlen().',
          ],
          mandatoryKeywords: ['không có ký tự kết thúc', 'biến độ dài riêng', "ký tự '\\0' ở cuối", 'strlen()'],
          commonTrap: 'Chỉ nói "một bên lưu số, một bên lưu chữ" mà không giải thích cơ chế đánh dấu kết thúc và quản lý độ dài.',
        },
        {
          id: 'c-de-35',
          difficulty: 'Cơ bản',
          question: 'Đề 35: Nêu khái niệm kiểu dữ liệu struct và cách khai báo một kiểu struct trong C.',
          modelAnswerOutline: [
            'struct: kiểu dữ liệu do người dùng tự định nghĩa, gom nhóm nhiều thành phần (field) có thể khác kiểu dữ liệu.',
            'Khai báo kiểu: struct tên_struct { kiểu thành_phần_1; kiểu thành_phần_2; ... };.',
            'Tạo biến từ kiểu đã khai báo: struct tên_struct tên_biến;.',
          ],
          mandatoryKeywords: ['người dùng tự định nghĩa', 'nhiều thành phần khác kiểu', 'struct tên_struct { ... };'],
          commonTrap: 'Quên dấu chấm phẩy (;) ở cuối dấu ngoặc nhọn đóng } khi khai báo kiểu struct.',
        },
        {
          id: 'c-de-36',
          difficulty: 'Vận dụng',
          question: 'Đề 36: Trình bày cách truy xuất các thành phần (member) của một biến kiểu struct.',
          modelAnswerOutline: [
            'Với biến struct thông thường: dùng toán tử chấm (.) → biến_struct.tên_thành_phần.',
            'Với con trỏ trỏ đến struct: dùng toán tử mũi tên (->) → con_trỏ->tên_thành_phần.',
            'Bản chất: con_trỏ->x tương đương hoàn toàn với (*con_trỏ).x.',
          ],
          mandatoryKeywords: ['toán tử chấm (.)', 'toán tử mũi tên (->)', '(*con_trỏ).x'],
          commonTrap: 'Dùng dấu chấm (.) trực tiếp lên con trỏ struct hoặc quên ngoặc tròn trong (*con_trỏ).x.',
        },
        {
          id: 'c-de-37',
          difficulty: 'Cơ bản',
          question: 'Đề 37: Nêu công dụng của từ khóa typedef trong C và cho ví dụ minh họa.',
          modelAnswerOutline: [
            'typedef dùng để đặt một tên gọi khác (bí danh / alias) cho một kiểu dữ liệu đã có.',
            'Giúp khai báo biến ngắn gọn, dễ đọc hơn, đặc biệt với các kiểu struct, union hoặc enum phức tạp.',
            'Ví dụ: typedef struct { ... } SinhVien; giúp khai báo SinhVien sv; thay vì struct SinhVien sv;.',
          ],
          mandatoryKeywords: ['đặt bí danh (alias)', 'khai báo ngắn gọn', 'typedef struct { ... } SinhVien;'],
          commonTrap: 'Hiểu nhầm rằng typedef tạo ra một kiểu dữ liệu hoàn toàn mới thay vì đặt bí danh cho kiểu có sẵn.',
        },
        {
          id: 'c-de-38',
          difficulty: 'Cơ bản',
          question: 'Đề 38: Trình bày khái niệm kiểu dữ liệu enum và cho một ví dụ minh họa.',
          modelAnswerOutline: [
            'enum (kiểu liệt kê): tập hợp các hằng số nguyên có tên gợi nhớ, giúp mã nguồn dễ đọc.',
            'Khai báo: enum tên_enum { GIÁ_TRỊ_1, GIÁ_TRỊ_2, ... };.',
            'Mặc định giá trị đầu tiên là 0, các giá trị tiếp theo tăng dần thêm 1.',
            'Ví dụ: enum XepLoai { YEU, TRUNG_BINH, KHA, GIOI }; (YEU=0, TRUNG_BINH=1, ...).',
          ],
          mandatoryKeywords: ['kiểu liệt kê', 'hằng số nguyên', 'mặc định từ 0 tăng dần 1', 'enum XepLoai'],
          commonTrap: 'Nghĩ rằng giá trị của các phần tử enum là chuỗi ký tự thay vì hằng số nguyên.',
        },
        {
          id: 'c-de-39',
          difficulty: 'Phản biện',
          question: 'Đề 39: Nêu sự khác nhau giữa kiểu dữ liệu struct và union trong C.',
          modelAnswerOutline: [
            'struct: mỗi thành phần có vùng nhớ riêng biệt; kích thước struct = tổng kích thước các thành phần.',
            'union: tất cả các thành phần dùng chung một vùng nhớ; kích thước union = kích thước của thành phần lớn nhất.',
            'Hệ quả: trong union tại một thời điểm chỉ có một thành phần mang giá trị hợp lệ.',
          ],
          mandatoryKeywords: ['vùng nhớ riêng', 'dùng chung một vùng nhớ', 'thành phần lớn nhất', '1 thành phần hợp lệ'],
          commonTrap: 'Nghĩ rằng có thể lưu và đọc đồng thời nhiều thành phần khác nhau trong cùng một biến union.',
        },
        {
          id: 'c-de-40',
          difficulty: 'Vận dụng',
          question: 'Đề 40: Trình bày cách khai báo và sử dụng mảng các cấu trúc (array of struct) trong C.',
          modelAnswerOutline: [
            'Khai báo: struct tên_struct tên_mảng[số_phần_tử];.',
            'Truy xuất phần tử struct thứ i: tên_mảng[i].',
            'Truy xuất thành phần của phần tử thứ i: tên_mảng[i].tên_thành_phần.',
            'Dùng để quản lý danh sách nhiều đối tượng có cùng cấu trúc (ví dụ danh sách sinh viên).',
          ],
          mandatoryKeywords: ['struct tên_struct mảng[n];', 'tên_mảng[i]', 'tên_mảng[i].tên_thành_phần', 'danh sách sinh viên'],
          commonTrap: 'Đặt sai vị trí chỉ số [i] sau tên thành phần (như ds.diem[i] thay vì ds[i].diem).',
        },
      ],
      trapWarnings: [
        {
          mistake: 'Đặt tên biến trùng từ khóa, bắt đầu bằng chữ số hoặc chứa khoảng trắng (Đề 7)',
          howToAvoid:
            'Nhớ quy tắc 3 phần: chỉ dùng [a-z, A-Z, 0-9, _], không bắt đầu bằng số, không trùng keyword và chú ý phân biệt hoa/thường.',
        },
        {
          mistake: 'Ép kiểu sai vị trí thành (float)(a / b) hoặc quên %lf khi scanf biến double (Đề 11, 13)',
          howToAvoid:
            'Luôn đặt (float) ngay trước 1 toán hạng: (float)a / b. Khi đọc bằng scanf cho double phải ghi "%lf".',
        },
        {
          mistake: 'Quên dấu ; cuối do...while hoặc nhầm kết quả trả về == 0 của hàm strcmp() (Đề 22, 31)',
          howToAvoid:
            'Nhớ cấu trúc chuẩn do { ... } while (điều_kiện); và kiểm tra hai chuỗi bằng nhau phải viết strcmp(s1, s2) == 0.',
        },
        {
          mistake: 'Nhầm cơ chế cấp phát bộ nhớ của union với struct hoặc dùng sai dấu . và -> (Đề 36, 39)',
          howToAvoid:
            'Chốt ngắn gọn: struct = vùng nhớ riêng cho từng thành phần; union = dùng chung 1 vùng nhớ kích thước bằng thành phần lớn nhất. Biến thường dùng (.), con trỏ dùng (->).',
        },
        {
          mistake: 'Học thuộc lòng từng chữ trên slide dẫn tới nói vấp khi giám khảo đổi cách hỏi',
          howToAvoid:
            'Học theo 6 nhóm chủ đề, tập diễn đạt mỗi đề bằng 2–3 câu nói tự nhiên của mình theo công thức: Định nghĩa/Cú pháp -> Ý nghĩa -> 1 ví dụ ngắn.',
        },
        {
          mistake: 'Trả lời Câu 1 quá dài (5–7 phút) làm mất thời gian bảo vệ Câu 2 thực hành (8 điểm)',
          howToAvoid:
            'Canh đồng hồ khi tự luyện: chốt Câu 1 lý thuyết gọn trong 1–2 phút, đi thẳng vào các từ khóa cốt lõi rồi chuyển sang bài tập lập trình.',
        },
      ],
      deliveryTips: [
        'Học theo từng chủ đề (6 nhóm) và ôn song song Câu 1 lý thuyết với bài tập lập trình Câu 2 của cùng chủ đề.',
        'Luôn bắt đầu bằng khái niệm hoặc cú pháp chuẩn, sau đó mới giải thích chi tiết và cho ví dụ minh họa.',
        'Giữ nhịp trả lời Câu 1 trong 1–2 phút, luyện nói to thành câu hoàn chỉnh thay vì đọc gạch đầu dòng rời rạc.',
        'Với Chủ đề 3–4 (rẽ nhánh, vòng lặp), vừa đọc cú pháp vừa nói rõ luồng chạy và thời điểm kiểm tra điều kiện; với Chủ đề 5–6 (chuỗi, struct/union), luôn nhắc tới \'\\0\' và cách cấp phát bộ nhớ.',
      ],
    },
  },
];
