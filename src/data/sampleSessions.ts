import type { LectureSession } from '../types/lecture';
import { attachCExerciseCode } from './cExerciseCode';

export const SAMPLE_SESSIONS: LectureSession[] = [
  {
    id: 'electrical-eng-kncb-part1',
    courseName: 'Kỹ thuật điện',
    sessionTitle: 'Trọn bộ Vấn Đáp Khái Niệm Cơ Bản — Lý thuyết (Câu 1–5 · 2đ) & Bài tập (Bài 1–5 · 8đ)',
    lecturerName: 'Bộ môn Kỹ thuật điện',
    createdAt: '2026-12-17T01:30:00.000Z',
    updatedAt: '2026-12-17T11:46:00.000Z',
    slideCount: 26,
    durationLabel: '40:51',
    rawTranscript:
      '[PHẦN 1 — LÝ THUYẾT LT-1 KHÁI NIỆM CƠ BẢN (5 CÂU · 2Đ/CÂU) — 16:36]\n' +
      'Câu 1 LT (Nhánh – Nút – Vòng & Hình 1.1): Nhánh gồm các phần tử nối tiếp có cùng một dòng điện chạy qua; Nút là chỗ gặp nhau của từ ba nhánh trở lên; Vòng là lối đi khép kín qua các nhánh. Hình 1.1 (MF, ĐC, Đ): 3 nhánh (1 MF, 2 ĐC, 3 Đ), 2 nút (A, B), 3 vòng (a, b, c); số vòng độc lập = nhánh − nút + 1.\n' +
      'Câu 2 LT (Chiều thực & chiều dương quy ước): Chiều dòng điện quy ước là chiều chuyển động điện tích dương; chiều điện áp từ điện thế cao đến thấp (u_AB = φ_A − φ_B). Với mạch AC đổi chiều phải chọn chiều dương tùy ý; kết quả dương ⇒ trùng chiều đã vẽ, kết quả âm ⇒ ngược chiều đã vẽ.\n' +
      'Câu 3 LT (Dấu công suất p = ui): Khi chọn chiều i và u trên nhánh trùng nhau ⇒ p = u·i: p > 0 nhận năng lượng (tải), p < 0 phát năng lượng (nguồn). Nếu chọn chiều i và u ngược nhau thì kết luận dấu đảo ngược.\n' +
      'Câu 4 LT (Thông số R, L, C): Điện trở R: u_R = R·i, p_R = R·i², tiêu tán năng lượng A = ∫R·i²dt. Điện cảm L: u_L = L·di/dt, p_L = u_L·i, tích lũy từ trường W_M = ½·L·i². Điện dung C: i = C·du_C/dt, p_C = u_C·i, tích lũy điện trường W_E = ½·C·u_C².\n' +
      'Câu 5 LT (Định luật Kirchhoff 1 & 2): ĐL1: Σi = 0 tại nút (tính chất liên tục — không tích lũy điện tích). ĐL2: Σu = Σe theo vòng kín (tính chất thế của mạch điện). Vai trò chung: diễn tả đầy đủ quan hệ dòng–áp, là cơ sở giải mạch.\n\n' +
      '[PHẦN 2 — BÀI TẬP BT-1 KHÁI NIỆM CƠ BẢN (BÀI 1–5 · 8Đ/BÀI: THÔNG HIỂU 2Đ + VẬN DỤNG 3Đ + VẬN DỤNG CAO 3Đ) — 24:15]\n' +
      'Bài 1 (Nhánh nguồn E, R₀ — U₀ = 230 V, có tải U = 215 V, I = 15 A):\n' +
      '- Lệnh 1 (2đ): Sơ đồ E nối tiếp R₀, dòng I ra từ cực dương cùng chiều E ⇒ U = E − R₀·I.\n' +
      '- Lệnh 2 (3đ): E = U₀ = 230 V; R₀ = (E − U)/I = 1 Ω; P_ng = 3450 W; P_t = 3225 W; ΔP = 225 W (3450 − 225 = 3225 ✓).\n' +
      '- Lệnh 3 (3đ): Phối hợp trở kháng R_t = R₀ = 1 Ω ⇒ I = 115 A, P_max = E²/(4R₀) = 13 225 W; nhận xét dòng 115 A vượt xa khả năng chịu tải thực tế.\n\n' +
      'Bài 2 (Lò điện trở — P = 4,5 kW, U = 220 V):\n' +
      '- Lệnh 1 (2đ): Sơ đồ một điện trở thuần R; u_R = R·i, p = R·i², A = ∫R·i² dt (chỉ tiêu tán, không tích lũy).\n' +
      '- Lệnh 2 (3đ): I = P/U ≈ 20,45 A; R = U²/P ≈ 10,76 Ω (kiểm tra chéo U/I ≈ 10,76 Ω).\n' +
      '- Lệnh 3 (3đ): t = 720 giờ/tháng; k = 0,6 ⇒ A = 1944 kWh (4 860 000 đ); k = 0,4 ⇒ A\' = 1296 kWh (3 240 000 đ); giảm ≈ 33,3% đúng bằng tỉ lệ giảm của k.\n\n' +
      'Bài 3 (Tụ điện thực g song song C — U = 150 V ⇒ dòng rò 1,5 μA; ΔU = 20 V ⇒ Δq = 2×10⁻⁵ C):\n' +
      '- Lệnh 1 (2đ): g tiêu tán năng lượng (dòng rò điện môi), C tích lũy điện trường (i_C = C·du_C/dt); DC xác lập tụ hở mạch, chỉ g dẫn dòng.\n' +
      '- Lệnh 2 (3đ): g = I/U = 0,01 μS; C = Δq/ΔU = 1 μF.\n' +
      '- Lệnh 3 (3đ): AC biên độ U_m = 150 V ⇒ P_tb = ½·g·U_m² = 112,5 μW; DC cùng U = 150 V ⇒ P_DC = 225 μW (P_tb = ½ P_DC do trung bình sin² = ½).\n\n' +
      'Bài 4 (Mạch RC nối tiếp — i(t) = 8e⁻⁴⁰⁰ᵗ A, tụ chưa tích điện, U = 80 V):\n' +
      '- Lệnh 1 (2đ): u_R = R·i; i = C·du_C/dt hay u_C = (1/C)∫i dt + u_C(0); W_E = ½·C·u_C².\n' +
      '- Lệnh 2 (3đ): Q = 8/400 = 0,02 C; u_C(∞) = U = 80 V ⇒ C = 250 μF; u_C(t) = 80(1 − e⁻⁴⁰⁰ᵗ) V; u_R(t) = 80e⁻⁴⁰⁰ᵗ V.\n' +
      '- Lệnh 3 (3đ): K2: u_R + u_C = 80 V ✓; khi u_C = 80%×80 = 64 V ⇒ W_E = 0,512 J; τ = 1/400 = 2,5 ms = R·C ⇒ R = 10 Ω.\n\n' +
      'Bài 5 (Nút K — ba nhánh Kirchhoff: e₁ = 24 V, e₂ = 12 V, R₁ = 4 Ω, R₃ = 6 Ω, nhánh 2 cuộn cảm L, i₃ = 1,5 A):\n' +
      '- Lệnh 1 (2đ): K1: ΣI_(nút) = 0; K2: ΣΔU_(vòng) = Σe_(vòng); tại nút K: i₁ = i₂ + i₃.\n' +
      '- Lệnh 2 (3đ): Vòng nhánh 1–3: R₁·i₁ + R₃·i₃ = e₁ − e₂ ⇒ 4i₁ + 9 = 12 ⇒ i₁ = 0,75 A.\n' +
      '- Lệnh 3 (3đ): i₂ = −0,75 A; P_e1 phát = 18 W; P_nhận = 2,25 + 13,5 + 18 = 33,75 W; chênh 15,75 W do cuộn cảm L giải phóng năng lượng từ trường bù vào mạch.\n\n' +
      'Tổng kết bí quyết vấn đáp KNCB: Định nghĩa chuẩn + vẽ sơ đồ trước + nêu điều kiện áp dụng + liên hệ ý nghĩa vật lý + luôn kiểm chứng cân bằng công suất / K2.',
    summary:
      'Trọn bộ ôn thi vấn đáp Kỹ thuật điện phần Khái niệm cơ bản (10 điểm): ghép trọn 5 câu Lý thuyết LT-1 (Câu 1–5 · 2đ/câu) đi kèm 5 Bài tập BT-1 tương ứng (Bài 1–5 · 8đ/bài) gồm Nhánh nguồn E–R₀, Lò điện trở, Tụ điện thực g // C, Mạch quá độ RC và Mạch 3 nhánh Kirchhoff.',
    slideNotes: [
      {
        slideNumber: 'Bài 1 · Lý thuyết A (1đ)',
        title: 'Câu 1 LT (Phần A · 1đ): Khái niệm Nhánh – Nút – Vòng',
        keyPoints: [
          'Nhánh: Bộ phận của mạch điện gồm các phần tử nối tiếp nhau, trong đó có CÙNG MỘT dòng điện chạy qua.',
          'Nút: Chỗ gặp nhau của TỪ BA NHÁNH TRỞ LÊN.',
          'Vòng: Lối đi khép kín qua các nhánh.',
        ],
        formulasOrTerms: ['Cùng một dòng điện (Nhánh)', 'Từ ba nhánh trở lên (Nút)', 'Lối đi khép kín (Vòng)'],
        lecturerAddition:
          'Đọc đúng thứ tự 3 định nghĩa và nhấn mạnh 3 cụm từ khóa = 1đ; vẽ nhanh 1 mạch minh họa trên nháp trước khi trả lời phần áp dụng.',
      },
      {
        slideNumber: 'Bài 1 · Lý thuyết B (1đ)',
        title: 'Câu 1 LT (Phần B · 1đ): Áp dụng vào mạch Hình 1.1',
        keyPoints: [
          'Mạch Hình 1.1 gồm nguồn MF, tải ĐC và bóng đèn Đ nối giữa hai điểm A và B.',
          'Xác định được: 3 nhánh (1 MF, 2 ĐC, 3 Đ), 2 nút (A, B) và 3 vòng (a, b, c).',
          'Với mạch phẳng liên thông tổng quát: số vòng độc lập = nhánh − nút + 1.',
        ],
        formulasOrTerms: ['3 nhánh (1, 2, 3)', '2 nút (A, B)', '3 vòng (a, b, c)'],
        lecturerAddition:
          'Giám khảo rất hay hỏi vặn điểm nối chỉ có 2 nhánh có phải nút không — trả lời dứt khoát không phải nút.',
      },
      {
        slideNumber: 'Bài 1 · Lệnh 1',
        title: 'Bài 1 — Thông hiểu (2đ): Sơ đồ thay thế và định luật Ôm nhánh nguồn',
        keyPoints: [
          'Vẽ sơ đồ thay thế: sức điện động E nối tiếp điện trở trong R₀, hai đầu ra nối với tải qua hai cực máy phát.',
          'Xác định chiều dòng điện I đi ra khỏi cực dương của nguồn, cùng chiều với E.',
          'Viết phương trình Ôm cho nhánh nguồn: U = E − R₀·I (R₀·I là điện áp rơi bên trong nguồn).',
        ],
        formulasOrTerms: ['U = E − R₀·I', 'Sơ đồ: E nối tiếp R₀'],
        lecturerAddition:
          'Vẽ sơ đồ TRƯỚC khi viết công thức — giám khảo chấm cả cách trình bày và chiều dòng điện.',
      },
      {
        slideNumber: 'Bài 1 · Lệnh 2',
        title: 'Bài 1 — Vận dụng (3đ): Xác định E, R₀ và công suất nguồn – tải',
        keyPoints: [
          'Không tải I = 0 nên không có sụt áp trong nguồn ⇒ E = U₀ = 230 V.',
          'Có tải (U = 215 V, I = 15 A): R₀ = (E − U)/I = (230 − 215)/15 = 1 Ω.',
          'P_ng = E·I = 3450 W; P_t = U·I = 3225 W; tổn hao bên trong ΔP = R₀·I² = 225 W.',
        ],
        formulasOrTerms: ['E = 230 V', 'R₀ = 1 Ω', 'P_ng = 3450 W', 'P_t = 3225 W'],
        lecturerAddition:
          'Luôn kiểm tra cân bằng công suất P_ng − ΔP = P_t (3450 − 225 = 3225 W ✓) trước khi chốt đáp số.',
      },
      {
        slideNumber: 'Bài 1 · Lệnh 3',
        title: 'Bài 1 — Vận dụng cao (3đ): Tìm R_t để P_t cực đại (phối hợp trở kháng)',
        keyPoints: [
          'Viết P_t = I²·R_t = E²·R_t / (R₀ + R_t)²; lấy đạo hàm dP_t / dR_t = 0 ⇒ R_t = R₀ = 1 Ω.',
          'Thay số: I = E/(2R₀) = 115 A ⇒ P_max = E²/(4R₀) = 13 225 W.',
          'Nhận xét bắt buộc: dòng 115 A vượt xa khả năng chịu tải thực tế của máy phát ⇒ chỉ là điều kiện lý thuyết.',
        ],
        formulasOrTerms: ['R_t = R₀ = 1 Ω', 'P_max = 13 225 W', 'I = 115 A'],
        lecturerAddition:
          'Câu vận dụng cao luôn cần câu NHẬN XÉT thực tế — thiếu nhận xét quá tải 115 A sẽ mất điểm.',
      },
      {
        slideNumber: 'Bài 2 · Lý thuyết (2đ)',
        title: 'Câu 2 LT: Chiều thực và chiều dương quy ước',
        keyPoints: [
          'a) Chiều thực (0,5đ): dòng điện quy ước là chiều chuyển động điện tích dương; điện áp quy ước từ điện thế cao đến thấp (u_AB = φ_A − φ_B).',
          'b) Chiều dương tùy ý (0,75đ): mạch AC đổi chiều theo thời gian không biết trước chiều thực ⇒ tùy ý chọn chiều dòng, áp trước khi giải.',
          'c) Ý nghĩa kết quả (0,75đ): kết quả dương ⇒ trùng chiều đã vẽ; kết quả âm ⇒ ngược chiều đã vẽ (quy ước không làm sai bản chất vật lý).',
        ],
        formulasOrTerms: ['u_AB = φ_A − φ_B', 'Dương ⇒ trùng chiều', 'Âm ⇒ ngược chiều'],
        lecturerAddition:
          'Chốt rõ bản chất: dấu kết quả tự "chỉnh" lại chiều thực cho quy ước ban đầu.',
      },
      {
        slideNumber: 'Bài 2 · Đề bài',
        title: 'Lò điện trở (P = 4,5 kW, U = 220 V)',
        keyPoints: [
          'Cho lò điện trở có P = 4,5 kW, U = 220 V.',
          'Lệnh 1 (2đ): Vẽ sơ đồ thay thế; nêu quan hệ P, U, I, R của phần tử thuần trở.',
          'Lệnh 2 (3đ): Tính dòng điện và điện trở của lò.',
          'Lệnh 3 (3đ): Tính điện năng tiêu thụ trong tháng (k = 0,6) và chi phí; so sánh khi k = 0,4.',
        ],
        formulasOrTerms: ['P = 4,5 kW = 4500 W', 'U = 220 V', 'k = 0,6 vs k = 0,4'],
        lecturerAddition:
          'Đổi kW sang W khi tính I và R, giữ đơn vị kW khi tính điện năng kWh.',
      },
      {
        slideNumber: 'Bài 2 · Lệnh 1',
        title: 'Bài 2 — Thông hiểu (2đ): Sơ đồ thay thế và quan hệ phần tử thuần trở',
        keyPoints: [
          'Sơ đồ thay thế của lò điện trở chỉ gồm một điện trở thuần R.',
          'Quan hệ tức thời u_R = R·i; công suất tức thời p = u_R·i = R·i²; điện năng A = ∫R·i² dt.',
        ],
        formulasOrTerms: ['u_R = R·i', 'p = R·i²', 'A = ∫R·i² dt'],
        lecturerAddition:
          'Phần tử thuần trở không tích lũy năng lượng, chỉ tiêu tán — nhấn mạnh điểm này khi so sánh với L, C.',
      },
      {
        slideNumber: 'Bài 2 · Lệnh 2',
        title: 'Bài 2 — Vận dụng (3đ): Tính dòng điện I và điện trở R của lò',
        keyPoints: [
          'Từ P = U·I ⇒ I = P/U = 4500/220 ≈ 20,45 A.',
          'Từ P = U²/R ⇒ R = U²/P = 220²/4500 ≈ 10,76 Ω.',
        ],
        formulasOrTerms: ['I ≈ 20,45 A', 'R ≈ 10,76 Ω'],
        lecturerAddition:
          'Kiểm tra chéo nhanh: R = U/I = 220/20,45 ≈ 10,76 Ω — tăng độ tin cậy khi vấn đáp.',
      },
      {
        slideNumber: 'Bài 2 · Lệnh 3',
        title: 'Bài 2 — Vận dụng cao (3đ): Điện năng tiêu thụ trong tháng & chi phí',
        keyPoints: [
          'Thời gian trong tháng: t = 30 × 24 = 720 giờ.',
          'Với k = 0,6: A = 0,6 × 4,5 × 720 = 1944 kWh ⇒ chi phí = 1944 × 2500 = 4 860 000 đ.',
          'Với k = 0,4: A\' = 0,4 × 4,5 × 720 = 1296 kWh ⇒ chi phí = 3 240 000 đ (giảm ≈ 33,3%, đúng bằng tỉ lệ giảm của k).',
        ],
        formulasOrTerms: ['A = k·P·t', '1944 kWh (4 860 000 đ)', '1296 kWh (3 240 000 đ)', 'giảm 33,3%'],
        lecturerAddition:
          'Nêu rõ A tỉ lệ thuận với k nên phần trăm giảm chi phí luôn bằng phần trăm giảm k.',
      },
      {
        slideNumber: 'Bài 3 · Lý thuyết (2đ)',
        title: 'Câu 3 LT: Ý nghĩa vật lý của dấu công suất p = ui',
        keyPoints: [
          'Điều kiện áp dụng (0,5đ): chọn chiều i và u trên cùng nhánh là CHIỀU TRÙNG NHAU ⇒ p = u·i.',
          'Trường hợp i, u trùng nhau (1đ): p > 0 ⇒ nhánh NHẬN năng lượng (TẢI); p < 0 ⇒ nhánh PHÁT năng lượng (NGUỒN).',
          'Trường hợp ngược lại (0,5đ): chọn chiều i, u NGƯỢC NHAU ⇒ kết luận dấu công suất ĐẢO NGƯỢC (p > 0 phát, p < 0 nhận).',
        ],
        formulasOrTerms: ['p = u·i (i, u trùng chiều)', 'p > 0: Nhận (TẢI)', 'p < 0: Phát (NGUỒN)'],
        lecturerAddition:
          'Luôn nêu điều kiện chọn chiều i và u trùng nhau trước khi đọc kết luận dấu của p.',
      },
      {
        slideNumber: 'Bài 3 · Đề bài',
        title: 'Tụ điện thực (g mắc song song C)',
        keyPoints: [
          'Mô hình tụ điện thực: điện dẫn rò g mắc song song điện dung C.',
          'U = 150 V (DC) ⇒ dòng rò 1,5 μA; ΔU = 20 V ⇒ Δq = 2×10⁻⁵ C.',
          'Yêu cầu: giải thích ý nghĩa g, C; tính g, C; tính P_tb trên g khi đặt AC biên độ 150 V và so sánh DC.',
        ],
        formulasOrTerms: ['U = 150 V ⇒ I = 1,5 μA', 'ΔU = 20 V ⇒ Δq = 2×10⁻⁵ C'],
        lecturerAddition:
          'Nhớ ở DC ổn định cả hai nhánh cùng chịu điện áp U, nhưng tụ coi như hở mạch.',
      },
      {
        slideNumber: 'Bài 3 · Lệnh 1',
        title: 'Bài 3 — Thông hiểu (2đ): Ý nghĩa vật lý của g và C trong sơ đồ',
        keyPoints: [
          'g đặc trưng cho tiêu tán năng lượng — dòng rò qua điện môi không lý tưởng, giống một điện trở.',
          'C đặc trưng cho tích lũy năng lượng điện trường (i_C = C·du_C/dt).',
          'Ở DC xác lập: i_C = 0 vì U không đổi ⇒ dòng đo được chỉ do g gây ra, không phản ánh C.',
        ],
        formulasOrTerms: ['i_C = C·du_C/dt', 'g: tiêu tán', 'C: tích lũy điện trường'],
        lecturerAddition:
          'Ghi nhớ ở DC ổn định tụ coi như hở mạch — chỉ g quyết định dòng điện đo được.',
      },
      {
        slideNumber: 'Bài 3 · Lệnh 2',
        title: 'Bài 3 — Vận dụng (3đ): Xác định điện dẫn rò g và điện dung C',
        keyPoints: [
          'Từ thí nghiệm DC: g = I/U = 1,5×10⁻⁶ / 150 = 10⁻⁸ S = 0,01 μS.',
          'Từ thí nghiệm biến thiên điện áp: C = Δq/ΔU = 2×10⁻⁵ / 20 = 10⁻⁶ F = 1 μF.',
        ],
        formulasOrTerms: ['g = 0,01 μS', 'C = 1 μF'],
        lecturerAddition:
          'Giải thích vì sao cần 2 thí nghiệm tách biệt: DC tìm g, còn đo Δq/ΔU mới tìm được C.',
      },
      {
        slideNumber: 'Bài 3 · Lệnh 3',
        title: 'Bài 3 — Vận dụng cao (3đ): Tổn hao trung bình trên g (AC biên độ 150 V)',
        keyPoints: [
          'Công suất tức thời: p_g(t) = g·U_m²·sin²(ωt) ⇒ P_tb = ½·g·U_m² = ½ × 10⁻⁸ × 150² = 112,5 μW.',
          'So với DC cùng U = 150 V: P_DC = g·U² = 225 μW.',
          'Nhận xét: ở cùng giá trị đỉnh, P_tb(AC) = ½ P(DC) vì trung bình của sin² bằng ½.',
        ],
        formulasOrTerms: ['P_tb = 112,5 μW', 'P_DC = 225 μW', 'P_tb(AC) = ½ P_DC'],
        lecturerAddition:
          'Lỗi hay gặp: nhầm biên độ U_m = 150 V với trị hiệu dụng — luôn nhân ½ khi dùng giá trị đỉnh.',
      },
      {
        slideNumber: 'Bài 4 · Lý thuyết (2đ)',
        title: 'Câu 4 LT: Thông số R, L, C — Dòng–áp, công suất & năng lượng',
        keyPoints: [
          'Điện trở R: u_R = R·i; p_R = R·i²; tiêu tán năng lượng (điện → nhiệt), A = ∫R·i²dt.',
          'Điện cảm L: u_L = L·di/dt; p_L = u_L·i; tích lũy năng lượng từ trường, W_M = ½·L·i².',
          'Điện dung C: i = C·du_C/dt; p_C = u_C·i; tích lũy năng lượng điện trường, W_E = ½·C·u_C².',
        ],
        formulasOrTerms: ['u_R = R·i', 'u_L = L·di/dt (W_M = ½Li²)', 'i = C·du_C/dt (W_E = ½Cu_C²)'],
        lecturerAddition:
          'Chấm gợi ý: 3 quan hệ dòng–áp (0,75đ) · công suất/năng lượng (0,75đ) · ý nghĩa tiêu tán/tích lũy (0,5đ).',
      },
      {
        slideNumber: 'Bài 4 · Đề bài',
        title: 'Mạch RC nối tiếp (i(t) = 8e⁻⁴⁰⁰ᵗ A, U = 80 V)',
        keyPoints: [
          'Mạch RC nối tiếp cấp nguồn U = 80 V không đổi, tụ ban đầu chưa tích điện, i(t) = 8e⁻⁴⁰⁰ᵗ (A).',
          'Lệnh 1 (2đ): Quan hệ dòng–áp trên R, C và ý nghĩa C; Lệnh 2 (3đ): tìm C, u_C(t), u_R(t); Lệnh 3 (3đ): K2, W_E ở 80% và tìm R.',
        ],
        formulasOrTerms: ['i(t) = 8e⁻⁴⁰⁰ᵗ A', 'U = 80 V', 'u_C(0) = 0'],
        lecturerAddition:
          'Bài kinh điển kết nối tích phân tụ điện với hằng số thời gian τ = R·C.',
      },
      {
        slideNumber: 'Bài 4 · Lệnh 1',
        title: 'Bài 4 — Thông hiểu (2đ): Quan hệ dòng – áp trên R, C và ý nghĩa C',
        keyPoints: [
          'Trên R: u_R = R·i (tức thời, tuyến tính).',
          'Trên C: i = C·du_C/dt, hay u_C = (1/C)∫i dt + u_C(0).',
          'Ý nghĩa C: tích lũy năng lượng điện trường W_E = ½·C·u_C².',
        ],
        formulasOrTerms: ['u_R = R·i', 'i = C·du_C/dt', 'u_C = (1/C)∫i dt + u_C(0)', 'W_E = ½·C·u_C²'],
        lecturerAddition:
          'R tiêu tán tức thời, còn C tích lũy và phụ thuộc vào "lịch sử" dòng điện đã qua.',
      },
      {
        slideNumber: 'Bài 4 · Lệnh 2',
        title: 'Bài 4 — Vận dụng (3đ): Tìm điện dung C và viết u_C(t), u_R(t)',
        keyPoints: [
          'Điện tích cực đại nạp vào tụ: Q = ∫₀^∞ 8e⁻⁴⁰⁰ᵗ dt = 8/400 = 0,02 C.',
          'Ở xác lập (t → ∞): i = 0 ⇒ u_R = 0 ⇒ u_C(∞) = U = 80 V ⇒ C = Q/U = 0,02/80 = 250 μF.',
          'Biểu thức: u_C(t) = 80(1 − e⁻⁴⁰⁰ᵗ) V; theo Kirchhoff 2: u_R(t) = U − u_C(t) = 80e⁻⁴⁰⁰ᵗ V.',
        ],
        formulasOrTerms: ['Q = 0,02 C', 'C = 250 μF', 'u_C(t) = 80(1 − e⁻⁴⁰⁰ᵗ) V', 'u_R(t) = 80e⁻⁴⁰⁰ᵗ V'],
        lecturerAddition:
          'Luyện tích phân dòng mũ ∫₀^∞ e⁻ᵃᵗ dt = 1/a — bước hay bị tính sai nhất.',
      },
      {
        slideNumber: 'Bài 4 · Lệnh 3',
        title: 'Bài 4 — Vận dụng cao (3đ): Kiểm chứng K2, năng lượng W_E và tìm R',
        keyPoints: [
          'Kiểm chứng K2: u_R(t) + u_C(t) = 80e⁻⁴⁰⁰ᵗ + 80(1 − e⁻⁴⁰⁰ᵗ) = 80 V = U ✓.',
          'Khi u_C = 80% × 80 = 64 V: W_E = ½ × 250×10⁻⁶ × 64² = 0,512 J.',
          'Hằng số thời gian τ = 1/400 = 2,5 ms = R·C ⇒ R = τ/C = 10 Ω (kiểm tra u_R(0) = 10 × 8 = 80 V = U ✓).',
        ],
        formulasOrTerms: ['W_E = 0,512 J', 'τ = R·C = 2,5 ms', 'R = 10 Ω'],
        lecturerAddition:
          'Luôn kiểm chứng điều kiện đầu (t=0) và xác lập (t→∞) để tự chấm điểm trước khi trình bày.',
      },
      {
        slideNumber: 'Bài 5 · Lý thuyết (2đ)',
        title: 'Câu 5 LT: Định luật Kirchhoff 1 & 2 và ý nghĩa vật lý',
        keyPoints: [
          'Định luật 1: Σi = 0 tại một nút (tới dương, rời âm hoặc ngược lại) — phản ánh tính chất LIÊN TỤC của dòng điện.',
          'Định luật 2: Σu = Σe theo vòng kín chiều tùy ý — phản ánh tính chất THẾ của mạch điện.',
          'Vai trò chung (0,5đ): diễn tả đầy đủ quan hệ dòng–áp, là cơ sở xây dựng các phương pháp giải mạch.',
        ],
        formulasOrTerms: ['Σi = 0 (liên tục)', 'Σu = Σe (tính thế)', 'Cơ sở giải mạch'],
        lecturerAddition:
          'Không chỉ đọc công thức Σi = 0, Σu = Σe mà phải nói rõ tính liên tục, tính thế và vai trò chung.',
      },
      {
        slideNumber: 'Bài 5 · Đề bài & Lệnh 1',
        title: 'Nút K — ba nhánh Kirchhoff (Đề bài & Lệnh 1 · 2đ)',
        keyPoints: [
          'Đề bài: e₁ = 24 V, e₂ = 12 V, R₁ = 4 Ω, R₃ = 6 Ω; nhánh 2 cuộn cảm L (không nguồn); i₃ = 1,5 A.',
          'Phát biểu K1 (ΣI_(nút) = 0), K2 (ΣΔU_(vòng) = Σe_(vòng)).',
          'Tại nút K (i₁ tới; i₂, i₃ rời): i₁ − i₂ − i₃ = 0 ⇒ i₁ = i₂ + i₃.',
        ],
        formulasOrTerms: ['ΣI_(nút) = 0', 'ΣΔU_(vòng) = Σe_(vòng)', 'i₁ = i₂ + i₃'],
        lecturerAddition:
          'Vẽ sơ đồ nút K với chiều dòng điện giả định TRƯỚC khi viết phương trình.',
      },
      {
        slideNumber: 'Bài 5 · Lệnh 2',
        title: 'Bài 5 — Vận dụng (3đ): Viết K2 vòng nhánh 1–3 và tính i₁',
        keyPoints: [
          'Chọn chiều vòng cùng chiều i₁ (qua R₁ rồi qua R₃ theo chiều i₃); e₁ cùng chiều vòng, e₂ ngược chiều vòng.',
          'Phương trình K2: R₁·i₁ + R₃·i₃ = e₁ − e₂.',
          'Thay số: 4i₁ + 6 × 1,5 = 24 − 12 ⇒ 4i₁ = 3 ⇒ i₁ = 0,75 A.',
        ],
        formulasOrTerms: ['R₁·i₁ + R₃·i₃ = e₁ − e₂', 'i₁ = 0,75 A'],
        lecturerAddition:
          'Chọn đúng dấu cho e₁, e₂ theo chiều vòng là bước dễ sai nhất.',
      },
      {
        slideNumber: 'Bài 5 · Lệnh 3',
        title: 'Bài 5 — Vận dụng cao (3đ): Tính i₂ và cân bằng công suất tức thời có L',
        keyPoints: [
          'Theo K1: i₂ = i₁ − i₃ = 0,75 − 1,5 = −0,75 A (chiều thực ngược giả định).',
          'P_e1 phát = 18 W; tổn hao R₁·i₁² = 2,25 W, R₃·i₃² = 13,5 W; P_e2 nhận = 18 W ⇒ P_phát = 18 W, P_nhận = 33,75 W.',
          'Giải thích: chênh lệch 15,75 W chính là công suất tức thời qua cuộn cảm L — vì i₂ âm, cuộn cảm đang GIẢI PHÓNG năng lượng từ trường bù đắp thiếu hụt.',
        ],
        formulasOrTerms: ['i₂ = −0,75 A', 'P_phát = P_nhận (tức thời)', '15,75 W do L cấp'],
        lecturerAddition:
          'Cân bằng công suất TỨC THỜI luôn đúng khi tính đủ cả phần tử tích lũy năng lượng L, C.',
      },
      {
        slideNumber: 'Tổng kết LT-1',
        title: '4 mẹo trình bày Lý thuyết Mạch điện cơ bản (2đ/câu)',
        keyPoints: [
          '1. Định nghĩa trước, ví dụ sau; 2. Nêu rõ điều kiện áp dụng (chiều dòng/áp, dấu công suất); 3. Liên hệ ý nghĩa vật lý; 4. Vẽ hình khi cần (Câu 1).',
        ],
        formulasOrTerms: ['Định nghĩa → Ví dụ', 'Điều kiện áp dụng', 'Ý nghĩa vật lý + Vẽ hình'],
        lecturerAddition:
          'Giúp không bị mất 0,5đ vặt khi giám khảo hỏi xoáy điều kiện quy ước.',
      },
      {
        slideNumber: 'Tổng kết BT-1',
        title: '6 bí quyết ôn thi Bài tập Khái niệm cơ bản (8đ/bài)',
        keyPoints: [
          '1. Vẽ sơ đồ trước · 2. Thuộc công thức nền U-I-R-P-E-C-L · 3. Luôn kiểm chứng chéo · 4. Nêu nhận xét thực tế ở Lệnh 3 · 5. Trình bày theo trình tự · 6. Phân bổ thời gian hợp lý.',
        ],
        formulasOrTerms: ['Vẽ sơ đồ trước', 'Tự kiểm chứng chéo', 'Nhận xét thực tế Lệnh 3'],
        lecturerAddition:
          'Ghép mỗi câu Lý thuyết (2đ) với đúng Bài tập cùng chủ đề (8đ) giúp ôn trọn thang điểm 10/10.',
      },
    ],
    cleanedLectureNotes: [
      {
        sectionTitle: 'Bài 1 · Nhánh–Nút–Vòng (2đ) & Nhánh nguồn E, R₀ (8đ)',
        content:
          'Lý thuyết (2đ): Nhánh có cùng một dòng điện; Nút gặp nhau của từ ba nhánh trở lên; Vòng là lối đi khép kín. Hình 1.1 có 3 nhánh, 2 nút, 3 vòng (vòng độc lập = nhánh − nút + 1). Bài tập (8đ): Sơ đồ nguồn E nối tiếp R₀, dòng I ra cực dương cùng chiều E ⇒ U = E − R₀·I. Từ U₀ = 230 V, có tải U = 215 V, I = 15 A ⇒ E = 230 V, R₀ = 1 Ω, P_ng = 3450 W, P_t = 3225 W, ΔP = 225 W. Để P_t cực đại thì R_t = R₀ = 1 Ω cho P_max = 13 225 W nhưng I = 115 A vượt khả năng chịu tải thực tế.',
        emphasisNote: 'Nhấn từ khóa định nghĩa trước, rồi vẽ sơ đồ nhánh nguồn và kiểm chứng P_ng − ΔP = P_t.',
      },
      {
        sectionTitle: 'Bài 2 · Chiều thực & chiều dương quy ước (2đ) & Lò điện trở (8đ)',
        content:
          'Lý thuyết (2đ): Chiều dòng quy ước là chuyển động điện tích dương; điện áp từ thế cao đến thấp (u_AB = φ_A − φ_B). Chọn chiều dương tùy ý cho mạch AC: kết quả dương trùng chiều vẽ, âm ngược chiều vẽ. Bài tập (8đ): Lò điện trở là phần tử thuần trở R (u_R = R·i, p = R·i², chỉ tiêu tán). Với P = 4,5 kW, U = 220 V ⇒ I ≈ 20,45 A, R ≈ 10,76 Ω. Điện năng tháng (720 giờ): A = k·P·t cho 1944 kWh (4 860 000 đ) ở k = 0,6 và 1296 kWh (3 240 000 đ) ở k = 0,4 — giảm 33,3%.',
        emphasisNote: 'Kiểm tra chéo R = U/I ≈ 10,76 Ω và nêu A tỉ lệ thuận với hệ số sử dụng k.',
      },
      {
        sectionTitle: 'Bài 3 · Dấu công suất p = ui (2đ) & Tụ điện thực g // C (8đ)',
        content:
          'Lý thuyết (2đ): Chọn chiều i và u trên nhánh trùng nhau ⇒ p = u·i: p > 0 nhận năng lượng (tải), p < 0 phát năng lượng (nguồn); chọn ngược chiều thì đảo ngược kết luận. Bài tập (8đ): g tiêu tán năng lượng (dòng rò), C tích lũy điện trường (i_C = C·du_C/dt). DC ổn định tụ hở mạch ⇒ g = I/U = 1,5×10⁻⁶/150 = 0,01 μS; đo Δq/ΔU ⇒ C = 2×10⁻⁵/20 = 1 μF. Khi đặt AC biên độ U_m = 150 V, P_tb = ½·g·U_m² = 112,5 μW = ½ P_DC (225 μW).',
        emphasisNote: 'Luôn nói điều kiện chiều trùng nhau trước khi kết luận p = ui, và nhớ hệ số ½ của sin² ở AC đỉnh.',
      },
      {
        sectionTitle: 'Bài 4 · Thông số R, L, C (2đ) & Mạch quá độ RC nối tiếp (8đ)',
        content:
          'Lý thuyết (2đ): R tiêu tán nhiệt (u_R = R·i, p_R = R·i², A = ∫R·i²dt); L tích lũy từ trường (u_L = L·di/dt, W_M = ½Li²); C tích lũy điện trường (i = C·du_C/dt, W_E = ½Cu_C²). Bài tập (8đ): Mạch RC nối tiếp U = 80 V, i(t) = 8e⁻⁴⁰⁰ᵗ A ⇒ Q = ∫₀^∞ i dt = 0,02 C, u_C(∞) = 80 V ⇒ C = 250 μF, u_C(t) = 80(1 − e⁻⁴⁰⁰ᵗ) V, u_R(t) = 80e⁻⁴⁰⁰ᵗ V (tổng 80 V thỏa K2). Ở 80%×80 = 64 V ⇒ W_E = 0,512 J; τ = 1/400 = R·C ⇒ R = 10 Ω.',
        emphasisNote: 'Tách rõ tiêu tán vs tích lũy và tự kiểm chứng u_R(0) = R·i(0) = 80 V = U.',
      },
      {
        sectionTitle: 'Bài 5 · Định luật Kirchhoff 1 & 2 (2đ) & Nút K ba nhánh có L (8đ)',
        content:
          'Lý thuyết (2đ): K1 (Σi = 0 tại nút) phản ánh tính liên tục của dòng điện; K2 (Σu = Σe theo vòng kín) phản ánh tính thế của mạch điện — cơ sở xây dựng các phương pháp giải mạch. Bài tập (8đ): Tại nút K (i₁ tới; i₂, i₃ rời): i₁ = i₂ + i₃. Vòng nhánh 1–3: 4i₁ + 6×1,5 = 24 − 12 ⇒ i₁ = 0,75 A ⇒ i₂ = −0,75 A. Công suất P_e1 phát = 18 W; P_nhận (R₁, R₃, e₂) = 33,75 W; khoản chênh 15,75 W là công suất tức thời cuộn cảm L giải phóng năng lượng từ trường.',
        emphasisNote: 'Vẽ chiều dòng giả định trước khi lập phương trình và nhớ cân bằng công suất tức thời có xét L, C.',
      },
    ],
    oralExamTips: {
      emphasizedPoints: [
        {
          topic: 'Cấu trúc thang 10 điểm: Lý thuyết (2đ) + Bài tập 3 lệnh (8đ)',
          whatLecturerSaid:
            'Mỗi đề gồm 1 câu Lý thuyết LT-1 (2đ) hỏi định nghĩa/quy ước/ý nghĩa vật lý và 1 bài tập BT-1 (8đ: Thông hiểu 2đ + Vận dụng 3đ + Vận dụng cao 3đ).',
          whyItMatters:
            'Giúp luyện phản xạ theo đúng cặp chủ đề từ cơ bản đến vận dụng cao như đề thi thật.',
        },
        {
          topic: 'Vẽ sơ đồ, nêu điều kiện áp dụng & ý nghĩa vật lý',
          whatLecturerSaid:
            'Câu 1–3–5 LT và Bài 1–5 BT yêu cầu vẽ sơ đồ, nói rõ điều kiện chọn chiều trước khi kết luận dấu và giải thích bản chất tiêu tán/tích lũy/liên tục/tính thế.',
          whyItMatters:
            'Đây là phần phân loại điểm 9–10 khi giảng viên hỏi vặn quy ước dấu và cân bằng công suất.',
        },
        {
          topic: 'Kiểm chứng chéo & nhận xét thực tế ở Lệnh 3',
          whatLecturerSaid:
            'Bài 1 nhận xét I = 115 A quá tải thực tế; Bài 3 phân biệt biên độ 150 V (nhân ½); Bài 4 kiểm tra u_R(0) = U; Bài 5 giải thích cuộn cảm L phát bù 15,75 W.',
          whyItMatters:
            'Tránh mất trọn 3 điểm Vận dụng cao vì chỉ đọc con số khô khan.',
        },
      ],
      predictedQuestions: [
        {
          id: 'ee-kncb-c1',
          difficulty: 'Cơ bản',
          question:
            'Bài 1 · Lý thuyết (2đ): Phát biểu định nghĩa Nhánh, Nút, Vòng và áp dụng đếm số nhánh, nút, vòng trên mạch Hình 1.1 (nguồn MF, tải ĐC, bóng đèn Đ).',
          modelAnswerOutline: [
            'Phần A (1đ): Nhánh là bộ phận gồm các phần tử nối tiếp có cùng một dòng điện chạy qua; Nút là chỗ gặp nhau của từ ba nhánh trở lên; Vòng là lối đi khép kín qua các nhánh.',
            'Phần B (1đ): Mạch Hình 1.1 (MF // ĐC // Đ nối tại A, B) có 3 nhánh (1 MF, 2 ĐC, 3 Đ), 2 nút (A, B) và 3 vòng (a, b, c); vòng độc lập = nhánh − nút + 1.',
          ],
          mandatoryKeywords: ['cùng một dòng điện', 'từ ba nhánh trở lên', 'lối đi khép kín', '3 nhánh', '2 nút', '3 vòng'],
          commonTrap: 'Đếm nhầm điểm nối chỉ có 2 nhánh thành nút hoặc quên vẽ sơ đồ minh họa.',
        },
        {
          id: 'ee-bt1-b1-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 1 (Lệnh 1): Trình bày sơ đồ thay thế và phương trình định luật Ôm cho nhánh nguồn.',
          modelAnswerOutline: [
            'Vẽ sơ đồ thay thế gồm sức điện động E nối tiếp với điện trở trong R₀, hai đầu ra nối với tải qua hai cực máy phát.',
            'Xác định chiều dòng điện I đi ra khỏi cực dương của nguồn, cùng chiều với E.',
            'Viết phương trình Ôm nhánh nguồn: U = E − R₀·I (R₀·I là điện áp rơi bên trong nguồn).',
          ],
          mandatoryKeywords: ['E nối tiếp R₀', 'I từ cực dương cùng chiều E', 'U = E − R₀·I', 'điện áp rơi R₀·I'],
          commonTrap: 'Viết ngay U = E − R₀·I mà quên vẽ sơ đồ và nêu chiều dòng điện I trước.',
        },
        {
          id: 'ee-bt1-b1-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 1 (Lệnh 2): Cho U₀ = 230 V (không tải) và U = 215 V khi I = 15 A. Xác định E, R₀, công suất nguồn phát P_ng và công suất tải tiêu thụ P_t.',
          modelAnswerOutline: [
            'Không tải I = 0 ⇒ E = U₀ = 230 V.',
            'Có tải: R₀ = (E − U)/I = (230 − 215)/15 = 1 Ω.',
            'P_ng = E·I = 3450 W; P_t = U·I = 3225 W; tổn hao ΔP = R₀·I² = 225 W (kiểm tra 3450 − 225 = 3225).',
          ],
          mandatoryKeywords: ['E = 230 V', 'R₀ = 1 Ω', 'P_ng = 3450 W', 'P_t = 3225 W', 'ΔP = 225 W'],
          commonTrap: 'Quên kiểm tra cân bằng công suất P_ng − ΔP = P_t hoặc nhầm U với E khi tính P_ng.',
        },
        {
          id: 'ee-bt1-b1-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 1 (Lệnh 3): Tính điện trở tải R_t để công suất tiêu thụ trên tải đạt cực đại, tìm P_max và nêu nhận xét thực tế.',
          modelAnswerOutline: [
            'P_t = I²·R_t = E²·R_t / (R₀ + R_t)²; lấy đạo hàm dP_t / dR_t = 0 ⇒ phối hợp trở kháng R_t = R₀ = 1 Ω.',
            'Thay số: I = E/(2R₀) = 115 A ⇒ P_max = E²/(4R₀) = 13 225 W.',
            'Nhận xét: dòng I = 115 A vượt xa khả năng chịu tải thực tế của máy phát ⇒ chỉ là điều kiện lý thuyết.',
          ],
          mandatoryKeywords: ['R_t = R₀ = 1 Ω', 'P_max = 13 225 W', 'I = 115 A', 'vượt khả năng chịu tải thực tế'],
          commonTrap: 'Tính đúng R_t = 1 Ω và P_max = 13 225 W nhưng quên câu nhận xét dòng 115 A quá tải thực tế.',
        },
        {
          id: 'ee-kncb-c2',
          difficulty: 'Cơ bản',
          question:
            'Bài 2 · Lý thuyết (2đ): Trình bày chiều thực, chiều dương quy ước của dòng điện – điện áp và ý nghĩa dấu kết quả tính toán.',
          modelAnswerOutline: [
            'Chiều thực (0,5đ): dòng điện quy ước là chiều chuyển động điện tích dương; điện áp từ điểm điện thế cao đến thấp (u_AB = φ_A − φ_B).',
            'Chiều dương tùy ý (0,75đ): mạch AC đổi chiều theo thời gian không biết trước chiều thực ⇒ tùy ý chọn chiều dòng, áp trước khi giải.',
            'Ý nghĩa kết quả (0,75đ): kết quả dương ⇒ trùng chiều đã vẽ; âm ⇒ ngược chiều đã vẽ (quy ước không làm sai bản chất vật lý).',
          ],
          mandatoryKeywords: ['điện tích dương', 'điện thế cao đến thấp', 'u_AB = φ_A − φ_B', 'chiều dương tùy ý', 'dương trùng', 'âm ngược'],
          commonTrap: 'Nhầm chiều dòng điện với chiều electron tự do mà quên nêu chiều quy ước của điện tích dương.',
        },
        {
          id: 'ee-bt1-b2-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 2 (Lệnh 1): Vẽ sơ đồ thay thế của lò điện trở và nêu quan hệ P, U, I, R (tức thời và điện năng) của phần tử thuần trở.',
          modelAnswerOutline: [
            'Sơ đồ thay thế của lò điện trở chỉ gồm một điện trở thuần R.',
            'Quan hệ tức thời trên phần tử thuần trở: u_R = R·i.',
            'Công suất tức thời p = R·i²; điện năng tiêu thụ A = ∫R·i² dt (chỉ tiêu tán năng lượng, không tích lũy).',
          ],
          mandatoryKeywords: ['điện trở thuần R', 'u_R = R·i', 'p = R·i²', 'A = ∫R·i² dt', 'không tích lũy'],
          commonTrap: 'Chỉ đọc P = U·I mà quên biểu thức tức thời u_R = R·i, p = R·i² và bản chất chỉ tiêu tán.',
        },
        {
          id: 'ee-bt1-b2-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 2 (Lệnh 2): Lò điện trở có P = 4,5 kW, U = 220 V. Tính dòng điện I và điện trở R của lò.',
          modelAnswerOutline: [
            'Đổi P = 4,5 kW = 4500 W. Từ P = U·I ⇒ I = 4500/220 ≈ 20,45 A.',
            'Từ P = U²/R ⇒ R = 220²/4500 ≈ 10,76 Ω (kiểm tra chéo R = U/I ≈ 10,76 Ω).',
          ],
          mandatoryKeywords: ['I = 20,45 A', 'R = 10,76 Ω'],
          commonTrap: 'Quên đổi P từ 4,5 kW sang 4500 W khiến I và R sai lệch 1000 lần.',
        },
        {
          id: 'ee-bt1-b2-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 2 (Lệnh 3): Tính điện năng tiêu thụ trong tháng (30 ngày) và chi phí (2500 đ/kWh) khi hệ số sử dụng k = 0,6; so sánh khi giảm xuống k = 0,4.',
          modelAnswerOutline: [
            'Thời gian trong tháng: t = 30 × 24 = 720 giờ.',
            'Với k = 0,6: A = 0,6 × 4,5 × 720 = 1944 kWh ⇒ chi phí = 4 860 000 đ.',
            'Với k = 0,4: A\' = 0,4 × 4,5 × 720 = 1296 kWh ⇒ chi phí = 3 240 000 đ.',
            'So sánh: chi phí giảm ≈ 33,3%, đúng bằng tỉ lệ giảm của hệ số sử dụng k (vì A tỉ lệ thuận với k).',
          ],
          mandatoryKeywords: ['t = 720 giờ', 'A = 1944 kWh', '4 860 000 đ', '1296 kWh', '3 240 000 đ', 'giảm 33,3%'],
          commonTrap: 'Đổi nhầm P sang W khi tính kWh hoặc quên nhận xét tỉ lệ giảm 33,3% bằng đúng tỉ lệ giảm k.',
        },
        {
          id: 'ee-kncb-c3',
          difficulty: 'Cơ bản',
          question:
            'Bài 3 · Lý thuyết (2đ): Nêu điều kiện áp dụng và ý nghĩa vật lý của dấu công suất p = ui.',
          modelAnswerOutline: [
            'Điều kiện áp dụng (0,5đ): chọn chiều i và u trên cùng nhánh trùng nhau ⇒ p = u·i.',
            'Trường hợp i, u trùng nhau (1đ): p > 0 ⇒ nhánh nhận năng lượng (tải); p < 0 ⇒ nhánh phát năng lượng (nguồn).',
            'Trường hợp ngược nhau (0,5đ): kết luận dấu đảo ngược (p > 0 phát, p < 0 nhận); bản chất vật lý không đổi.',
          ],
          mandatoryKeywords: ['chiều trùng nhau', 'p = u·i', 'p > 0 nhận năng lượng', 'p < 0 phát năng lượng', 'ngược nhau đảo ngược'],
          commonTrap: 'Kết luận ngay p > 0 là tải mà quên nêu điều kiện bắt buộc "chiều i và u trùng nhau".',
        },
        {
          id: 'ee-bt1-b3-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 3 (Lệnh 1): Trong mô hình tụ điện thực gồm g mắc song song C, hãy giải thích ý nghĩa vật lý của g và C.',
          modelAnswerOutline: [
            'g đặc trưng cho tiêu tán năng lượng — dòng rò qua lớp điện môi không lý tưởng, giống điện trở.',
            'C đặc trưng cho tích lũy năng lượng điện trường (i_C = C·du_C/dt).',
            'Ở DC xác lập: i_C = 0 vì U không đổi ⇒ tụ coi như hở mạch, dòng đo được chỉ do g gây ra.',
          ],
          mandatoryKeywords: ['g tiêu tán', 'dòng rò', 'C tích lũy điện trường', 'i_C = C·du_C/dt', 'DC hở mạch'],
          commonTrap: 'Quên giải thích tại sao ở chế độ DC ổn định chỉ g dẫn dòng còn C bị hở mạch.',
        },
        {
          id: 'ee-bt1-b3-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 3 (Lệnh 2): Đo tụ thực ở DC thấy U = 150 V cho dòng rò 1,5 μA; khi biến thiên ΔU = 20 V có Δq = 2×10⁻⁵ C. Xác định g và C.',
          modelAnswerOutline: [
            'g = I/U = 1,5×10⁻⁶ / 150 = 10⁻⁸ S = 0,01 μS.',
            'C = Δq/ΔU = 2×10⁻⁵ / 20 = 10⁻⁶ F = 1 μF.',
          ],
          mandatoryKeywords: ['g = 0,01 μS', 'C = 1 μF'],
          commonTrap: 'Sai bậc lũy thừa 10⁻⁶ khi đổi μA sang A hoặc nhầm đơn vị S (Siemens) sang Ω.',
        },
        {
          id: 'ee-bt1-b3-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 3 (Lệnh 3): Nếu đặt điện áp xoay chiều biên độ U_m = 150 V lên tụ thực trên, tính công suất tổn hao trung bình trên g và so sánh với trường hợp một chiều U = 150 V.',
          modelAnswerOutline: [
            'p_g(t) = g·U_m²·sin²(ωt) ⇒ P_tb = ½·g·U_m² = ½ × 10⁻⁸ × 150² = 112,5 μW.',
            'So với một chiều ở cùng U = 150 V: P_DC = g·U² = 225 μW.',
            'Nhận xét: ở cùng giá trị đỉnh 150 V, P_tb(AC) chỉ bằng 1/2 P(DC) vì giá trị trung bình của sin² bằng 1/2.',
          ],
          mandatoryKeywords: ['P_tb = ½·g·U_m²', '112,5 μW', 'P_DC = 225 μW', 'bằng 1/2'],
          commonTrap: 'Nhầm biên độ U_m = 150 V thành trị hiệu dụng rồi quên nhân hệ số ½.',
        },
        {
          id: 'ee-kncb-c4',
          difficulty: 'Cơ bản',
          question:
            'Bài 4 · Lý thuyết (2đ): Trình bày quan hệ dòng – áp, công suất và năng lượng đặc trưng của ba thông số R, L, C.',
          modelAnswerOutline: [
            'Điện trở R: u_R = R·i; p_R = R·i²; tiêu tán năng lượng (điện → nhiệt), A = ∫R·i²dt.',
            'Điện cảm L: u_L = L·di/dt; p_L = u_L·i; tích lũy năng lượng từ trường, W_M = ½·L·i².',
            'Điện dung C: i = C·du_C/dt; p_C = u_C·i; tích lũy năng lượng điện trường, W_E = ½·C·u_C².',
          ],
          mandatoryKeywords: ['u_R = R·i', 'u_L = L·di/dt', 'i = C·du_C/dt', 'W_M = ½·L·i²', 'W_E = ½·C·u_C²', 'tiêu tán', 'từ trường', 'điện trường'],
          commonTrap: 'Nhầm công thức vi phân giữa L và C hoặc đọc thiếu phần ý nghĩa tiêu tán / tích lũy năng lượng (0,5đ).',
        },
        {
          id: 'ee-bt1-b4-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 4 (Lệnh 1): Trong mạch RC nối tiếp, viết quan hệ dòng – áp trên R và C và nêu ý nghĩa vật lý của C.',
          modelAnswerOutline: [
            'Trên R: u_R = R·i (tức thời, tuyến tính).',
            'Trên C: i = C·du_C/dt, hay u_C = (1/C)∫i dt + u_C(0).',
            'Ý nghĩa C: tích lũy năng lượng điện trường W_E = ½·C·u_C².',
          ],
          mandatoryKeywords: ['u_R = R·i', 'i = C·du_C/dt', 'u_C = (1/C)∫i dt + u_C(0)', 'W_E = ½·C·u_C²'],
          commonTrap: 'Chỉ viết i = C·du_C/dt mà thiếu dạng tích phân u_C(t) hoặc thiếu biểu thức năng lượng W_E.',
        },
        {
          id: 'ee-bt1-b4-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 4 (Lệnh 2): Cho mạch RC nối tiếp nối nguồn U = 80 V, tụ ban đầu chưa tích điện, dòng điện i(t) = 8e⁻⁴⁰⁰ᵗ A. Xác định C và viết biểu thức u_C(t), u_R(t).',
          modelAnswerOutline: [
            'Q = ∫₀^∞ 8e⁻⁴⁰⁰ᵗ dt = 8/400 = 0,02 C.',
            'Xác lập u_C(∞) = U = 80 V ⇒ C = Q/U = 0,02/80 = 250 μF.',
            'u_C(t) = 80(1 − e⁻⁴⁰⁰ᵗ) V; theo Kirchhoff 2: u_R(t) = U − u_C(t) = 80e⁻⁴⁰⁰ᵗ V.',
          ],
          mandatoryKeywords: ['Q = 0,02 C', 'C = 250 μF', 'u_C(t) = 80(1 − e⁻⁴⁰⁰ᵗ) V', 'u_R(t) = 80e⁻⁴⁰⁰ᵗ V'],
          commonTrap: 'Tính sai tích phân hàm mũ ∫₀^∞ e⁻⁴⁰⁰ᵗ dt = 1/400 hoặc quên điều kiện xác lập u_C(∞) = 80 V.',
        },
        {
          id: 'ee-bt1-b4-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 4 (Lệnh 3): Kiểm chứng lại kết quả bằng Kirchhoff 2, tính năng lượng điện trường W_E khi u_C đạt 80% giá trị xác lập và xác định điện trở R.',
          modelAnswerOutline: [
            'K2: u_R(t) + u_C(t) = 80e⁻⁴⁰⁰ᵗ + 80(1 − e⁻⁴⁰⁰ᵗ) = 80 V = U.',
            'Khi u_C = 80% × 80 = 64 V: W_E = ½ × 250×10⁻⁶ × 64² = 0,512 J.',
            'Hằng số thời gian τ = 1/400 = 2,5 ms = R·C ⇒ R = τ/C = 10 Ω (kiểm tra u_R(0) = 10 × 8 = 80 V = U).',
          ],
          mandatoryKeywords: ['u_R + u_C = 80 V', 'u_C = 64 V', 'W_E = 0,512 J', 'τ = R·C = 2,5 ms', 'R = 10 Ω'],
          commonTrap: 'Quên mối liên hệ τ = R·C = 1/400 s để suy ra R = 10 Ω hoặc tính nhầm u_C = 80%.',
        },
        {
          id: 'ee-kncb-c5',
          difficulty: 'Cơ bản',
          question:
            'Bài 5 · Lý thuyết (2đ): Phát biểu Định luật Kirchhoff 1, Định luật Kirchhoff 2, ý nghĩa vật lý và vai trò chung của hai định luật.',
          modelAnswerOutline: [
            'ĐL1: Σi = 0 tại một nút (tới dương, rời âm). Ý nghĩa: tính chất liên tục của dòng điện (không tích lũy điện tích tại nút).',
            'ĐL2: Σu = Σe theo vòng kín chiều tùy ý. Ý nghĩa: tính chất thế của mạch điện (lượng tăng thế khép kín bằng 0).',
            'Vai trò chung (0,5đ): diễn tả đầy đủ quan hệ dòng–áp, là cơ sở xây dựng các phương pháp giải mạch.',
          ],
          mandatoryKeywords: ['Σi = 0', 'tính chất liên tục', 'Σu = Σe', 'tính chất thế', 'quan hệ dòng áp'],
          commonTrap: 'Chỉ đọc công thức Σi = 0 và Σu = Σe mà quên ý nghĩa liên tục & tính thế hoặc quên vai trò chung.',
        },
        {
          id: 'ee-bt1-b5-l1',
          difficulty: 'Cơ bản',
          question:
            'Bài 5 (Lệnh 1): Phát biểu 2 định luật Kirchhoff và viết phương trình Kirchhoff 1 tại nút K (dòng i₁ đi tới nút; i₂, i₃ đi rời nút).',
          modelAnswerOutline: [
            'K1: ΣI_(nút) = 0; K2: ΣΔU_(vòng) = Σe_(vòng).',
            'Tại nút K: i₁ − i₂ − i₃ = 0 ⇒ i₁ = i₂ + i₃.',
          ],
          mandatoryKeywords: ['ΣI_(nút) = 0', 'ΣΔU_(vòng) = Σe_(vòng)', 'i₁ = i₂ + i₃'],
          commonTrap: 'Viết phương trình nút nhưng quên vẽ mũi tên quy ước chiều dòng tới/rời nút K.',
        },
        {
          id: 'ee-bt1-b5-l2',
          difficulty: 'Vận dụng',
          question:
            'Bài 5 (Lệnh 2): Cho e₁ = 24 V, e₂ = 12 V, R₁ = 4 Ω, R₃ = 6 Ω, i₃ = 1,5 A. Viết phương trình Kirchhoff 2 cho vòng (nhánh 1 – nhánh 3) và tính i₁.',
          modelAnswerOutline: [
            'Chọn chiều vòng cùng chiều i₁ và i₃; e₁ cùng chiều (+), e₂ ngược chiều (−): R₁·i₁ + R₃·i₃ = e₁ − e₂.',
            'Thay số: 4i₁ + 6 × 1,5 = 24 − 12 ⇒ 4i₁ = 3 ⇒ i₁ = 0,75 A.',
          ],
          mandatoryKeywords: ['R₁·i₁ + R₃·i₃ = e₁ − e₂', 'i₁ = 0,75 A'],
          commonTrap: 'Nhầm dấu thành e₁ + e₂ = 36 V do không theo sát chiều đi vòng đã chọn.',
        },
        {
          id: 'ee-bt1-b5-l3',
          difficulty: 'Phản biện',
          question:
            'Bài 5 (Lệnh 3): Tính dòng i₂ qua nhánh cuộn cảm L, phân tích công suất phát/nhận từng nhánh và kiểm tra cân bằng công suất toàn mạch.',
          modelAnswerOutline: [
            'Theo K1: i₂ = i₁ − i₃ = 0,75 − 1,5 = −0,75 A (chiều thực ngược chiều giả định).',
            'P_e1 phát = 18 W; tổn hao R₁·i₁² = 2,25 W, R₃·i₃² = 13,5 W; P_e2 nhận = 18 W ⇒ P_phát = 18 W, P_nhận = 33,75 W.',
            'Chênh lệch 15,75 W chính là công suất tức thời qua cuộn cảm L — vì i₂ âm nên L đang giải phóng năng lượng từ trường bù vào mạch.',
          ],
          mandatoryKeywords: ['i₂ = −0,75 A', 'P_e1 = 18 W', 'P_nhận = 33,75 W', 'chênh lệch 15,75 W', 'cuộn cảm L giải phóng năng lượng'],
          commonTrap: 'Thấy 18 W ≠ 33,75 W tưởng tính sai mà không nhận ra cuộn cảm L đang giải phóng năng lượng từ trường.',
        },
      ],
      trapWarnings: [
        {
          mistake: 'Coi chỗ rẽ chỉ có 2 nhánh là Nút hoặc đọc dấu p = ui quên điều kiện chiều trùng nhau',
          howToAvoid:
            'Nút bắt buộc từ 3 nhánh trở lên; luôn mở đầu Câu 3 LT bằng điều kiện chọn chiều i và u trùng nhau.',
        },
        {
          mistake: 'Quên câu nhận xét thực tế ở Lệnh 3 (Bài 1, Bài 2, Bài 4)',
          howToAvoid:
            'Luôn thêm 1 câu chốt bản chất: Bài 1 là I = 115 A quá tải thực tế; Bài 2 là % giảm tiền bằng % giảm k; Bài 4 kiểm tra u_R(0) = U.',
        },
        {
          mistake: 'Nhầm biên độ U_m với trị hiệu dụng U khi tính công suất AC (Bài 3)',
          howToAvoid:
            'Nhớ P_tb = ½·g·U_m² khi đề cho biên độ 150 V — bằng đúng một nửa P_DC = g·U².',
        },
        {
          mistake: 'Nhầm dấu e₁, e₂ hoặc bỏ qua cuộn cảm L khi cân bằng công suất (Bài 5)',
          howToAvoid:
            'Ghi rõ quy tắc dấu chiều vòng trước khi viết K2 và nhớ cân bằng công suất tức thời luôn tính cả L, C.',
        },
      ],
      deliveryTips: [
        '1. Ôn theo cặp 10 điểm: ghép Câu LT (2đ) đúng chủ đề với Bài BT (8đ) tương ứng.',
        '2. Luôn vẽ sơ đồ thay thế & quy ước chiều dòng điện trước khi đọc công thức.',
        '3. Nêu rõ điều kiện áp dụng và ý nghĩa vật lý (tiêu tán, tích lũy, liên tục, tính thế).',
        '4. Tự kiểm chứng cân bằng công suất / K2 và chốt nhận xét thực tế ở Lệnh 3.',
      ],
    },
  },
  {
    id: 'electrical-eng-sin-part1',
    courseName: 'Kỹ thuật điện',
    sessionTitle: 'Trọn bộ Vấn Đáp Dòng Điện Sin — Lý thuyết (Câu 1–10 · 2đ) & Bài tập (Bài 1–10 · 8đ)',
    lecturerName: 'Bộ môn Kỹ thuật điện',
    createdAt: '2026-12-17T02:00:00.000Z',
    updatedAt: '2026-12-17T10:25:00.000Z',
    slideCount: 53,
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
      '21:01–22:12 (Tổng kết — 6 bí quyết ôn thi vấn đáp phần Dòng điện sin): (1) Luôn vẽ tam giác tổng trở / đồ thị véctơ trước khi tính; (2) Thành thạo 4 phép toán số phức (cộng/trừ đại số, nhân/chia cực); (3) Phân biệt cộng hưởng áp (Z_min, I_max) vs cộng hưởng dòng (I_min, Z_max); (4) Luôn kiểm chứng chéo kết quả; (5) Luôn nêu nhận xét thực tế ở câu vận dụng cao; (6) Phân bổ thời gian hợp lý (Lệnh 1 gọn, tập trung Lệnh 2 & 3).\n\n' +
      '[PHẦN LÝ THUYẾT LT-2 — CÂU 1–10 (2Đ/CÂU: 1Đ LÝ THUYẾT + 1Đ VÍ DỤ ÁP DỤNG)]\n' +
      'Câu 1 LT (Các đại lượng đặc trưng của dòng điện sin): f = 1/T = ω/2π; Um, Im trị cực đại; góc pha (ωt + ψ), ψ pha đầu; ω (rad/s), T (s), f (Hz). Ví dụ: u = 220√2 sin(314t + 30°) V ⇒ Um = 311 V, U = 220 V, ω = 314 rad/s, f = 50 Hz, T = 0,02 s, ψu = 30°.\n' +
      'Câu 2 LT (Góc lệch pha φ): φ = ψu − ψi. φ > 0 áp vượt trước dòng (tính cảm); φ < 0 áp chậm sau dòng (tính dung); φ = 0 trùng pha (thuần trở). Ví dụ: u = 100√2 sin(ωt + 60°) V, i = 5√2 sin(ωt + 15°) A ⇒ φ = 45° > 0 (tính cảm).\n' +
      'Câu 3 LT (Trị số hiệu dụng): I = Im/√2, định nghĩa I = √[(1/T)∫₀ᵀ i² dt], tương đương dòng 1 chiều cùng tác dụng nhiệt/lực trong cùng thời gian. Ví dụ: Im = 14,14 A, ψi = −20° ⇒ I = 10 A, i(t) = 10√2 sin(ωt − 20°) A.\n' +
      'Câu 4 LT (Biểu diễn bằng véctơ): Môđun = trị hiệu dụng, góc với trục Ox = pha đầu; thuận tiện cộng/trừ đại lượng sin cùng tần số. Ví dụ: i = 20√2 sin(ωt − 30°) A ⇒ môđun 20 A, góc −30°.\n' +
      'Câu 5 LT (Nhánh thuần điện cảm L): Dòng chậm sau áp 90° (π/2); UL = XL·I với XL = ωL = 2πfL; PL = 0; QL = XL·I² = UL·I. Ví dụ: L = 0,1 H, f = 50 Hz, I = 4 A ⇒ XL = 31,4 Ω, UL = 125,6 V, QL = 502,4 VAr.\n' +
      'Câu 6 LT (Nhánh thuần điện dung C): Dòng vượt trước áp 90°; UC = XC·I với XC = 1/(ωC); QC = −XC·I² = −UC·I (dấu âm do quy ước tụ phát Q). Ví dụ: C = 50 μF, f = 50 Hz, U = 100 V ⇒ XC ≈ 63,66 Ω, I ≈ 1,57 A, QC ≈ −157 VAr.\n' +
      'Câu 7 LT (Nhánh R–L–C nối tiếp — Tổng trở Z): Z = √(R² + X²) với X = XL − XC; tam giác tổng trở vuông cạnh huyền Z, hai cạnh R, X; tgφ = X/R. Ví dụ: R = 30 Ω, XL = 70 Ω, XC = 30 Ω ⇒ X = 40 Ω, Z = 50 Ω, tgφ = 1,33 ⇒ φ ≈ 53° (tính cảm).\n' +
      'Câu 8 LT (Tam giác công suất P, Q, S): P = UIcosφ (W), Q = UIsinφ (VAr), S = UI = √(P² + Q²) (VA), tam giác vuông cạnh huyền S. Ví dụ: U = 220 V, I = 10 A, cosφ = 0,8 (φ > 0) ⇒ P = 1760 W, Q = 1320 VAr, S = 2200 VA.\n' +
      'Câu 9 LT (Dạng số phức): Số mũ İ = I·e^(jψi) = I∠ψi; đại số İ = Icosψi + jIsinψi; Z = R + jX = Z∠φ. Ví dụ: i = 5√2 sin(ωt − 30°) A ⇒ İ = 5∠−30° A = 4,33 − j2,5 A.\n' +
      'Câu 10 LT (Nâng cao cosφ): C = P(tgφ1 − tgφ)/(ωU²); tăng khả năng dùng nguồn Pđm = Sđm·cosφ, giảm dòng I = P/(U·cosφ) ⇒ giảm tiết diện dây, giảm tổn hao và sụt áp; mắc tụ bù song song. Ví dụ: P = 10 kW, cosφ1 = 0,6 → 1 ⇒ QC = 13,33 kVAr.',
    summary:
      'Trọn bộ ôn thi vấn đáp môn Kỹ thuật điện — Dòng điện sin (10 điểm): ghép trọn 10 câu Lý thuyết + Ví dụ áp dụng (Câu 1–10 · 2đ/câu) đi kèm từng Bài tập tương ứng (Bài 1–10 · 8đ/bài) cùng chiến lược đối đáp 3 mức độ, đồ thị véctơ, số phức và cộng hưởng.',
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
        slideNumber: 'Bài 1 · Lý thuyết (2đ)',
        title: 'Câu 1 LT: Các đại lượng đặc trưng của dòng điện sin',
        keyPoints: [
          'Lý thuyết (1đ): f = 1/T = ω/2π; Um, Im là trị cực đại; góc pha (ωt + ψ) với ψ là pha đầu; ω tần số góc (rad/s), T chu kỳ (s), f tần số (Hz).',
          'Ví dụ (1đ): u = 220√2 sin(314t + 30°) V ⇒ Um = 220√2 ≈ 311 V; U = Um/√2 = 220 V; ω = 314 rad/s; f = ω/2π = 50 Hz; T = 1/f = 0,02 s; ψu = 30°.',
        ],
        formulasOrTerms: ['f = 1/T = ω/2π', 'U = Um/√2 = 220 V', 'ω = 314 rad/s', 'T = 0,02 s', 'ψu = 30°'],
        lecturerAddition:
          'Gợi ý chấm 2đ: nêu đủ các đại lượng đặc trưng (1đ) và tính đúng 6 giá trị từ biểu thức (1đ).',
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
        slideNumber: 'Bài 2 · Lý thuyết (2đ)',
        title: 'Câu 2 LT: Góc lệch pha φ giữa điện áp và dòng điện',
        keyPoints: [
          'Lý thuyết (1đ): φ = ψu − ψi. Nếu φ > 0: áp vượt trước dòng (tính cảm); φ < 0: áp chậm sau dòng (tính dung); φ = 0: trùng pha (thuần trở).',
          'Ví dụ (1đ): u = 100√2 sin(ωt + 60°) V và i = 5√2 sin(ωt + 15°) A ⇒ φ = 60° − 15° = 45° > 0 ⇒ áp vượt trước dòng 45° ⇒ mạch có tính cảm.',
        ],
        formulasOrTerms: ['φ = ψu − ψi', 'φ > 0 (tính cảm)', 'φ < 0 (tính dung)', 'φ = 45°'],
        lecturerAddition:
          'Gợi ý chấm 2đ: định nghĩa φ + nêu đủ 3 trường hợp (1đ) và tính φ + kết luận tính chất mạch (1đ).',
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
        slideNumber: 'Bài 3 · Lý thuyết (2đ)',
        title: 'Câu 3 LT: Trị số hiệu dụng của dòng điện sin',
        keyPoints: [
          'Lý thuyết (1đ): I = Im/√2; định nghĩa I = √[(1/T)·∫₀ᵀ i² dt]. Ý nghĩa: tương đương dòng một chiều gây ra cùng tác dụng nhiệt/lực trong cùng thời gian.',
          'Ví dụ (1đ): Im = 14,14 A, ψi = −20° ⇒ I = 14,14/√2 = 10 A; biểu thức tức thời i(t) = 10√2 sin(ωt − 20°) A.',
        ],
        formulasOrTerms: ['I = Im/√2', 'I = √[(1/T)∫₀ᵀ i² dt]', 'I = 10 A', 'i(t) = 10√2 sin(ωt − 20°) A'],
        lecturerAddition:
          'Gợi ý chấm 2đ: định nghĩa + ý nghĩa tác dụng nhiệt/lực (1đ) và tính I + viết i(t) (1đ).',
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
        slideNumber: 'Bài 4 · Lý thuyết (2đ)',
        title: 'Câu 4 LT: Biểu diễn đại lượng sin bằng véctơ',
        keyPoints: [
          'Lý thuyết (1đ): Môđun véctơ = trị hiệu dụng; góc hợp với trục Ox = pha đầu. Ý nghĩa: thuận tiện cộng/trừ các đại lượng sin cùng tần số bằng phép cộng/trừ véctơ.',
          'Ví dụ (1đ): i = 20√2 sin(ωt − 30°) A ⇒ véctơ İ có môđun I = 20 A, hợp với trục Ox góc −30° (nằm dưới trục hoành 30°).',
        ],
        formulasOrTerms: ['Môđun = trị hiệu dụng', 'Góc Ox = pha đầu', 'I = 20 A, góc −30°'],
        lecturerAddition:
          'Gợi ý chấm 2đ: nêu đúng nguyên tắc biểu diễn (1đ) và vẽ/ghi đúng thông số véctơ İ (1đ).',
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
        slideNumber: 'Bài 5 · Lý thuyết (2đ)',
        title: 'Câu 5 LT: Nhánh thuần điện cảm L',
        keyPoints: [
          'Lý thuyết (1đ): Dòng chậm sau áp 90° (π/2); UL = XL·I với XL = ωL = 2πfL; PL = 0; QL = XL·I² = UL·I (đặc trưng trao đổi năng lượng từ trường).',
          'Ví dụ (1đ): L = 0,1 H, f = 50 Hz, I = 4 A ⇒ XL = 2π·50·0,1 = 31,4 Ω; UL = 31,4 × 4 = 125,6 V; QL = 31,4 × 4² = 502,4 VAr.',
        ],
        formulasOrTerms: ['XL = ωL = 31,4 Ω', 'UL = 125,6 V', 'PL = 0', 'QL = 502,4 VAr'],
        lecturerAddition:
          'Gợi ý chấm 2đ: quan hệ dòng–áp, góc lệch pha, công suất phản kháng (1đ) và tính đúng XL, UL, QL (1đ).',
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
        slideNumber: 'Bài 6 · Lý thuyết (2đ)',
        title: 'Câu 6 LT: Nhánh thuần điện dung C',
        keyPoints: [
          'Lý thuyết (1đ): Dòng vượt trước áp 90°; UC = XC·I với XC = 1/(ωC); QC = −XC·I² = −UC·I (dấu âm vì quy ước tụ điện C phát Q, ngược với L).',
          'Ví dụ (1đ): C = 50 μF, f = 50 Hz, U = 100 V ⇒ XC = 1/(2π·50·50·10⁻⁶) ≈ 63,66 Ω; I = 100/63,66 ≈ 1,57 A; QC ≈ −63,66 × 1,57² ≈ −157 VAr.',
        ],
        formulasOrTerms: ['XC = 1/ωC ≈ 63,66 Ω', 'I ≈ 1,57 A', 'QC = −XC·I² ≈ −157 VAr'],
        lecturerAddition:
          'Gợi ý chấm 2đ: quan hệ dòng–áp, dấu âm và ý nghĩa QC (1đ) và tính đúng XC, I, QC (1đ).',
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
        slideNumber: 'Bài 7 · Lý thuyết (2đ)',
        title: 'Câu 7 LT: Nhánh R–L–C nối tiếp — Tổng trở Z',
        keyPoints: [
          'Lý thuyết (1đ): Z = √(R² + X²) với X = XL − XC; tam giác tổng trở vuông cạnh huyền Z, hai cạnh R và X; tgφ = X/R xác định nhanh góc pha và tính chất mạch.',
          'Ví dụ (1đ): R = 30 Ω, XL = 70 Ω, XC = 30 Ω ⇒ X = 40 Ω; Z = √(30² + 40²) = 50 Ω; tgφ = 40/30 = 1,33 ⇒ φ ≈ 53° > 0 (tính cảm).',
        ],
        formulasOrTerms: ['Z = √(R² + X²)', 'X = XL − XC = 40 Ω', 'Z = 50 Ω', 'tgφ = 1,33 ⇒ φ ≈ 53°'],
        lecturerAddition:
          'Gợi ý chấm 2đ: công thức Z, X và ý nghĩa tam giác tổng trở (1đ) và tính Z, tgφ, kết luận tính chất mạch (1đ).',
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
        slideNumber: 'Bài 8 · Lý thuyết (2đ)',
        title: 'Câu 8 LT: Tam giác công suất P, Q, S',
        keyPoints: [
          'Lý thuyết (1đ): P = U·I·cosφ (W); Q = U·I·sinφ (VAr); S = U·I = √(P² + Q²) (VA) là 3 cạnh tam giác vuông với cạnh huyền S.',
          'Ví dụ (1đ): U = 220 V, I = 10 A, cosφ = 0,8 (φ > 0 ⇒ sinφ = 0,6) ⇒ P = 1760 W; Q = 1320 VAr; S = 2200 VA (kiểm tra 1760² + 1320² = 2200²).',
        ],
        formulasOrTerms: ['P = 1760 W', 'Q = 1320 VAr', 'S = 2200 VA', 'S = √(P² + Q²)'],
        lecturerAddition:
          'Gợi ý chấm 2đ: định nghĩa, đơn vị, quan hệ 3 công suất (1đ) và tính đúng P, Q, S + kiểm tra (1đ).',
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
        slideNumber: 'Bài 9 · Lý thuyết (2đ)',
        title: 'Câu 9 LT: Dạng số phức biểu diễn đại lượng sin',
        keyPoints: [
          'Lý thuyết (1đ): Dạng số mũ İ = I·e^(jψi) = I∠ψi; dạng đại số İ = I·cosψi + j·I·sinψi; tổng trở phức Z = R + jX = Z∠φ.',
          'Ví dụ (1đ): i = 5√2 sin(ωt − 30°) A (I = 5 A, ψi = −30°) ⇒ dạng số mũ İ = 5∠−30° = 5e^(−j30°) A; dạng đại số İ = 4,33 − j2,5 A.',
        ],
        formulasOrTerms: ['İ = I·e^(jψi) = I∠ψi', 'Z = R + jX', 'İ = 5∠−30° A = 4,33 − j2,5 A'],
        lecturerAddition:
          'Gợi ý chấm 2đ: nêu đúng 2 dạng số phức + Z (1đ) và viết đúng İ dưới cả 2 dạng (1đ).',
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
        slideNumber: 'Bài 10 · Lý thuyết (2đ)',
        title: 'Câu 10 LT: Nâng cao hệ số công suất cosφ',
        keyPoints: [
          'Lý thuyết (1đ): C = P(tgφ1 − tgφ)/(ωU²); tăng khả năng dùng nguồn (Pđm = Sđm·cosφ), giảm dòng I = P/(U·cosφ) ⇒ giảm tiết diện dây, tổn hao và sụt áp; mắc tụ bù song song.',
          'Ví dụ (1đ): P = 10 kW, cosφ1 = 0,6 (tgφ1 = 1,333) nâng lên cosφ = 1 (tgφ = 0) ⇒ QC = P(tgφ1 − tgφ) = 10000×1,333 = 13330 VAr ≈ 13,33 kVAr.',
        ],
        formulasOrTerms: ['C = P(tgφ1 − tgφ)/(ωU²)', 'I = P/(U·cosφ)', 'QC = 13,33 kVAr'],
        lecturerAddition:
          'Gợi ý chấm 2đ: ý nghĩa kỹ thuật – kinh tế + công thức C (1đ) và tính đúng QC cần bù (1đ).',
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
        sectionTitle: '0. Phần Lý thuyết & Ví dụ áp dụng LT-2: Dòng điện sin (Câu 1–10 · 2đ/câu)',
        content:
          'Mỗi câu lý thuyết 2 điểm gồm 1 điểm trình bày khái niệm/công thức/ý nghĩa và 1 điểm giải ví dụ áp dụng nhanh: Câu 1 các đại lượng đặc trưng (f = 1/T = ω/2π, U = Um/√2); Câu 2 góc lệch pha φ = ψu − ψi xét tính cảm/dung; Câu 3 trị số hiệu dụng và ý nghĩa tác dụng nhiệt/lực tương đương DC; Câu 4 biểu diễn véctơ (môđun = hiệu dụng, góc = pha đầu); Câu 5 nhánh thuần L (dòng chậm sau áp 90°, XL = ωL, PL = 0, QL > 0); Câu 6 nhánh thuần C (dòng vượt trước áp 90°, XC = 1/ωC, QC < 0); Câu 7 nhánh RLC nối tiếp (Z = √(R² + X²), tgφ = X/R); Câu 8 tam giác công suất P, Q, S; Câu 9 biểu diễn số phức dạng mũ/đại số và Z = R + jX; Câu 10 ý nghĩa kỹ thuật – kinh tế nâng cao cosφ và công thức tụ bù C = P(tgφ1 − tgφ)/(ωU²).',
        emphasisNote:
          'Khi thi vấn đáp Kỹ thuật điện, câu Lý thuyết chiếm 2 điểm (trả lời ngắn gọn khái niệm + ví dụ số) ghép cùng câu Bài tập 8 điểm (3 lệnh) để thành trọn 10 điểm.',
      },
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
          id: 'ee-lt-c1',
          difficulty: 'Cơ bản',
          question:
            'Bài 1 · Lý thuyết (2đ): Nêu các đại lượng đặc trưng của dòng điện sin và áp dụng cho u = 220√2 sin(314t + 30°) V.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): Công thức liên hệ f = 1/T = ω/2π; Um, Im là trị cực đại; (ωt + ψ) là góc pha với ψ là pha đầu; ω tần số góc (rad/s), T chu kỳ (s), f tần số (Hz).',
            'Ví dụ (1đ): Um = 220√2 ≈ 311 V; trị hiệu dụng U = Um/√2 = 220 V; ω = 314 rad/s; f = ω/2π = 50 Hz; T = 1/f = 0,02 s; pha đầu ψu = 30°.',
          ],
          mandatoryKeywords: ['f = 1/T = ω/2π', 'Um = 311 V', 'U = 220 V', 'ω = 314 rad/s', 'f = 50 Hz', 'T = 0,02 s', 'ψu = 30°'],
          commonTrap: 'Nhầm trị cực đại Um = 220 V hoặc nhầm đơn vị ω (rad/s) với f (Hz).',
        },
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
          id: 'ee-lt-c2',
          difficulty: 'Cơ bản',
          question:
            'Bài 2 · Lý thuyết (2đ): Nêu công thức và 3 trường hợp góc lệch pha φ; áp dụng với u = 100√2 sin(ωt + 60°) V và i = 5√2 sin(ωt + 15°) A.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): φ = ψu − ψi. Nếu φ > 0: áp vượt trước dòng (tính cảm); φ < 0: áp chậm sau dòng (tính dung); φ = 0: trùng pha (thuần trở).',
            'Ví dụ (1đ): φ = 60° − 15° = 45° > 0 ⇒ điện áp vượt trước dòng điện 45° ⇒ mạch có tính chất điện cảm.',
          ],
          mandatoryKeywords: ['φ = ψu − ψi', 'tính cảm', 'tính dung', 'thuần trở', 'φ = 45°'],
          commonTrap: 'Tính ngược dấu φ = ψi − ψu dẫn tới kết luận sai tính cảm/tính dung.',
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
          id: 'ee-lt-c3',
          difficulty: 'Cơ bản',
          question:
            'Bài 3 · Lý thuyết (2đ): Nêu định nghĩa, ý nghĩa trị số hiệu dụng của dòng điện sin và áp dụng cho Im = 14,14 A, ψi = −20°.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): Công thức I = Im/√2; định nghĩa I = √[(1/T)·∫₀ᵀ i² dt]. Ý nghĩa: tương đương dòng một chiều gây cùng tác dụng nhiệt (hoặc lực) trong cùng thời gian.',
            'Ví dụ (1đ): I = 14,14/√2 = 10 A; biểu thức tức thời viết theo I là i(t) = 10√2 sin(ωt − 20°) A.',
          ],
          mandatoryKeywords: ['I = Im/√2', 'tác dụng nhiệt', 'dòng một chiều', 'I = 10 A', 'i(t) = 10√2 sin(ωt − 20°)'],
          commonTrap: 'Quên ý nghĩa vật lý (cùng tác dụng nhiệt với dòng DC) hoặc quên nhân √2 khi viết lại i(t).',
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
          id: 'ee-lt-c4',
          difficulty: 'Cơ bản',
          question:
            'Bài 4 · Lý thuyết (2đ): Nêu nguyên tắc, ý nghĩa biểu diễn đại lượng sin bằng véctơ và áp dụng cho i = 20√2 sin(ωt − 30°) A.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): Môđun véctơ = trị số hiệu dụng; góc hợp với trục Ox = pha đầu. Ý nghĩa: thuận tiện cộng/trừ các đại lượng sin cùng tần số.',
            'Ví dụ (1đ): Véctơ İ có môđun I = 20 A, hợp với trục Ox góc −30° (nằm dưới trục hoành 30°).',
          ],
          mandatoryKeywords: ['trị hiệu dụng', 'pha đầu', 'cộng trừ cùng tần số', 'I = 20 A', '−30°'],
          commonTrap: 'Lấy môđun véctơ bằng trị cực đại 20√2 thay vì trị hiệu dụng 20 A.',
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
          id: 'ee-lt-c5',
          difficulty: 'Cơ bản',
          question:
            'Bài 5 · Lý thuyết (2đ): Trình bày quan hệ dòng–áp, công suất trong nhánh thuần điện cảm L; áp dụng với L = 0,1 H, f = 50 Hz, I = 4 A.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): Dòng chậm sau áp góc π/2 (90°); UL = XL·I với XL = ωL = 2πfL; PL = 0; QL = XL·I² = UL·I.',
            'Ví dụ (1đ): XL = 2π·50·0,1 = 31,4 Ω; UL = 31,4 × 4 = 125,6 V; QL = 31,4 × 4² = 502,4 VAr.',
          ],
          mandatoryKeywords: ['chậm sau áp 90°', 'PL = 0', 'XL = 31,4 Ω', 'UL = 125,6 V', 'QL = 502,4 VAr'],
          commonTrap: 'Nhầm dòng vượt trước áp hoặc quên nêu công suất tác dụng PL = 0.',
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
          id: 'ee-lt-c6',
          difficulty: 'Cơ bản',
          question:
            'Bài 6 · Lý thuyết (2đ): Trình bày quan hệ dòng–áp, dấu công suất phản kháng QC trong nhánh thuần điện dung C; áp dụng với C = 50 μF, f = 50 Hz, U = 100 V.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): Dòng vượt trước áp 90°; UC = XC·I với XC = 1/ωC; QC = −XC·I² = −UC·I (dấu âm vì quy ước tụ điện phát công suất phản kháng).',
            'Ví dụ (1đ): XC = 1/(2π·50·50·10⁻⁶) ≈ 63,66 Ω; I = 100/63,66 ≈ 1,57 A; QC ≈ −63,66 × 1,57² ≈ −157 VAr.',
          ],
          mandatoryKeywords: ['vượt trước áp 90°', 'QC âm', 'XC = 63,66 Ω', 'I = 1,57 A', 'QC = −157 VAr'],
          commonTrap: 'Quên dấu trừ của QC = −XC·I² hoặc quên đổi 50 μF = 50·10⁻⁶ F.',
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
          id: 'ee-lt-c7',
          difficulty: 'Cơ bản',
          question:
            'Bài 7 · Lý thuyết (2đ): Viết công thức tổng trở Z, tam giác tổng trở nhánh R–L–C nối tiếp và áp dụng với R = 30 Ω, XL = 70 Ω, XC = 30 Ω.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): Z = √(R² + X²) với X = XL − XC; tam giác tổng trở vuông cạnh huyền Z, hai cạnh R, X; tgφ = X/R.',
            'Ví dụ (1đ): X = 70 − 30 = 40 Ω; Z = √(30² + 40²) = 50 Ω; tgφ = 40/30 = 1,33 ⇒ φ ≈ 53° > 0 (XL > XC) ⇒ mạch có tính cảm.',
          ],
          mandatoryKeywords: ['Z = √(R² + X²)', 'X = XL − XC', 'tgφ = X/R', 'Z = 50 Ω', 'φ ≈ 53°', 'tính cảm'],
          commonTrap: 'Cộng XL + XC hoặc quên kết luận tính chất mạch sau khi tìm góc φ.',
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
          id: 'ee-lt-c8',
          difficulty: 'Cơ bản',
          question:
            'Bài 8 · Lý thuyết (2đ): Trình bày định nghĩa, đơn vị, tam giác công suất P, Q, S và áp dụng với U = 220 V, I = 10 A, cosφ = 0,8 (φ > 0).',
          modelAnswerOutline: [
            'Lý thuyết (1đ): P = UIcosφ (W), Q = UIsinφ (VAr), S = UI = √(P² + Q²) (VA) là 3 cạnh của tam giác vuông (S cạnh huyền).',
            'Ví dụ (1đ): P = 220×10×0,8 = 1760 W; Q = 220×10×0,6 = 1320 VAr; S = 220×10 = 2200 VA (kiểm tra 1760² + 1320² = 2200²).',
          ],
          mandatoryKeywords: ['P = UIcosφ', 'Q = UIsinφ', 'S = √(P² + Q²)', 'P = 1760 W', 'Q = 1320 VAr', 'S = 2200 VA'],
          commonTrap: 'Nhầm đơn vị W / VAr / VA hoặc không biết tính sinφ = 0,6 khi cosφ = 0,8.',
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
          id: 'ee-lt-c9',
          difficulty: 'Cơ bản',
          question:
            'Bài 9 · Lý thuyết (2đ): Nêu 2 dạng số phức biểu diễn đại lượng sin, công thức tổng trở phức Z và áp dụng cho i = 5√2 sin(ωt − 30°) A.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): Dạng số mũ İ = I·e^(jψi) = I∠ψi; dạng đại số İ = Icosψi + jIsinψi; tổng trở phức Z = R + jX = Z∠φ.',
            'Ví dụ (1đ): I = 5 A, ψi = −30° ⇒ số mũ İ = 5∠−30° = 5e^(−j30°) A; đại số İ = 4,33 − j2,5 A.',
          ],
          mandatoryKeywords: ['İ = I·e^(jψi)', 'İ = Icosψi + jIsinψi', 'Z = R + jX', '5∠−30°', '4,33 − j2,5 A'],
          commonTrap: 'Dùng biên độ cực đại 5√2 làm môđun số phức hoặc đổi sai dấu phần ảo −j2,5.',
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
          id: 'ee-lt-c10',
          difficulty: 'Cơ bản',
          question:
            'Bài 10 · Lý thuyết (2đ): Nêu công thức tụ bù C, ý nghĩa kỹ thuật – kinh tế của việc nâng cao cosφ và áp dụng với P = 10 kW, cosφ1 = 0,6 nâng lên 1.',
          modelAnswerOutline: [
            'Lý thuyết (1đ): C = P(tgφ1 − tgφ)/(ωU²); tăng khả năng dùng nguồn (Pđm = Sđm·cosφ), giảm dòng I = P/(U·cosφ) ⇒ giảm tiết diện dây, tổn hao và sụt áp; mắc tụ song song.',
            'Ví dụ (1đ): tgφ1 = 1,333, tgφ = 0 ⇒ QC = P(tgφ1 − tgφ) = 10000 × 1,333 = 13330 VAr ≈ 13,33 kVAr.',
          ],
          mandatoryKeywords: ['C = P(tgφ1 - tgφ)/(ωU²)', 'Pđm = Sđm·cosφ', 'giảm dòng I', 'tụ song song', 'QC = 13,33 kVAr'],
          commonTrap: 'Quên đổi P = 10 kW = 10000 W hoặc tính nhầm sang tụ bù C khi đề chỉ hỏi QC.',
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
  attachCExerciseCode({
    id: 'c-programming-kdl-bt-part1',
    courseName: 'Lập trình ngôn ngữ C',
    sessionTitle: 'BT · Kiểu dữ liệu — Phần 1 (Câu 2 · 10 đề · 8đ)',
    lecturerName: 'Khoa Công nghệ Thông tin',
    createdAt: '2026-12-17T12:00:00.000Z',
    updatedAt: '2026-12-17T12:00:00.000Z',
    slideCount: 32,
    durationLabel: '41:41',
    rawTranscript:
      '00:00–01:57 (Giới thiệu & Cấu trúc 3 lệnh Câu 2 — 8đ): Bộ 10 đề thực hành lập trình C thuộc chủ đề Kiểu dữ liệu (Đề 1, 2, 3, 5, 6, 7, 9, 10, 11, 13). Mỗi đề có 3 lệnh nối tiếp: Lệnh 1 (2đ — Thông hiểu: khai báo biến, nhập/xuất cơ bản), Lệnh 2 (3đ — Vận dụng: cài đặt công thức/xử lý hoàn chỉnh trên nền Lệnh 1), Lệnh 3 (3đ — Vận dụng cao: biện luận tràn số, ép kiểu, sai số dấu phẩy động, kiểm tra hợp lệ và giải thích lý thuyết đằng sau code).\n\n' +
      '01:58–07:15 (Đề 1 — Chu vi & diện tích hình tròn): Lệnh 1: float r; scanf("%f", &r); in %.2f. Lệnh 2: #define PI 3.14159; C = 2 * PI * r; S = PI * r * r; giải thích tiền xử lý #define thay thế văn bản trước khi biên dịch. Lệnh 3: #define PI 3.14159265358979; khai báo float rf; double rd, Sf, Sd; kiểm tra if (rf <= 0) return 1; tính Sf = PI * rf * rf và Sd = PI * rd * rd, in %.10f; giải thích float (~6–7 chữ số có nghĩa, 4 byte) vs double (~15–16 chữ số có nghĩa, 8 byte).\n\n' +
      '07:16–11:47 (Đề 2 — Tiền điện bậc thang): Giá bậc 1 (0–100 kWh): 1.678 đ; bậc 2 (>100 kWh): 2.074 đ. Lệnh 1: int soDien; scanf("%d", &soDien);. Lệnh 2: double tongTien; if (soDien <= 100) tongTien = soDien * 1678.0; else tongTien = 100 * 1678.0 + (soDien - 100) * 2074.0; in %.0f. Lệnh 3: Đổi sang long soDien; double tongTien; scanf("%ld", &soDien); if (soDien < 0) return 1; giải thích tràn số nguyên int (tối đa ~2,14 tỷ) và lý do chọn double cho tiền tệ.\n\n' +
      '11:48–15:30 (Đề 3 — Đổi độ C sang độ F): Công thức F = C * 9 / 5 + 32. Lệnh 1: float doC; scanf("%f", &doC); in %.2f. Lệnh 2: doF = doC * 9.0 / 5.0 + 32;. Lệnh 3: So sánh doF_sai = doC * (9 / 5) + 32 (vì 9/5 là chia nguyên cho kết quả 1, mất phần 0.8) với doF_dung = doC * 9.0 / 5.0 + 32 (ép kiểu ngầm định — implicit conversion sang số thực).\n\n' +
      '15:31–19:03 (Đề 5 — Chỉ số khối cơ thể BMI): Công thức BMI = canNang / (chieuCao * chieuCao). Lệnh 1: float canNang, chieuCao; nhập kg và m, in %.2f. Lệnh 2: bmi = canNang / (chieuCao * chieuCao); giải thích dùng phép nhân trực tiếp nhanh hơn và không cần nạp <math.h> hay pow(). Lệnh 3: Kiểm tra if (chieuCao <= 0) return 1; tránh lỗi chia cho 0 gây INF/NaN; phân loại 4 mức: <18.5 Thiếu cân, <25 Bình thường, <30 Thừa cân, >=30 Béo phì.\n\n' +
      '19:04–22:40 (Đề 6 — Tính lương theo giờ làm việc): Giờ chuẩn 8h; vượt 8h tính hệ số 1.5. Lệnh 1: int soGio; float donGia; (%d, %f). Lệnh 2: if (soGio <= 8) luong = soGio * donGia; else luong = 8 * donGia + (soGio - 8) * donGia * 1.5;. Lệnh 3: Đổi sang double donGia, luong; (scanf("%lf", &donGia);) vì double có 15–16 chữ số có nghĩa, an toàn cho dữ liệu tài chính hơn float (6–7 chữ số) và tránh cắt lẻ của int.\n\n' +
      '22:41–26:24 (Đề 7 — Đổi số giây sang giờ : phút : giây & ngày): Lệnh 1: long tongGiay; scanf("%ld", &tongGiay);. Lệnh 2: gio = tongGiay / 3600; phut = (tongGiay % 3600) / 60; giay = tongGiay % 60;. Lệnh 3: Mở rộng cho > 1 triệu giây: ngay = tongGiay / 86400; gio = (tongGiay % 86400) / 3600; phut = (tongGiay % 3600) / 60; giay = tongGiay % 60; giải thích kích thước long (8 byte trên 64-bit, cân nhắc long long trên hệ 32-bit) so với int (max 2.147.483.647).\n\n' +
      '26:25–30:12 (Đề 9 — Tính giai thừa n! & phát hiện tràn long long): Lệnh 1: int n; if (n < 0) return 1; (guard clause). Lệnh 2: long long giaiThua = 1; for (i = 1; i <= n; i++) giaiThua = giaiThua * i; in %lld. Lệnh 3: #include <limits.h>, kiểm tra tràn TRƯỚC khi nhân: if (giaiThua > LLONG_MAX / i) { tranSo = 1; break; }; giải thích từ n = 21 thì 21! ≈ 5.1e19 vượt LLONG_MAX ≈ 9.22e18.\n\n' +
      '30:13–33:18 (Đề 10 — Tổng, trung bình cộng, max/min dãy số thực): Lệnh 1: int n, i; double x[100]; scanf("%lf", &x[i]);. Lệnh 2: Cộng dồn tong += x[i]; ngay trong vòng lặp nhập, trungBinh = tong / n;, in %.3f. Lệnh 3: if (n <= 0) return 1;; khởi tạo gtMax = gtMin = x[0]; (tuyệt đối không gán bằng 0 để tránh sai khi dãy toàn số âm), duyệt từ i = 1 đến n - 1.\n\n' +
      '33:19–36:36 (Đề 11 — Tính chất số nguyên & đếm với do...while): Lệnh 1: int n; scanf("%d", &n);. Lệnh 2: Dùng hai khối if độc lập xét chẵn/lẻ (n % 2 == 0) và xét dấu (n > 0 / n < 0 / n == 0). Lệnh 3: Đếm số chẵn/lẻ tới khi nhập 0 bằng do { scanf("%d", &n); if (n != 0) { if (n % 2 == 0) demChan++; else demLe++; } } while (n != 0); (không dùng mảng, dùng do...while vì cần nhập ít nhất 1 lần trước khi kiểm tra dừng).\n\n' +
      '36:37–40:23 (Đề 13 — Gửi tiết kiệm ngân hàng: lãi đơn vs lãi kép): Lệnh 1: double soTienGoc; float laiSuat; int soNam; (%lf, %f, %d). Lệnh 2: Lãi đơn soTienNhan = soTienGoc + soTienGoc * laiSuat * soNam / 100;. Lệnh 3: Lãi kép dùng for (i = 1; i <= soNam; i++) tienLaiKep = tienLaiKep + tienLaiKep * laiSuat / 100;; so sánh lãi kép >= lãi đơn (bằng khi soNam = 0 hoặc 1).\n\n' +
      '40:24–41:41 (Tổng kết ôn tập): 4 mẹo đạt điểm tối đa: (1) tự gõ tay từng chương trình để quen cú pháp và đặc tả; (2) học theo tiến trình 1 → 2 → 3; (3) tập nói giải thích lý thuyết ở Lệnh 3 trong 2–3 phút; (4) ôn song song lý thuyết Câu 1 cùng chủ đề Kiểu dữ liệu.',
    summary:
      'Trọn bộ Bài tập vấn đáp Lập trình ngôn ngữ C — Chủ đề Kiểu dữ liệu (Phần 1, 41:41): 10 đề thực hành Câu 2 (Đề 1, 2, 3, 5, 6, 7, 9, 10, 11, 13, 8 điểm/đề) theo tiến trình 3 lệnh (2đ – 3đ – 3đ) gắn chặt với lý thuyết tràn số, độ chính xác dấu phẩy động, chia nguyên/ép kiểu và kiểm tra điều kiện biên.',
    slideNotes: [
      {
        slideNumber: 'Slide 01',
        title: 'Tổng quan Câu 2 (8đ) · Chủ đề Kiểu dữ liệu (10 Đề)',
        keyPoints: [
          '10 đề trong video: Đề 1, 2, 3, 5, 6, 7, 9, 10, 11, 13 (mỗi đề 8 điểm).',
          'Cấu trúc 3 lệnh tăng tiến: Lệnh 1 (2đ — Thông hiểu: khai báo biến & nhập/xuất) → Lệnh 2 (3đ — Vận dụng: tính toán & in kết quả trên nền Lệnh 1) → Lệnh 3 (3đ — Vận dụng cao: bẫy tràn số, sai số float/double, chia nguyên, kiểm tra hợp lệ & giải thích).',
          'Điểm phân loại nằm ở khả năng nói rõ TẠI SAO chọn kiểu dữ liệu và xử lý điều kiện biên như vậy.',
        ],
        formulasOrTerms: ['Lệnh 1 (2đ)', 'Lệnh 2 (3đ)', 'Lệnh 3 (3đ)', 'Kiểu dữ liệu C'],
        lecturerAddition:
          'Giảng viên nhấn mạnh không xóa code Lệnh 1 khi làm Lệnh 2, và Lệnh 3 phát triển tiếp trên Lệnh 2; trọng tâm vấn đáp là giải thích được bản chất đằng sau từng dòng code.',
      },
      {
        slideNumber: 'Đề 1 · Lệnh 1',
        title: 'Hình tròn: Khai báo & nhập/xuất bán kính r (2đ)',
        keyPoints: [
          'Khai báo biến thực float r; vì bán kính có thể là số thập phân.',
          'Nhập bằng scanf("%f", &r); (chú ý dấu & lấy địa chỉ biến).',
          'Xuất lại giá trị với 2 chữ số thập phân bằng đặc tả "%.2f".',
        ],
        formulasOrTerms: ['float r;', 'scanf("%f", &r);', 'printf("%.2f", r);'],
        lecturerAddition:
          'Phải giải thích được vì sao chọn float thay vì int và nhớ toán tử & trong scanf.',
      },
      {
        slideNumber: 'Đề 1 · Lệnh 2',
        title: 'Hình tròn: Hằng số PI, chu vi C & diện tích S (3đ)',
        keyPoints: [
          'Định nghĩa hằng số tiền xử lý: #define PI 3.14159 (không có dấu ; ở cuối).',
          'Tính chu vi C = 2 * PI * r; và diện tích S = PI * r * r; trên nền biến r từ Lệnh 1.',
          'In kết quả định dạng %.2f.',
        ],
        formulasOrTerms: ['#define PI 3.14159', 'C = 2 * PI * r', 'S = PI * r * r'],
        lecturerAddition:
          'Giảng viên thường hỏi: "#define hoạt động ở giai đoạn nào?" — trả lời: giai đoạn tiền xử lý (preprocessor), thay thế trực tiếp chuỗi văn bản trước khi biên dịch và không tốn bộ nhớ biến.',
      },
      {
        slideNumber: 'Đề 1 · Lệnh 3',
        title: 'Hình tròn: So sánh sai số float vs double & chặn r <= 0 (3đ)',
        keyPoints: [
          'Nâng độ chính xác hằng số: #define PI 3.14159265358979.',
          'Kiểm tra hợp lệ đầu vào: if (rf <= 0) { printf("Ban kinh khong hop le!"); return 1; }.',
          'Khai báo song song float rf; và double rd, Sf, Sd; (nhập rd bằng %lf), tính Sf và Sd rồi in bằng %.10f để lộ sai số sau chữ số thứ 6–7.',
        ],
        formulasOrTerms: ['float (4B · 6–7 chữ số)', 'double (8B · 15–16 chữ số)', '%.10f', 'if (rf <= 0) return 1;'],
        lecturerAddition:
          'Câu giải thích ăn điểm: float chuẩn IEEE 754 đơn chỉ giữ khoảng 6–7 chữ số có nghĩa nên đuôi thập phân ở %.10f bị nhiễu, còn double giữ tới 15–16 chữ số có nghĩa.',
      },
      {
        slideNumber: 'Đề 2 · Lệnh 1',
        title: 'Tiền điện: Khai báo & nhập chỉ số điện tiêu thụ (2đ)',
        keyPoints: [
          'Số kWh ở mức cơ bản dùng số nguyên int soDien;.',
          'Nhập dữ liệu với scanf("%d", &soDien); và in xác nhận bằng %d.',
        ],
        formulasOrTerms: ['int soDien;', 'scanf("%d", &soDien);', '%d'],
        lecturerAddition:
          'Lưu ý dùng tên biến có ý nghĩa (soDien) giúp dễ theo dõi khi mở rộng sang bậc thang ở Lệnh 2.',
      },
      {
        slideNumber: 'Đề 2 · Lệnh 2',
        title: 'Tiền điện: Tính tiền điện 2 bậc (0–100 & >100 kWh) (3đ)',
        keyPoints: [
          'Bậc 1 (0–100 kWh): 1.678 đ/kWh; Bậc 2 (>100 kWh): 2.074 đ/kWh.',
          'Dùng double tongTien; để không tràn khi hóa đơn lớn: if (soDien <= 100) tongTien = soDien * 1678.0; else tongTien = 100 * 1678.0 + (soDien - 100) * 2074.0;.',
          'In số tiền nguyên đồng bằng printf("%.0f", tongTien);.',
        ],
        formulasOrTerms: ['100 * 1678.0 + (soDien - 100) * 2074.0', 'double tongTien;', '%.0f'],
        lecturerAddition:
          'Cạm bẫy hay gặp: lấy toàn bộ soDien nhân 2074 khi vượt 100 kWh thay vì tách 100 số đầu nhân 1678 và phần dư (soDien - 100) nhân 2074.',
      },
      {
        slideNumber: 'Đề 2 · Lệnh 3',
        title: 'Tiền điện: Mở rộng kiểu long chống tràn int & chặn âm (3đ)',
        keyPoints: [
          'Nâng kiểu chỉ số điện lên long soDien; với đặc tả nhập scanf("%ld", &soDien);.',
          'Kiểm tra hợp lệ: if (soDien < 0) return 1; vì số điện tiêu thụ không thể âm.',
          'Giải thích nguy cơ tràn số int (giá trị cực đại ~2,14 tỷ) nếu tính tiền điện công nghiệp/tích lũy lớn hoặc nhân số nguyên trước khi gán sang double.',
        ],
        formulasOrTerms: ['long soDien;', 'scanf("%ld", &soDien);', 'int max ≈ 2,14 tỷ', 'if (soDien < 0) return 1;'],
        lecturerAddition:
          'Viết hằng 1678.0 và 2074.0 (có .0) buộc phép nhân thực hiện bằng số thực double ngay từ đầu, tránh tràn trung gian kiểu int.',
      },
      {
        slideNumber: 'Đề 3 · Lệnh 1',
        title: 'Nhiệt độ: Khai báo & nhập độ C (2đ)',
        keyPoints: [
          'Khai báo float doC; để nhận cả nhiệt độ lẻ thập phân hoặc âm.',
          'Nhập scanf("%f", &doC); và in %.2f.',
        ],
        formulasOrTerms: ['float doC;', 'scanf("%f", &doC);', '%.2f'],
        lecturerAddition:
          'Nhắc nhanh nhiệt độ C có thể âm (ví dụ -5.5 °C) nên không dùng unsigned.',
      },
      {
        slideNumber: 'Đề 3 · Lệnh 2',
        title: 'Nhiệt độ: Chuyển đổi từ độ C sang độ F (3đ)',
        keyPoints: [
          'Cài đặt công thức: doF = doC * 9.0 / 5.0 + 32;.',
          'Hiển thị kết quả đối chiếu độ C và độ F với %.2f.',
        ],
        formulasOrTerms: ['F = C * 9.0 / 5.0 + 32', 'doF'],
        lecturerAddition:
          'Phải viết 9.0 / 5.0 (hoặc 1.8) thay vì 9 / 5; đây chính là mấu chốt được khai thác sâu ở Lệnh 3.',
      },
      {
        slideNumber: 'Đề 3 · Lệnh 3',
        title: 'Nhiệt độ: Bẫy chia nguyên (9 / 5) vs ép kiểu ngầm định (3đ)',
        keyPoints: [
          'Viết và chạy song song hai biểu thức: doF_sai = doC * (9 / 5) + 32; và doF_dung = doC * 9.0 / 5.0 + 32;.',
          'Giải thích lỗi: trong C, toán hạng đều là int thì phép chia 9 / 5 là CHIA NGUYÊN cho kết quả 1 (cắt bỏ phần 0.8), khiến kết quả sai lệch hoàn toàn.',
          'Giải thích cách đúng: dùng 9.0 / 5.0 kích hoạt ép kiểu ngầm định (implicit conversion) nâng phép chia lên kiểu thực (= 1.8).',
        ],
        formulasOrTerms: ['9 / 5 == 1 (chia nguyên)', '9.0 / 5.0 == 1.8', 'Ép kiểu ngầm định'],
        lecturerAddition:
          'Câu tủ của giám khảo khi hỏi Lệnh 3: "9 / 5 trong C ra mấy và tại sao?". Trả lời dứt khoát: ra 1 vì hai toán hạng đều là số nguyên nên bị cắt cụt phần thập phân.',
      },
      {
        slideNumber: 'Đề 5 · Lệnh 1',
        title: 'BMI: Khai báo & nhập cân nặng (kg), chiều cao (m) (2đ)',
        keyPoints: [
          'Khai báo float canNang, chieuCao;.',
          'Nhập bằng hai lệnh scanf("%f", &canNang); và scanf("%f", &chieuCao);, xuất lại với %.2f.',
        ],
        formulasOrTerms: ['float canNang, chieuCao;', 'kg & m', '%.2f'],
        lecturerAddition:
          'Chú ý đơn vị chiều cao là mét (ví dụ 1.70 m) chứ không phải cm để công thức BMI chính xác.',
      },
      {
        slideNumber: 'Đề 5 · Lệnh 2',
        title: 'BMI: Tính chỉ số BMI không cần pow() (3đ)',
        keyPoints: [
          'Tính trực tiếp bmi = canNang / (chieuCao * chieuCao);.',
          'In chỉ số BMI với %.2f.',
          'Ưu điểm: phép nhân trực tiếp chieuCao * chieuCao chạy nhanh hơn hàm lũy thừa pow() và không cần #include <math.h>.',
        ],
        formulasOrTerms: ['canNang / (chieuCao * chieuCao)', 'Không cần <math.h>', 'Tránh pow()'],
        lecturerAddition:
          'Nếu dùng pow(chieuCao, 2) mà quên #include <math.h> (hoặc thiếu -lm trên một số trình biên dịch), chương trình sẽ báo lỗi hoặc kém tối ưu hơn nhân trực tiếp.',
      },
      {
        slideNumber: 'Đề 5 · Lệnh 3',
        title: 'BMI: Chống chia cho 0 (INF/NaN) & phân loại 4 ngưỡng (3đ)',
        keyPoints: [
          'Kiểm tra đầu vào trước khi chia: if (chieuCao <= 0 || canNang <= 0) return 1; để tránh chia cho 0 sinh ra INF hoặc NaN khi chạy.',
          'Phân loại 4 mức bằng chuỗi if ... else if: < 18.5 (Thiếu cân), < 25 (Bình thường), < 30 (Thừa cân), >= 30 (Béo phì).',
        ],
        formulasOrTerms: ['if (chieuCao <= 0) return 1;', 'INF / NaN', '<18.5 | <25 | <30 | >=30'],
        lecturerAddition:
          'Phải giải thích được chia 0 ở số thực trong C không văng lỗi biên dịch mà cho ra INF/NaN (vô cùng / không phải số) lúc runtime.',
      },
      {
        slideNumber: 'Đề 6 · Lệnh 1',
        title: 'Tính lương: Nhập số giờ làm & đơn giá giờ (2đ)',
        keyPoints: [
          'Khai báo int soGio; (giờ làm nguyên) và float donGia;.',
          'Dùng đúng đặc tả %d cho soGio và %f cho donGia.',
        ],
        formulasOrTerms: ['int soGio;', 'float donGia;', '%d và %f'],
        lecturerAddition:
          'Có thể hỏi thêm nếu giờ làm có nửa giờ (8.5h) thì nên đổi soGio sang float/double.',
      },
      {
        slideNumber: 'Đề 6 · Lệnh 2',
        title: 'Tính lương: Phân bậc vượt 8 giờ với hệ số 1.5 (3đ)',
        keyPoints: [
          'Nếu soGio <= 8: luong = soGio * donGia;.',
          'Nếu soGio > 8: luong = 8 * donGia + (soGio - 8) * donGia * 1.5;.',
          'In kết quả định dạng %.2f hoặc %.0f.',
        ],
        formulasOrTerms: ['8 * donGia + (soGio - 8) * donGia * 1.5', 'Hệ số 1.5'],
        lecturerAddition:
          'Chỉ phần giờ tăng ca (soGio - 8) mới nhân hệ số 1.5, không nhân 1.5 cho cả 8 giờ hành chính.',
      },
      {
        slideNumber: 'Đề 6 · Lệnh 3',
        title: 'Tính lương: Nâng cấp lên double (%lf) cho bài toán tài chính (3đ)',
        keyPoints: [
          'Chuyển donGia và luong sang kiểu double; cập nhật scanf thành scanf("%lf", &donGia);.',
          'Giải thích: tiền tệ cần độ chính xác lớn (15–16 chữ số có nghĩa của double); dùng float (6–7 chữ số) dễ làm tròn sai ở hàng đồng/chục đồng khi số tiền lên hàng chục triệu, còn int lại cắt cụt phần lẻ hệ số 1.5.',
        ],
        formulasOrTerms: ['double donGia, luong;', 'scanf("%lf", &donGia);', '15–16 chữ số có nghĩa'],
        lecturerAddition:
          'Lỗi kinh điển nhất khi nâng cấp từ float sang double là sửa kiểu biến nhưng quên đổi %f thành %lf trong scanf!',
      },
      {
        slideNumber: 'Đề 7 · Lệnh 1',
        title: 'Đổi giây: Khai báo kiểu long & nhập tổng số giây (2đ)',
        keyPoints: [
          'Dùng kiểu long tongGiay; để chuẩn bị cho khoảng giá trị lớn hơn int thông thường.',
          'Nhập bằng scanf("%ld", &tongGiay); và xuất kiểm tra bằng %ld.',
        ],
        formulasOrTerms: ['long tongGiay;', 'scanf("%ld", &tongGiay);', '%ld'],
        lecturerAddition:
          'Phải khớp cặp kiểu long với đặc tả %ld.',
      },
      {
        slideNumber: 'Đề 7 · Lệnh 2',
        title: 'Đổi giây: Tách giờ, phút, giây bằng phép chia (/) và dư (%) (3đ)',
        keyPoints: [
          '1 giờ = 3600 giây, 1 phút = 60 giây.',
          'gio = tongGiay / 3600; (chia nguyên lấy phần giờ).',
          'phut = (tongGiay % 3600) / 60; (lấy số giây dư sau khi trừ giờ rồi chia 60).',
          'giay = tongGiay % 60; (phần dư cuối cùng).',
        ],
        formulasOrTerms: ['gio = tongGiay / 3600', 'phut = (tongGiay % 3600) / 60', 'giay = tongGiay % 60'],
        lecturerAddition:
          'Toán tử chia lấy dư (%) chỉ hoạt động với toán hạng kiểu nguyên.',
      },
      {
        slideNumber: 'Đề 7 · Lệnh 3',
        title: 'Đổi giây: Mở rộng thêm "ngày" & phân tích long vs int / long long (3đ)',
        keyPoints: [
          'Với giá trị > 1 triệu giây (1 ngày = 86.400 giây): ngay = tongGiay / 86400; gio = (tongGiay % 86400) / 3600; phut = (tongGiay % 3600) / 60; giay = tongGiay % 60;.',
          'Kiểm tra if (tongGiay < 0) return 1;.',
          'Phân tích kích thước: int (4 byte, max 2.147.483.647 ≈ 68 năm giây); long trên Windows/hệ 32-bit chỉ 4 byte bằng int nên muốn chắc chắn > 8 byte trên mọi hệ điều hành phải dùng long long (%lld).',
        ],
        formulasOrTerms: ['86400 giây/ngày', 'int max = 2.147.483.647', 'long (4B/8B) vs long long (8B)'],
        lecturerAddition:
          'Chi tiết phân biệt long 4 byte trên 32-bit/Windows với 8 byte trên 64-bit Linux giúp câu trả lời rất sâu và thuyết phục.',
      },
      {
        slideNumber: 'Đề 9 · Lệnh 1',
        title: 'Giai thừa n!: Nhập n & kiểm tra guard clause n < 0 (2đ)',
        keyPoints: [
          'Khai báo int n; và nhập scanf("%d", &n);.',
          'Đặt ngay guard clause: if (n < 0) { printf("Khong tinh duoc giai thua so am!"); return 1; }.',
        ],
        formulasOrTerms: ['int n;', 'if (n < 0) return 1;', 'Guard clause'],
        lecturerAddition:
          'Giai thừa chỉ xác định trên số nguyên không âm (0! = 1); xử lý n < 0 ngay đầu hàm giúp code sạch, tránh lồng if sâu.',
      },
      {
        slideNumber: 'Đề 9 · Lệnh 2',
        title: 'Giai thừa n!: Tính bằng vòng lặp for & kiểu long long (3đ)',
        keyPoints: [
          'Khởi tạo long long giaiThua = 1; (giá trị trung hòa phép nhân và xử lý đúng luôn cho 0! = 1).',
          'Vòng lặp: for (i = 1; i <= n; i++) giaiThua = giaiThua * i;.',
          'In kết quả bằng đặc tả %lld.',
        ],
        formulasOrTerms: ['long long giaiThua = 1;', 'for (i = 1; i <= n; i++)', '%lld'],
        lecturerAddition:
          'Không dùng int cho giaiThua vì chỉ tới 13! đã tràn kiểu int 32-bit (13! ≈ 6,22 tỷ > 2,14 tỷ).',
      },
      {
        slideNumber: 'Đề 9 · Lệnh 3',
        title: 'Giai thừa n!: Chống tràn số trước khi nhân với <limits.h> (3đ)',
        keyPoints: [
          'Nạp thư viện #include <limits.h> để dùng hằng LLONG_MAX (≈ 9,22 × 10¹⁸).',
          'Kiểm tra TRƯỚC phép nhân: if (giaiThua > LLONG_MAX / i) { tranSo = 1; break; }.',
          'Giải thích ngưỡng tràn: 20! ≈ 2,43 × 10¹⁸ còn chứa vừa trong long long, nhưng đến n = 21 thì 21! ≈ 5,1 × 10¹⁹ > LLONG_MAX gây tràn âm/sai hoàn toàn.',
        ],
        formulasOrTerms: ['#include <limits.h>', 'giaiThua > LLONG_MAX / i', '20! vừa · 21! tràn (~9.22e18)'],
        lecturerAddition:
          'Điểm đắt giá: nếu viết giaiThua * i > LLONG_MAX thì phép nhân đã tràn TRƯỚC KHI so sánh! Bắt buộc phải chia vế phải thành LLONG_MAX / i.',
      },
      {
        slideNumber: 'Đề 10 · Lệnh 1',
        title: 'Mảng số thực: Khai báo double x[100] & nhập n phần tử (2đ)',
        keyPoints: [
          'Khai báo int n, i; double x[100];.',
          'Nhập n (%d) rồi dùng vòng for (i = 0; i < n; i++) nhập từng phần tử scanf("%lf", &x[i]);.',
        ],
        formulasOrTerms: ['double x[100];', 'scanf("%lf", &x[i]);', 'Chỉ số 0..n-1'],
        lecturerAddition:
          'Nhắc kỹ chỉ số mảng C bắt đầu từ 0 đến n - 1 và dùng %lf khi nhập cho mảng double.',
      },
      {
        slideNumber: 'Đề 10 · Lệnh 2',
        title: 'Mảng số thực: Tính tổng & trung bình cộng (%.3f) (3đ)',
        keyPoints: [
          'Khởi tạo double tong = 0; và cộng dồn tong += x[i]; ngay trong vòng lặp.',
          'Tính trungBinh = tong / n; (do tong đã là double nên phép chia tự động là chia thực).',
          'In tổng và trung bình cộng với %.3f.',
        ],
        formulasOrTerms: ['double tong = 0;', 'trungBinh = tong / n;', '%.3f'],
        lecturerAddition:
          'Có thể hỏi thêm: nếu tong là int thì tong / n bị chia nguyên — lúc đó phải ép (double)tong / n.',
      },
      {
        slideNumber: 'Đề 10 · Lệnh 3',
        title: 'Mảng số thực: Tìm Max/Min khởi tạo từ x[0] & chặn n <= 0 (3đ)',
        keyPoints: [
          'Kiểm tra rỗng/vượt biên: if (n <= 0 || n > 100) return 1;.',
          'Khởi tạo gtMax = gtMin = x[0]; rồi duyệt từ i = 1 đến n - 1 để cập nhật.',
          'Giải thích: tuyệt đối KHÔNG khởi tạo gtMax = 0 hoặc gtMin = 0 vì nếu dãy toàn số âm (ví dụ -5, -2, -9) thì gtMax sẽ sai thành 0; nếu dãy toàn số dương thì gtMin sai thành 0.',
        ],
        formulasOrTerms: ['if (n <= 0) return 1;', 'gtMax = gtMin = x[0];', 'Tránh khởi tạo = 0'],
        lecturerAddition:
          'Đây là câu kiểm tra tư duy bẫy kinh điển ở bài tìm Max/Min mảng.',
      },
      {
        slideNumber: 'Đề 11 · Lệnh 1',
        title: 'Số nguyên: Khai báo & nhập n (2đ)',
        keyPoints: [
          'Khai báo int n;.',
          'Nhập bằng scanf("%d", &n); và in lại để kiểm tra.',
        ],
        formulasOrTerms: ['int n;', 'scanf("%d", &n);'],
        lecturerAddition:
          'Kiểm tra đúng biến số nguyên và ký hiệu &.',
      },
      {
        slideNumber: 'Đề 11 · Lệnh 2',
        title: 'Số nguyên: Xét chẵn/lẻ và dương/âm/0 bằng 2 khối if độc lập (3đ)',
        keyPoints: [
          'Khối 1 (tính chẵn lẻ): if (n % 2 == 0) chẵn; else lẻ; (lưu ý 0 % 2 == 0 nên 0 là số chẵn).',
          'Khối 2 (xét dấu): if (n > 0) dương; else if (n < 0) âm; else bằng 0;.',
          'Hai tiêu chí độc lập nên phải tách 2 khối if riêng biệt thay vì gộp chung một chuỗi else if.',
        ],
        formulasOrTerms: ['n % 2 == 0', 'n > 0 / < 0 / == 0', '2 khối if độc lập'],
        lecturerAddition:
          'Nếu gộp chung thành if (n % 2 == 0) ... else if (n > 0) ... thì số chẵn dương sẽ bị bỏ sót vế kiểm tra dương!',
      },
      {
        slideNumber: 'Đề 11 · Lệnh 3',
        title: 'Số nguyên: Đếm chẵn/lẻ tới khi nhập 0 bằng do...while (3đ)',
        keyPoints: [
          'Khởi tạo int demChan = 0, demLe = 0; (không cần mảng lưu dãy số).',
          'Cấu trúc: do { scanf("%d", &n); if (n != 0) { if (n % 2 == 0) demChan++; else demLe++; } } while (n != 0);.',
          'Giải thích: chọn do...while vì cần đọc giá trị n ít nhất 1 lần trước khi kiểm tra điều kiện dừng (n != 0), và phải bọc if (n != 0) để không đếm số 0 kết thúc vào demChan.',
        ],
        formulasOrTerms: ['do { ... } while (n != 0);', 'if (n != 0)', 'Không dùng mảng'],
        lecturerAddition:
          'Chú ý 2 ý phân hóa: (1) dấu ; sau while (n != 0); và (2) không tính số 0 lính canh (sentinel) vào biến demChan.',
      },
      {
        slideNumber: 'Đề 13 · Lệnh 1',
        title: 'Tiết kiệm ngân hàng: Nhập gốc, lãi suất %/năm & số năm (2đ)',
        keyPoints: [
          'Khai báo double soTienGoc; float laiSuat; int soNam;.',
          'Nhập đúng 3 đặc tả tương ứng: %lf (double), %f (float), %d (int).',
        ],
        formulasOrTerms: ['double soTienGoc (%lf)', 'float laiSuat (%f)', 'int soNam (%d)'],
        lecturerAddition:
          'Giảng viên hay soi thứ tự và đặc tả của 3 biến khác kiểu trong đề này.',
      },
      {
        slideNumber: 'Đề 13 · Lệnh 2',
        title: 'Tiết kiệm ngân hàng: Tính lãi đơn (3đ)',
        keyPoints: [
          'Công thức lãi đơn: tiền lãi mỗi năm chỉ tính trên vốn gốc ban đầu.',
          'soTienNhan = soTienGoc + soTienGoc * laiSuat * soNam / 100.0;.',
          'In số tiền nhận được cuối kỳ.',
        ],
        formulasOrTerms: ['Lãi đơn = G + G * r * n / 100.0', 'Chỉ tính trên gốc'],
        lecturerAddition:
          'Nhắc tránh bẫy chia nguyên nếu viết các hằng nguyên liên tiếp; chia / 100.0 hoặc dựa vào soTienGoc kiểu double.',
      },
      {
        slideNumber: 'Đề 13 · Lệnh 3',
        title: 'Tiết kiệm ngân hàng: Tính lãi kép bằng for & so sánh với lãi đơn (3đ)',
        keyPoints: [
          'Khởi tạo double tienLaiKep = soTienGoc; rồi lặp từng năm: for (i = 1; i <= soNam; i++) tienLaiKep = tienLaiKep + tienLaiKep * laiSuat / 100.0;.',
          'So sánh: lãi kép luôn lớn hơn hoặc bằng lãi đơn vì tiền lãi năm trước được nhập gốc để sinh lãi ở năm sau.',
          'Trường hợp bằng nhau: khi soNam = 0 hoặc soNam = 1 (hoặc laiSuat = 0) thì chưa có kỳ nhập lãi thứ hai nên lãi kép = lãi đơn.',
        ],
        formulasOrTerms: ['Lãi kép (lãi mẹ đẻ lãi con)', 'for (i = 1; i <= soNam; i++)', 'Bằng nhau khi n = 0 hoặc 1'],
        lecturerAddition:
          'Nếu chỉ nói "lãi kép luôn lớn hơn lãi đơn" sẽ mất 0,5đ trường hợp biên soNam = 1 (hoặc 0) và laiSuat = 0!',
      },
      {
        slideNumber: 'Tổng kết',
        title: '4 mẹo ôn tập & bảo vệ vấn đáp Câu 2 Kiểu dữ liệu',
        keyPoints: [
          '1. Gõ tay lại toàn bộ 10 bài từ Lệnh 1 → 3 để nhớ chính xác đặc tả (%d, %ld, %lld, %f, %lf) và từ khóa.',
          '2. Giữ thói quen viết nối tiếp: không xóa Lệnh 1 khi sang Lệnh 2; dùng kết quả Lệnh 2 để mở rộng Lệnh 3.',
          '3. Luyện nói phần giải thích lý thuyết ở Lệnh 3 thành câu mạch lạc trong 2–3 phút (tràn số, chia nguyên, float vs double, khởi tạo x[0]).',
          '4. Ôn kèm Câu 1 lý thuyết Chủ đề 2 (Đề 8–14) để liên kết khái niệm kích thước byte và ép kiểu ngay khi giám khảo hỏi xoáy.',
        ],
        formulasOrTerms: ['%d / %ld / %lld', '%f / %lf', '2–3 phút giải thích Lệnh 3', 'Liên kết Đề 8–14 (Câu 1)'],
        lecturerAddition:
          'Chủ động tự kiểm thử với các ca biên (r <= 0, n = 0, n = 21, dãy toàn số âm, nhập 0 dừng) trước khi nộp bài.',
      },
    ],
    cleanedLectureNotes: [
      {
        sectionTitle: 'Cấu trúc Câu 2 (8đ) & 10 Đề trọng tâm Kiểu dữ liệu',
        content:
          'Mỗi đề bài tập thực hành Câu 2 chiếm 8 điểm, gồm 3 lệnh nối tiếp trên cùng một chương trình: Lệnh 1 (2đ — Thông hiểu: chọn kiểu dữ liệu đúng, khai báo, scanf/printf đúng đặc tả), Lệnh 2 (3đ — Vận dụng: cài đặt công thức, rẽ nhánh hoặc vòng lặp hoàn chỉnh), Lệnh 3 (3đ — Vận dụng cao: nâng cấp chống tràn số, phát hiện lỗi chia nguyên, kiểm tra điều kiện biên và giải thích bản chất lý thuyết).',
        emphasisNote:
          'Trọng tâm vấn đáp không chỉ là chạy ra số đúng mà là giải thích được lý do đằng sau từng kiểu dữ liệu và dòng kiểm tra.',
      },
      {
        sectionTitle: 'Đề 1 (Hình tròn) & Đề 3 (Đổi độ C ↔ F): Hằng #define, float vs double & Chia nguyên',
        content:
          'Ở Đề 1, hằng số #define PI được tiền xử lý thay thế trực tiếp trước khi biên dịch; so sánh Sf (float, 4 byte, ~6–7 chữ số có nghĩa) với Sd (double, 8 byte, ~15–16 chữ số có nghĩa) bằng %.10f cho thấy sai số dấu phẩy động của float, đồng thời chặn rf <= 0. Ở Đề 3, viết C * (9 / 5) + 32 gây lỗi CHIA NGUYÊN vì 9 / 5 == 1, phải viết 9.0 / 5.0 để ép kiểu ngầm định sang số thực (= 1.8).',
        emphasisNote:
          'Câu hỏi vặn kinh điển: "9 / 5 trong C ra bao nhiêu?" và "Tại sao float %.10f lại bị sai ở những chữ số cuối?"',
      },
      {
        sectionTitle: 'Đề 2 (Tiền điện), Đề 5 (BMI) & Đề 6 (Tính lương): Độ chính xác & Kiểm tra đầu vào',
        content:
          'Đề 2 dùng công thức bậc thang 100 * 1678.0 + (soDien - 100) * 2074.0 và nâng cấp lên long (%ld) + double, chặn soDien < 0 để tránh tràn int (~2,14 tỷ). Đề 5 tính BMI = canNang / (chieuCao * chieuCao) nhanh hơn pow() và không cần <math.h>; phải chặn chieuCao <= 0 để tránh chia cho 0 sinh INF/NaN trước khi phân 4 ngưỡng BMI. Đề 6 tính lương vượt 8h hệ số 1.5 và nâng donGia, luong sang double (%lf) để bảo toàn độ chính xác tài chính.',
        emphasisNote:
          'Khi chuyển biến từ float sang double, tuyệt đối nhớ đổi %f thành %lf trong hàm scanf().',
      },
      {
        sectionTitle: 'Đề 7 (Đổi giây) & Đề 9 (Giai thừa n!): Tràn số nguyên & Phát hiện bằng <limits.h>',
        content:
          'Đề 7 tách ngày/giờ/phút/giây bằng phép chia nguyên / và chia dư % (86400, 3600, 60); phân tích int (4B, max ~2,14 tỷ) và sự khác biệt kích thước long (4B trên Windows/32-bit vs 8B trên Linux 64-bit) so với long long (luôn 8B, %lld). Đề 9 đặt guard clause n < 0, dùng long long cho giaiThua, và kiểm tra tràn TRƯỚC phép nhân bằng if (giaiThua > LLONG_MAX / i) từ <limits.h> (20! vừa, 21! ≈ 5.1e19 > LLONG_MAX ≈ 9.22e18 gây tràn).',
        emphasisNote:
          'Viết giaiThua * i > LLONG_MAX là sai logic vì phép nhân bị tràn trước khi kịp so sánh — bắt buộc chuyển thành LLONG_MAX / i.',
      },
      {
        sectionTitle: 'Đề 10 (Mảng số thực), Đề 11 (Số nguyên) & Đề 13 (Tiết kiệm ngân hàng)',
        content:
          'Đề 10 nhập mảng double x[100] (%lf), tính tổng/trung bình (%.3f), chặn n <= 0 và khởi tạo gtMax = gtMin = x[0] để không sai khi dãy toàn số âm hoặc toàn số dương. Đề 11 dùng 2 khối if độc lập xét chẵn/lẻ và dấu; đếm tới khi nhập 0 bằng do...while (n != 0); kèm if (n != 0) để không đếm số 0 kết thúc vào số chẵn. Đề 13 dùng double (%lf), float (%f), int (%d) cho lãi đơn và vòng for tính lãi kép; lãi kép >= lãi đơn (bằng nhau khi soNam = 0 hoặc 1).',
        emphasisNote:
          'Luôn kiểm tra kỹ trường hợp biên: dãy toàn âm (Đề 10), số 0 lính canh (Đề 11) và soNam = 0 hoặc 1 (Đề 13).',
      },
    ],
    oralExamTips: {
      emphasizedPoints: [
        {
          topic: 'float vs double & độ chính xác chữ số có nghĩa (Đề 1, Đề 6)',
          whatLecturerSaid:
            'float chiếm 4 byte chỉ chính xác ~6–7 chữ số có nghĩa; double chiếm 8 byte chính xác ~15–16 chữ số có nghĩa, bắt buộc dùng cho tính toán tài chính và hằng PI nhiều chữ số.',
          whyItMatters:
            'Là lý do trực tiếp giải thích Lệnh 3 ở cả Đề 1 (in %.10f) và Đề 6 (tính lương), gắn thẳng với Đề 9 & Đề 13 của Câu 1 lý thuyết.',
        },
        {
          topic: 'Bẫy chia nguyên vs ép kiểu ngầm định (Đề 3)',
          whatLecturerSaid:
            'Trong C, hai số nguyên chia nhau (9 / 5) luôn ra kết quả nguyên (1), cắt cụt phần thập phân; phải viết 9.0 / 5.0 để kích hoạt ép kiểu ngầm định.',
          whyItMatters:
            'Lỗi mất điểm phổ biến nhất khi viết công thức có phân số trong C.',
        },
        {
          topic: 'Tràn số nguyên & kiểm tra LLONG_MAX / i trước khi nhân (Đề 2, Đề 7, Đề 9)',
          whatLecturerSaid:
            'int chỉ chứa tới ~2,14 tỷ; long khác kích thước giữa Windows/32-bit (4B) và Linux 64-bit (8B); với giai thừa phải dùng long long và kiểm tra giaiThua > LLONG_MAX / i trước khi nhân để bắt tràn từ n = 21.',
          whyItMatters:
            'Kiểm tra khả năng phòng ngừa lỗi tràn số chủ động thay vì để chương trình in số âm vô nghĩa.',
        },
        {
          topic: 'Phòng tránh chia cho 0 & lỗi khởi tạo Max/Min = 0 (Đề 5, Đề 10)',
          whatLecturerSaid:
            'Chia cho 0 ở biến float sinh ra INF hoặc NaN lúc chạy; còn gán max = min = 0 làm sai kết quả nếu dãy toàn số âm hoặc toàn số dương nên phải khởi tạo từ x[0] sau khi chặn n <= 0.',
          whyItMatters:
            'Hai cạm bẫy kinh điển giám khảo dùng để kiểm thử bài thi thực hành của sinh viên.',
        },
        {
          topic: 'Tách khối if độc lập, do...while có lính canh 0 & biên lãi kép (Đề 11, Đề 13)',
          whatLecturerSaid:
            'Xét chẵn/lẻ và âm/dương là 2 tiêu chí độc lập nên phải tách 2 khối if; do...while cần bọc if (n != 0) để không đếm số 0 dừng; lãi kép chỉ bằng lãi đơn khi soNam = 0 hoặc 1.',
          whyItMatters:
            'Thể hiện tư duy rẽ nhánh, vòng lặp chuẩn xác và không bỏ sót trường hợp biên.',
        },
      ],
      predictedQuestions: [
        {
          id: 'c-kdl-de1-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 1 · Hình tròn (Lệnh 1): Khai báo biến bán kính r, nhập từ bàn phím và in ra với 2 chữ số thập phân.',
          modelAnswerOutline: [
            'Khai báo float r; (hoặc double r;) vì bán kính là số thực.',
            'Nhập bằng scanf("%f", &r); có toán tử & lấy địa chỉ biến.',
            'Xuất bằng printf("r = %.2f", r);.',
          ],
          mandatoryKeywords: ['float r', 'scanf("%f", &r)', '%.2f'],
          commonTrap: 'Dùng kiểu int cho bán kính hoặc quên dấu & trong scanf.',
        },
        {
          id: 'c-kdl-de1-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 1 · Hình tròn (Lệnh 2): Dùng #define PI 3.14159 tính chu vi C và diện tích S; nêu cơ chế hoạt động của #define.',
          modelAnswerOutline: [
            'Khai báo #define PI 3.14159 ở đầu chương trình (không có dấu ; ở cuối).',
            'Tính C = 2 * PI * r; và S = PI * r * r; rồi in bằng %.2f.',
            'Cơ chế: #define là chỉ thị tiền xử lý (preprocessor), thay thế trực tiếp văn bản PI thành 3.14159 trước khi biên dịch.',
          ],
          mandatoryKeywords: ['#define PI 3.14159', 'C = 2 * PI * r', 'S = PI * r * r', 'tiền xử lý'],
          commonTrap: 'Thêm dấu chấm phẩy ; cuối dòng #define PI 3.14159; làm lỗi cú pháp khi thay thế vào biểu thức.',
        },
        {
          id: 'c-kdl-de1-l3',
          difficulty: 'Phản biện',
          question: 'Đề 1 · Hình tròn (Lệnh 3): Kiểm tra hợp lệ r <= 0 và so sánh diện tích Sf (float) vs Sd (double) khi in %.10f.',
          modelAnswerOutline: [
            'Kiểm tra if (rf <= 0) return 1; để chặn bán kính âm hoặc bằng 0.',
            'Khai báo #define PI 3.14159265358979, float rf và double rd, Sf, Sd; nhập %f cho rf, %lf cho rd, in %.10f.',
            'Giải thích: float (4 byte) chỉ giữ ~6–7 chữ số có nghĩa nên đuôi thập phân bị sai số, còn double (8 byte) giữ ~15–16 chữ số có nghĩa.',
          ],
          mandatoryKeywords: ['if (rf <= 0)', '%.10f', 'float 6–7 chữ số', 'double 15–16 chữ số'],
          commonTrap: 'Quên đổi đặc tả nhập từ %f sang %lf cho biến rd kiểu double.',
        },
        {
          id: 'c-kdl-de2-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 2 · Tiền điện (Lệnh 1): Khai báo biến số điện tiêu thụ, nhập và in xác nhận.',
          modelAnswerOutline: [
            'Khai báo int soDien;.',
            'Nhập scanf("%d", &soDien); và in printf("%d", soDien);.',
          ],
          mandatoryKeywords: ['int soDien', 'scanf("%d", &soDien)'],
          commonTrap: 'Dùng sai đặc tả định dạng hoặc thiếu & trong scanf.',
        },
        {
          id: 'c-kdl-de2-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 2 · Tiền điện (Lệnh 2): Tính tiền điện 2 bậc (0–100 kWh giá 1.678 đ; trên 100 kWh giá 2.074 đ) và in %.0f.',
          modelAnswerOutline: [
            'Khai báo double tongTien;.',
            'Nếu soDien <= 100: tongTien = soDien * 1678.0;.',
            'Ngược lại: tongTien = 100 * 1678.0 + (soDien - 100) * 2074.0; rồi in %.0f.',
          ],
          mandatoryKeywords: ['double tongTien', '100 * 1678.0', '(soDien - 100) * 2074.0', '%.0f'],
          commonTrap: 'Nhân toàn bộ soDien với 2074 khi vượt 100 kWh thay vì chỉ tính 2074 cho phần vượt (soDien - 100).',
        },
        {
          id: 'c-kdl-de2-l3',
          difficulty: 'Phản biện',
          question: 'Đề 2 · Tiền điện (Lệnh 3): Nâng chỉ số điện lên kiểu long, kiểm tra số âm và giải thích nguy cơ tràn kiểu int.',
          modelAnswerOutline: [
            'Đổi sang long soDien; nhập bằng scanf("%ld", &soDien);.',
            'Kiểm tra if (soDien < 0) return 1; vì số kWh không thể âm.',
            'Giải thích: kiểu int chỉ lưu tối đa ~2,14 tỷ; khi sản lượng điện lớn hoặc nhân đơn giá nguyên trước khi gán dễ bị tràn số, dùng long và double giúp tránh tràn và sai số.',
          ],
          mandatoryKeywords: ['long soDien', '%ld', 'if (soDien < 0)', 'tràn int ~2,14 tỷ'],
          commonTrap: 'Sửa kiểu thành long nhưng vẫn giữ %d trong scanf.',
        },
        {
          id: 'c-kdl-de3-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 3 · Đổi nhiệt độ (Lệnh 1): Khai báo biến độ C, nhập và in với 2 chữ số thập phân.',
          modelAnswerOutline: [
            'Khai báo float doC; (cho phép cả số thập phân và số âm).',
            'Nhập scanf("%f", &doC); và in %.2f.',
          ],
          mandatoryKeywords: ['float doC', 'scanf("%f", &doC)', '%.2f'],
          commonTrap: 'Dùng kiểu int khiến mất phần thập phân khi nhập nhiệt độ lẻ như 36.6 °C.',
        },
        {
          id: 'c-kdl-de3-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 3 · Đổi nhiệt độ (Lệnh 2): Cài đặt công thức đổi độ C sang độ F = C * 9.0 / 5.0 + 32.',
          modelAnswerOutline: [
            'Khai báo thêm float doF;.',
            'Tính doF = doC * 9.0 / 5.0 + 32; và in %.2f.',
          ],
          mandatoryKeywords: ['doC * 9.0 / 5.0 + 32', '%.2f'],
          commonTrap: 'Viết nhầm 9 / 5 khiến phép tính nhân với 1 thay vì 1.8.',
        },
        {
          id: 'c-kdl-de3-l3',
          difficulty: 'Phản biện',
          question: 'Đề 3 · Đổi nhiệt độ (Lệnh 3): So sánh doC * (9 / 5) + 32 với doC * 9.0 / 5.0 + 32 và giải thích cơ chế.',
          modelAnswerOutline: [
            'Chạy song song doF_sai = doC * (9 / 5) + 32 và doF_dung = doC * 9.0 / 5.0 + 32.',
            '9 / 5 gồm hai toán hạng int nên C thực hiện CHIA NGUYÊN, cho kết quả bằng 1 (cắt cụt phần 0.8).',
            '9.0 / 5.0 có toán hạng thực nên kích hoạt ép kiểu ngầm định (implicit conversion) sang số thực cho kết quả đúng 1.8.',
          ],
          mandatoryKeywords: ['9 / 5 == 1', 'chia nguyên', '9.0 / 5.0', 'ép kiểu ngầm định'],
          commonTrap: 'Không giải thích được bản chất cắt cụt phần thập phân của phép chia hai số nguyên trong C.',
        },
        {
          id: 'c-kdl-de5-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 5 · BMI (Lệnh 1): Khai báo và nhập cân nặng (kg), chiều cao (m) rồi in lại với %.2f.',
          modelAnswerOutline: [
            'Khai báo float canNang, chieuCao;.',
            'Nhập scanf("%f", &canNang); scanf("%f", &chieuCao); và in %.2f.',
          ],
          mandatoryKeywords: ['float canNang, chieuCao', 'scanf("%f"', '%.2f'],
          commonTrap: 'Nhập chiều cao theo đơn vị cm (ví dụ 170) thay vì m (1.70).',
        },
        {
          id: 'c-kdl-de5-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 5 · BMI (Lệnh 2): Tính chỉ số BMI = canNang / (chieuCao * chieuCao) và nêu lý do ưu tiên hơn pow().',
          modelAnswerOutline: [
            'Tính bmi = canNang / (chieuCao * chieuCao); và in %.2f.',
            'Lý do ưu tiên nhân trực tiếp: tốc độ thực thi nhanh hơn và không cần khai báo thêm thư viện <math.h> hay gọi hàm pow().',
          ],
          mandatoryKeywords: ['chieuCao * chieuCao', 'không cần <math.h>', 'nhanh hơn pow()'],
          commonTrap: 'Quên cặp ngoặc ở mẫu số thành canNang / chieuCao * chieuCao khiến sai thứ tự phép tính.',
        },
        {
          id: 'c-kdl-de5-l3',
          difficulty: 'Phản biện',
          question: 'Đề 5 · BMI (Lệnh 3): Kiểm tra chiều cao <= 0 trước khi chia và phân loại 4 ngưỡng BMI.',
          modelAnswerOutline: [
            'Kiểm tra if (chieuCao <= 0 || canNang <= 0) return 1; để tránh chia cho 0 sinh giá trị INF hoặc NaN lúc runtime.',
            'Phân loại 4 mức: < 18.5 Thiếu cân; < 25 Bình thường; < 30 Thừa cân; >= 30 Béo phì.',
          ],
          mandatoryKeywords: ['chieuCao <= 0', 'INF / NaN', '18.5', '25', '30'],
          commonTrap: 'Bỏ sót trường hợp chia cho 0 khiến chương trình vẫn chạy nhưng in ra INF.',
        },
        {
          id: 'c-kdl-de6-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 6 · Tính lương (Lệnh 1): Khai báo và nhập số giờ làm (int) cùng đơn giá giờ (float).',
          modelAnswerOutline: [
            'Khai báo int soGio; float donGia;.',
            'Nhập scanf("%d", &soGio); và scanf("%f", &donGia);.',
          ],
          mandatoryKeywords: ['int soGio', 'float donGia', '%d', '%f'],
          commonTrap: 'Dùng nhầm %d cho đơn giá hoặc %f cho số giờ nguyên.',
        },
        {
          id: 'c-kdl-de6-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 6 · Tính lương (Lệnh 2): Tính lương với quy tắc giờ vượt 8h tính hệ số 1.5.',
          modelAnswerOutline: [
            'Nếu soGio <= 8: luong = soGio * donGia;.',
            'Nếu soGio > 8: luong = 8 * donGia + (soGio - 8) * donGia * 1.5;.',
          ],
          mandatoryKeywords: ['soGio <= 8', '8 * donGia + (soGio - 8) * donGia * 1.5', '1.5'],
          commonTrap: 'Nhân hệ số 1.5 cho toàn bộ soGio thay vì chỉ phần giờ tăng ca (soGio - 8).',
        },
        {
          id: 'c-kdl-de6-l3',
          difficulty: 'Phản biện',
          question: 'Đề 6 · Tính lương (Lệnh 3): Nâng donGia, luong sang kiểu double (%lf) và giải thích lý do với bài toán tài chính.',
          modelAnswerOutline: [
            'Đổi sang double donGia, luong; và dùng scanf("%lf", &donGia);.',
            'Giải thích: double có ~15–16 chữ số có nghĩa, giữ độ chính xác cho số tiền lớn, khắc phục sai số làm tròn của float (~6–7 chữ số) và tránh mất phần lẻ của int.',
          ],
          mandatoryKeywords: ['double donGia, luong', 'scanf("%lf"', '15–16 chữ số', 'tài chính'],
          commonTrap: 'Đổi biến thành double nhưng quên đổi %f thành %lf trong scanf().',
        },
        {
          id: 'c-kdl-de7-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 7 · Đổi giây (Lệnh 1): Khai báo biến kiểu long và nhập tổng số giây từ bàn phím.',
          modelAnswerOutline: [
            'Khai báo long tongGiay;.',
            'Nhập bằng scanf("%ld", &tongGiay); và in lại bằng %ld.',
          ],
          mandatoryKeywords: ['long tongGiay', 'scanf("%ld", &tongGiay)'],
          commonTrap: 'Dùng %d thay vì %ld cho biến kiểu long.',
        },
        {
          id: 'c-kdl-de7-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 7 · Đổi giây (Lệnh 2): Đổi tổng số giây ra giờ : phút : giây bằng phép chia (/) và chia lấy dư (%).',
          modelAnswerOutline: [
            'gio = tongGiay / 3600;.',
            'phut = (tongGiay % 3600) / 60;.',
            'giay = tongGiay % 60;.',
          ],
          mandatoryKeywords: ['tongGiay / 3600', '(tongGiay % 3600) / 60', 'tongGiay % 60'],
          commonTrap: 'Quên lấy phần dư (% 3600) trước khi chia 60 khiến số phút lớn hơn 60.',
        },
        {
          id: 'c-kdl-de7-l3',
          difficulty: 'Phản biện',
          question: 'Đề 7 · Đổi giây (Lệnh 3): Mở rộng đổi ra ngày : giờ : phút : giây khi > 1 triệu giây và so sánh int, long, long long.',
          modelAnswerOutline: [
            'Kiểm tra tongGiay < 0; tách ngay = tongGiay / 86400; gio = (tongGiay % 86400) / 3600; phut = (tongGiay % 3600) / 60; giay = tongGiay % 60;.',
            'int (4 byte, max 2.147.483.647) đủ cho hàng triệu giây nhưng dễ tràn nếu cộng dồn hàng chục năm.',
            'long có thể 4 byte (Windows/32-bit) hoặc 8 byte (Linux 64-bit), nên dùng long long (%lld) khi cần chắc chắn 8 byte.',
          ],
          mandatoryKeywords: ['86400', '(tongGiay % 86400) / 3600', 'int max 2.14 tỷ', 'long vs long long'],
          commonTrap: 'Quên (% 86400) khi tính giờ sau khi đã tách ngày.',
        },
        {
          id: 'c-kdl-de9-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 9 · Giai thừa n! (Lệnh 1): Nhập số nguyên n và kiểm tra điều kiện n < 0 ngay đầu hàm.',
          modelAnswerOutline: [
            'Khai báo int n; nhập scanf("%d", &n);.',
            'Đặt guard clause: if (n < 0) { printf("Khong hop le!"); return 1; }.',
          ],
          mandatoryKeywords: ['int n', 'if (n < 0)', 'return 1'],
          commonTrap: 'Không chặn n < 0 khiến vòng lặp bỏ qua hoặc kết luận sai âm giai thừa.',
        },
        {
          id: 'c-kdl-de9-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 9 · Giai thừa n! (Lệnh 2): Tính n! bằng vòng lặp for sử dụng kiểu long long và đặc tả %lld.',
          modelAnswerOutline: [
            'Khởi tạo long long giaiThua = 1; (đúng luôn cho 0! = 1).',
            'Lặp for (i = 1; i <= n; i++) giaiThua = giaiThua * i;.',
            'In bằng printf("%lld", giaiThua);.',
          ],
          mandatoryKeywords: ['long long giaiThua = 1', 'for (i = 1; i <= n; i++)', '%lld'],
          commonTrap: 'Khai báo giaiThua kiểu int làm tràn ngay từ 13!, hoặc khởi tạo = 0 làm tích luôn bằng 0.',
        },
        {
          id: 'c-kdl-de9-l3',
          difficulty: 'Phản biện',
          question: 'Đề 9 · Giai thừa n! (Lệnh 3): Phát hiện tràn long long trước khi nhân bằng <limits.h> và chỉ ra giá trị n bắt đầu tràn.',
          modelAnswerOutline: [
            'Nạp #include <limits.h> để dùng hằng LLONG_MAX (≈ 9,22 × 10¹⁸).',
            'Kiểm tra TRƯỚC khi nhân: if (giaiThua > LLONG_MAX / i) { tranSo = 1; break; }.',
            'Với long long có dấu, 20! còn vừa nhưng từ n = 21 thì 21! ≈ 5,1 × 10¹⁹ > LLONG_MAX nên bắt đầu tràn.',
          ],
          mandatoryKeywords: ['<limits.h>', 'LLONG_MAX / i', 'n = 21 tràn'],
          commonTrap: 'Viết if (giaiThua * i > LLONG_MAX) — phép nhân bị tràn trước khi kịp so sánh.',
        },
        {
          id: 'c-kdl-de10-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 10 · Mảng số thực (Lệnh 1): Khai báo mảng double x[100], nhập n và n phần tử.',
          modelAnswerOutline: [
            'Khai báo int n, i; double x[100];.',
            'Nhập n (%d) và dùng vòng lặp for (i = 0; i < n; i++) nhập scanf("%lf", &x[i]);.',
          ],
          mandatoryKeywords: ['double x[100]', 'scanf("%lf", &x[i])', 'i = 0; i < n'],
          commonTrap: 'Dùng %f khi nhập cho mảng double hoặc duyệt sai chỉ số từ 1 đến n.',
        },
        {
          id: 'c-kdl-de10-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 10 · Mảng số thực (Lệnh 2): Tính tổng và trung bình cộng dãy số thực, in với 3 chữ số thập phân (%.3f).',
          modelAnswerOutline: [
            'Khởi tạo double tong = 0; và cộng dồn tong += x[i];.',
            'Tính trungBinh = tong / n;.',
            'In tổng và trung bình bằng %.3f.',
          ],
          mandatoryKeywords: ['tong += x[i]', 'trungBinh = tong / n', '%.3f'],
          commonTrap: 'Quên khởi tạo tong = 0 dẫn đến cộng dồn vào giá trị rác trong bộ nhớ.',
        },
        {
          id: 'c-kdl-de10-l3',
          difficulty: 'Phản biện',
          question: 'Đề 10 · Mảng số thực (Lệnh 3): Kiểm tra n <= 0 và tìm Max/Min; giải thích tại sao phải khởi tạo bằng x[0] chứ không gán bằng 0.',
          modelAnswerOutline: [
            'Kiểm tra if (n <= 0 || n > 100) return 1;.',
            'Khởi tạo gtMax = gtMin = x[0]; rồi duyệt i = 1..n-1.',
            'Giải thích: nếu gán = 0 thì khi dãy toàn số âm (-5, -2, -9), gtMax bị sai thành 0; khi dãy toàn số dương (3, 7, 9), gtMin bị sai thành 0.',
          ],
          mandatoryKeywords: ['if (n <= 0)', 'gtMax = gtMin = x[0]', 'dãy toàn số âm'],
          commonTrap: 'Khởi tạo max = 0 hoặc min = 0 và chỉ kiểm tra trên mảng số dương nên không phát hiện ra lỗi.',
        },
        {
          id: 'c-kdl-de11-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 11 · Số nguyên (Lệnh 1): Khai báo, nhập và hiển thị số nguyên n.',
          modelAnswerOutline: [
            'Khai báo int n;.',
            'Nhập bằng scanf("%d", &n); và in bằng printf("%d", n);.',
          ],
          mandatoryKeywords: ['int n', 'scanf("%d", &n)'],
          commonTrap: 'Quên dấu & trước biến n trong scanf.',
        },
        {
          id: 'c-kdl-de11-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 11 · Số nguyên (Lệnh 2): Kiểm tra tính chẵn/lẻ và dấu dương/âm/0 của n.',
          modelAnswerOutline: [
            'Khối if 1: if (n % 2 == 0) in số chẵn; else in số lẻ.',
            'Khối if 2: if (n > 0) dương; else if (n < 0) âm; else bằng 0.',
            'Tách 2 khối if độc lập để mọi số vừa kết luận được chẵn/lẻ vừa kết luận được dấu.',
          ],
          mandatoryKeywords: ['n % 2 == 0', 'n > 0 / < 0 / == 0', '2 khối if độc lập'],
          commonTrap: 'Gộp cả hai điều kiện vào chung một chuỗi if ... else if khiến vế xét dấu bị bỏ qua.',
        },
        {
          id: 'c-kdl-de11-l3',
          difficulty: 'Phản biện',
          question: 'Đề 11 · Số nguyên (Lệnh 3): Nhập liên tục tới khi gặp 0 (không dùng mảng) và đếm số chẵn/lẻ bằng do...while.',
          modelAnswerOutline: [
            'Khởi tạo demChan = 0, demLe = 0;.',
            'Dùng do { scanf("%d", &n); if (n != 0) { if (n % 2 == 0) demChan++; else demLe++; } } while (n != 0);.',
            'Giải thích: chọn do...while để nhập trước khi kiểm tra dừng và phải bọc if (n != 0) để không đếm số 0 kết thúc vào demChan.',
          ],
          mandatoryKeywords: ['do { ... } while (n != 0);', 'if (n != 0)', 'không dùng mảng'],
          commonTrap: 'Quên dấu ; sau while (n != 0); hoặc đếm nhầm cả số 0 dùng để kết thúc vào demChan.',
        },
        {
          id: 'c-kdl-de13-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 13 · Tiết kiệm ngân hàng (Lệnh 1): Khai báo và nhập số tiền gốc (double), lãi suất %/năm (float), số năm gửi (int).',
          modelAnswerOutline: [
            'Khai báo double soTienGoc; float laiSuat; int soNam;.',
            'Nhập đúng đặc tả %lf cho soTienGoc, %f cho laiSuat, %d cho soNam.',
          ],
          mandatoryKeywords: ['double soTienGoc', '%lf', 'float laiSuat (%f)', 'int soNam (%d)'],
          commonTrap: 'Dùng %f cho soTienGoc kiểu double khiến dữ liệu nhập vào bị sai.',
        },
        {
          id: 'c-kdl-de13-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 13 · Tiết kiệm ngân hàng (Lệnh 2): Tính tổng tiền nhận được theo công thức lãi đơn.',
          modelAnswerOutline: [
            'Lãi đơn: tiền lãi hàng năm chỉ tính trên vốn gốc ban đầu.',
            'soTienNhan = soTienGoc + soTienGoc * laiSuat * soNam / 100.0;.',
          ],
          mandatoryKeywords: ['soTienGoc + soTienGoc * laiSuat * soNam / 100', 'chỉ tính trên gốc'],
          commonTrap: 'Nhầm công thức lãi đơn chỉ trả về phần tiền lãi thay vì tổng gốc + lãi.',
        },
        {
          id: 'c-kdl-de13-l3',
          difficulty: 'Phản biện',
          question: 'Đề 13 · Tiết kiệm ngân hàng (Lệnh 3): Tính lãi kép bằng vòng lặp for và so sánh với lãi đơn (nêu cả trường hợp bằng nhau).',
          modelAnswerOutline: [
            'Khởi tạo double tienLaiKep = soTienGoc; lặp for (i = 1; i <= soNam; i++) tienLaiKep = tienLaiKep + tienLaiKep * laiSuat / 100.0;.',
            'Lãi kép >= lãi đơn vì tiền lãi năm trước được gộp vào gốc để sinh lãi năm sau.',
            'Hai giá trị bằng nhau khi soNam = 0 hoặc soNam = 1 (hoặc laiSuat = 0) do chưa có kỳ lãi gộp thứ hai.',
          ],
          mandatoryKeywords: ['for (i = 1; i <= soNam; i++)', 'tienLaiKep * laiSuat / 100', 'bằng nhau khi soNam = 0 hoặc 1'],
          commonTrap: 'Khẳng định "lãi kép luôn lớn hơn lãi đơn" mà quên xét trường hợp biên soNam = 1 hoặc 0.',
        },
      ],
      trapWarnings: [
        {
          mistake: 'Dùng %f thay vì %lf trong scanf cho biến kiểu double (Đề 1, 6, 10, 13)',
          howToAvoid:
            'Ghi nhớ cặp quy tắc sắt: float dùng %f, double dùng %lf trong scanf; với long dùng %ld và long long dùng %lld.',
        },
        {
          mistake: 'Viết hằng phân số kiểu int như 9 / 5 hoặc chia cho biến có thể bằng 0 (Đề 3, 5)',
          howToAvoid:
            'Luôn viết 9.0 / 5.0 để kích hoạt ép kiểu ngầm định sang thực và luôn kiểm tra mẫu số <= 0 trước khi chia.',
        },
        {
          mistake: 'Kiểm tra tràn số bằng phép nhân trực tiếp (giaiThua * i > LLONG_MAX) (Đề 9)',
          howToAvoid:
            'Phép nhân bị tràn trước khi kịp so sánh! Luôn chuyển vế thành phép chia an toàn: giaiThua > LLONG_MAX / i.',
        },
        {
          mistake: 'Khởi tạo Max/Min = 0 hoặc đếm nhầm số 0 lính canh trong do...while (Đề 10, 11)',
          howToAvoid:
            'Kiểm tra n <= 0 trước rồi gán gtMax = gtMin = x[0]; với do...while dừng ở 0, bọc nhánh xử lý bên trong if (n != 0).',
        },
      ],
      deliveryTips: [
        'Luôn làm và giải thích nối tiếp theo đúng 3 bậc: Lệnh 1 (khai báo, I/O) → Lệnh 2 (công thức/logic) → Lệnh 3 (biện luận tràn số, sai số, điều kiện biên).',
        'Khi bảo vệ Lệnh 3, nói rõ "tại sao" trước rồi mới chỉ vào dòng code (ví dụ: float chỉ 6–7 chữ số có nghĩa, 9/5 là chia nguyên = 1, 21! vượt LLONG_MAX).',
        'Ôn song song Câu 1 lý thuyết Chủ đề 2 (Đề 8–14) ngay trước khi luyện 10 đề này để phản xạ tức thì về số byte và đặc tả định dạng.',
      ],
    },
  }),
  attachCExerciseCode({
    id: 'c-programming-kdl-bt-part2',
    courseName: 'Lập trình ngôn ngữ C',
    sessionTitle: 'BT · Kiểu dữ liệu — Phần 2 (Câu 2 · 10 đề · 8đ)',
    lecturerName: 'Khoa Công nghệ Thông tin',
    createdAt: '2026-12-17T12:05:00.000Z',
    updatedAt: '2026-12-17T12:05:00.000Z',
    slideCount: 32,
    durationLabel: '22:24',
    rawTranscript:
      '00:00–01:41 (Giới thiệu & Cấu trúc Phần 2 — 10 đề Câu 2 · 8đ): Nối tiếp Phần 1, bộ 10 đề tiếp theo thuộc chủ đề Kiểu dữ liệu gồm Đề 14, 15, 17, 18, 19, 21, 22, 23, 25, 26 (hoàn thiện 20/30 đề Kiểu dữ liệu). Mỗi đề giữ nguyên 3 lệnh tăng tiến (Lệnh 1: 2đ Hiểu; Lệnh 2: 3đ Vận dụng; Lệnh 3: 3đ Vận dụng cao), tập trung vào xử lý ký tự ASCII, ép kiểu, sizeof, giới hạn biểu diễn/tràn số, đổi hệ cơ số và làm tròn tiền tệ.\n\n' +
      '01:42–03:53 (Đề 14 — Quy đổi tiền tệ VND ↔ USD): Lệnh 1: double soTienVND; float tyGia; nhập bằng %lf (double) và %f (float), in %.2f. Lệnh 2: soTienUSD = soTienVND / tyGia; (C tự nâng float lên double — ép kiểu ngầm định). Lệnh 3: Đổi ngược soTienVND_duoc = soTienUSD_nhap * tyGia;; giải thích chọn double (~15–16 chữ số có nghĩa) cho số tiền VND hàng triệu/tỷ vì float (~6–7 chữ số có nghĩa) làm sai lệch các chữ số cuối.\n\n' +
      '03:54–06:08 (Đề 15 — Diện tích tam giác theo công thức Heron): Lệnh 1: float a, b, c; nhập và in %.2f. Lệnh 2: Kiểm tra đủ 3 bất đẳng thức tam giác (a + b > c && a + c > b && b + c > a); nếu hợp lệ tính p = (a + b + c) / 2.0; S = sqrt(p * (p - a) * (p - b) * (p - c)); (#include <math.h>, lưu ý cờ -lm trên Linux). Lệnh 3: Giải thích p, S khai báo double thay vì float vì hàm sqrt() nhận và trả kiểu double, tránh ép kiểu qua lại gây mất độ chính xác (đặc biệt khi tam giác gần suy biến).\n\n' +
      '06:09–08:26 (Đề 17 — Xử lý kiểu ký tự char & mã ASCII): Lệnh 1: char c; scanf("%c", &c); in "Ky tu: %c - Ma ASCII: %d" (chứng minh char bản chất là số nguyên nhỏ). Lệnh 2: Phân loại dùng so sánh ký tự trong nháy đơn: chữ hoa (c >= \'A\' && c <= \'Z\'), chữ thường (c >= \'a\' && c <= \'z\'), chữ số (c >= \'0\' && c <= \'9\'), còn lại là ký tự đặc biệt. Lệnh 3: Chuyển hoa ↔ thường trực tiếp bằng mã ASCII không dùng toupper/tolower: khoảng cách \'a\' - \'A\' = 97 - 65 = 32, nên hoa→thường cộng 32 (c + 32), thường→hoa trừ 32 (c - 32).\n\n' +
      '08:27–10:07 (Đề 18 — Khoảng cách 2 điểm & chu vi tam giác ABC): Lệnh 1: double x1, y1, x2, y2; nhập cặp scanf("%lf %lf", &x1, &y1); in %.2f. Lệnh 2: khoangCach = sqrt((x2 - x1)*(x2 - x1) + (y2 - y1)*(y2 - y1)); in %.4f. Lệnh 3: Tách hàm riêng double khoangCachDiem(double x1, double y1, double x2, double y2) để tính AB, BC, CA rồi cộng chuVi = AB + BC + CA; tránh lặp code và dùng double nhất quán với sqrt() để giảm sai số tích lũy.\n\n' +
      '10:08–12:02 (Đề 19 — Giá trị tuyệt đối & phép ép kiểu số thực): Lệnh 1: float x; int phanNguyen = (int)x; (ép kiểu tường minh cắt bỏ phần thập phân, không làm tròn). Lệnh 2: Tính giá trị tuyệt đối không dùng abs/fabs bằng if (x < 0) tuyetDoi = -x; else tuyetDoi = x;. Lệnh 3: So sánh phần thập phân mất đi (x - phanNguyen, %.3f) giữa số dương (3.7 → 3, dư 0.7) và số âm (-3.7 → -3, dư -0.7 chứ KHÔNG phải -4), giải thích cơ chế cắt bỏ về phía 0 (truncation toward zero) khác với floor().\n\n' +
      '12:03–14:05 (Đề 21 — Toán tử sizeof, <limits.h> & tràn số overflow): Lệnh 1: char c; int i; float f; double d; long l; in kích thước byte bằng sizeof(...) với đặc tả %lu (do sizeof trả về size_t / unsigned long, không dùng %d). Lệnh 2: #include <limits.h> in INT_MIN, INT_MAX (%d) và UINT_MAX (%u). Lệnh 3: Gán soTranSo = INT_MAX + 1; chương trình không báo lỗi compile hay runtime mà "quay vòng" (wrap-around) về INT_MIN do hệ bù 2 (two\'s complement) lật bit dấu.\n\n' +
      '14:06–16:08 (Đề 22 — Đổi số nguyên sang nhị phân & hệ cơ số 2..16): Lệnh 1: int n; kiểm tra if (n < 0) return 1;. Lệnh 2: Xử lý n == 0; dùng mảng int nhiPhan[32] và vòng while (n > 0) lấy n % 2 rồi n = n / 2; sau đó in ngược từ i - 1 về 0 vì phần dư đầu tiên là chữ số hàng đơn vị. Lệnh 3: Mở rộng sang cơ số 2..16 dùng bảng tra cứu char kyTu[] = "0123456789ABCDEF"; (lookup table ánh xạ 10..15 thành A..F).\n\n' +
      '16:09–18:12 (Đề 23 — Tính cước taxi & làm tròn bằng kiểu long): Lệnh 1: float soKm; scanf("%f", &soKm); in %.2f. Lệnh 2: Giá mở cửa 15.000đ cho 0.5km đầu, từ km tiếp theo 13.500đ/km: if (soKm <= 0.5) tongTien = 15000; else tongTien = 15000 + (soKm - 0.5) * 13500; in %.0f. Lệnh 3: Dùng long tongTien; làm tròn đến hàng nghìn bằng tongTien = (tongTien / 1000) * 1000;; giải thích sai số biểu diễn số thực (representation error) trong hệ nhị phân nên dùng số nguyên đủ lớn (long) để làm tròn tiền chính xác.\n\n' +
      '18:13–20:01 (Đề 25 — Quản lý & xếp loại điểm trung bình 3 môn): Lệnh 1: float diem1, diem2, diem3; in %.2f. Lệnh 2: diemTB = (diem1 + diem2 + diem3) / 3; (chia thực vì tử là float). Lệnh 3: Kiểm tra đủ 6 điều kiện khoảng [0, 10]; xếp loại chuỗi if...else if từ ngưỡng cao nhất xuống thấp nhất (Giỏi >= 8, Khá >= 6.5, Trung bình >= 5, Yếu < 5) để không bị dừng sớm ở nhánh ngưỡng thấp.\n\n' +
      '20:02–21:30 (Đề 26 — Tính tuổi & vòng lặp nhập lại do...while): Lệnh 1: int namSinh, namHienTai;. Lệnh 2: tuoi = namHienTai - namSinh;. Lệnh 3: Dùng vòng lặp kiểm tra đầu vào (input validation loop) do { ... } while (namSinh < 1900 || namSinh > namHienTai); để báo lỗi và yêu cầu nhập lại thay vì thoát chương trình.\n\n' +
      '21:31–22:24 (Tổng kết Phần 2): 4 mẹo ôn tập + 4 mẫu hình lý thuyết cốt lõi xuyên suốt 20 đề Kiểu dữ liệu (kiểm tra input hợp lệ, chọn kiểu đủ lớn tránh tràn, dùng double với hàm toán học, thận trọng sai số biểu diễn số thực).',
    summary:
      'Trọn bộ Bài tập vấn đáp Lập trình ngôn ngữ C — Chủ đề Kiểu dữ liệu (Phần 2, 22:24): 10 đề thực hành Câu 2 tiếp theo (Đề 14, 15, 17, 18, 19, 21, 22, 23, 25, 26 — 8 điểm/đề) theo cấu trúc 3 lệnh (2đ – 3đ – 3đ), đào sâu mã ASCII, ép kiểu cắt cụt số âm, sizeof/%lu, tràn số bù 2, bảng tra hệ cơ số 2..16 và làm tròn bằng số nguyên long.',
    slideNotes: [
      {
        slideNumber: 'Slide 01',
        title: 'Tổng quan Phần 2 · Câu 2 Kiểu dữ liệu (10 Đề tiếp theo)',
        keyPoints: [
          '10 đề trong Phần 2: Đề 14, 15, 17, 18, 19, 21, 22, 23, 25, 26 (nối tiếp 10 đề Phần 1 → hoàn thành 20/30 đề Kiểu dữ liệu).',
          'Mỗi đề 8 điểm gồm 3 lệnh liên hoàn: Lệnh 1 (2đ — Hiểu), Lệnh 2 (3đ — Vận dụng), Lệnh 3 (3đ — Vận dụng cao + giải thích lý thuyết).',
          'Trọng tâm Phần 2: xử lý char/ASCII, ép kiểu tường minh/ngầm định, sizeof, giới hạn <limits.h>, tràn số bù 2, đổi cơ số 2..16 và làm tròn tiền tệ.',
        ],
        formulasOrTerms: ['Đề 14–26 (10 đề)', 'Lệnh 1 (2đ) → 2 (3đ) → 3 (3đ)', '20/30 đề Kiểu dữ liệu'],
        lecturerAddition:
          'Các kỹ thuật nền (kiểm tra đầu vào, chọn kiểu dữ liệu phù hợp, double cho hàm <math.h>) lặp lại xuyên suốt toàn bộ ngân hàng đề — nắm chắc sẽ giải được cả những đề chưa ôn qua.',
      },
      {
        slideNumber: 'Đề 14 · Lệnh 1',
        title: 'VND ↔ USD: Nhập double soTienVND (%lf) & float tyGia (%f) (2đ)',
        keyPoints: [
          'Khai báo double soTienVND; (vì tiền VND lên tới hàng triệu, hàng tỷ) và float tyGia; (tỷ giá chỉ cần vài chữ số lẻ).',
          'Dùng đúng cặp đặc tả trong scanf: "%lf" cho double và "%f" cho float; in kiểm tra bằng %.2f.',
        ],
        formulasOrTerms: ['double soTienVND (%lf)', 'float tyGia (%f)', '%.2f'],
        lecturerAddition:
          'Cặp định dạng %lf (double) vs %f (float) trong scanf là điểm bị nhầm nhiều nhất toàn chủ đề Kiểu dữ liệu.',
      },
      {
        slideNumber: 'Đề 14 · Lệnh 2',
        title: 'VND ↔ USD: Quy đổi VND sang USD (3đ)',
        keyPoints: [
          'Tính soTienUSD = soTienVND / tyGia; và làm tròn 2 chữ số thập phân (%.2f).',
          'C tự động nâng biến float tyGia lên double trước khi chia — đây là ép kiểu ngầm định (implicit conversion).',
        ],
        formulasOrTerms: ['soTienUSD = soTienVND / tyGia', 'Ép kiểu ngầm định float → double'],
        lecturerAddition:
          'Nếu giám khảo hỏi "double chia cho float ra kiểu gì và có đúng không?", trả lời ngay: C tự nâng float lên double trước khi thực hiện phép chia.',
      },
      {
        slideNumber: 'Đề 14 · Lệnh 3',
        title: 'VND ↔ USD: Đổi ngược USD → VND & lý do chọn double (3đ)',
        keyPoints: [
          'Bổ sung chiều đổi ngược: soTienVND_duoc = soTienUSD_nhap * tyGia;.',
          'Giải thích chọn double cho VND: float chỉ chính xác ~6–7 chữ số có nghĩa nên số tiền 9–10 chữ số (hàng trăm triệu/tỷ) sẽ sai lệch các chữ số cuối.',
          'double giữ được ~15–16 chữ số có nghĩa nên bảo toàn chính xác tiền tệ lớn.',
        ],
        formulasOrTerms: ['soTienUSD * tyGia', 'float (~6–7 chữ số)', 'double (~15–16 chữ số)'],
        lecturerAddition:
          'Nhắc rõ con số 9–10 chữ số của tiền VND vượt ngưỡng chính xác 6–7 chữ số của float.',
      },
      {
        slideNumber: 'Đề 15 · Lệnh 1',
        title: 'Heron: Khai báo & nhập 3 cạnh tam giác a, b, c (2đ)',
        keyPoints: [
          'Khai báo float a, b, c; nhập bằng scanf("%f", ...) và xuất lại với %.2f.',
          'Tạo nền để kiểm tra điều kiện tam giác ở Lệnh 2.',
        ],
        formulasOrTerms: ['float a, b, c;', 'scanf("%f")', '%.2f'],
        lecturerAddition:
          'Đảm bảo nhập đúng thứ tự a, b, c và có dấu &.',
      },
      {
        slideNumber: 'Đề 15 · Lệnh 2',
        title: 'Heron: Kiểm tra 3 bất đẳng thức tam giác & tính S = sqrt(...) (3đ)',
        keyPoints: [
          'Kiểm tra đủ cả 3 điều kiện: if (a + b > c && a + c > b && b + c > a).',
          'Nếu hợp lệ: p = (a + b + c) / 2.0; và S = sqrt(p * (p - a) * (p - b) * (p - c)); (#include <math.h>).',
          'Lưu ý biên dịch trên Linux cần thêm cờ -lm để liên kết thư viện toán học.',
        ],
        formulasOrTerms: ['a+b>c && a+c>b && b+c>a', 'sqrt()', '#include <math.h> (-lm)'],
        lecturerAddition:
          'Thiếu 1 trong 3 điều kiện bất đẳng thức tam giác là bị mất điểm kiểm tra hợp lệ.',
      },
      {
        slideNumber: 'Đề 15 · Lệnh 3',
        title: 'Heron: Tại sao khai báo p và S là double dù a, b, c là float? (3đ)',
        keyPoints: [
          'Hàm sqrt() trong thư viện chuẩn <math.h> nhận tham số kiểu double và trả về kiểu double.',
          'Nếu khai báo p, S là float sẽ bị ép kiểu 2 lần (float → double khi truyền vào sqrt, rồi double → float khi gán lại), dễ làm tròn mất độ chính xác.',
          'Đặc biệt nghiêm trọng khi tam giác gần suy biến (thẳng hàng), tích p*(p-a)*(p-b)*(p-c) rất nhỏ khiến sai số căn bậc hai tăng mạnh.',
        ],
        formulasOrTerms: ['double sqrt(double)', 'Tránh ép kiểu 2 chiều', 'Tam giác suy biến'],
        lecturerAddition:
          'Đây là câu hỏi lý thuyết tinh tế nhất trong 10 đề Phần 2 — nêu đúng chữ ký hàm sqrt(double) là ghi điểm tuyệt đối.',
      },
      {
        slideNumber: 'Đề 17 · Lệnh 1',
        title: 'Ký tự char: Nhập ký tự & in mã ASCII tương ứng (2đ)',
        keyPoints: [
          'Khai báo char c; nhập bằng scanf("%c", &c);.',
          'Xuất cùng biến c bằng hai đặc tả: %c (in ký tự) và %d (in mã số nguyên ASCII).',
        ],
        formulasOrTerms: ['char c;', '%c (ký tự)', '%d (mã ASCII)'],
        lecturerAddition:
          'Việc %d in ra được số nguyên từ biến char là bằng chứng trực quan rằng char bản chất là một kiểu số nguyên nhỏ.',
      },
      {
        slideNumber: 'Đề 17 · Lệnh 2',
        title: 'Ký tự char: Phân loại chữ hoa, chữ thường, chữ số & đặc biệt (3đ)',
        keyPoints: [
          'Chữ hoa: (c >= \'A\' && c <= \'Z\').',
          'Chữ thường: (c >= \'a\' && c <= \'z\').',
          'Chữ số: (c >= \'0\' && c <= \'9\'); trường hợp còn lại là ký tự đặc biệt.',
          'So sánh bằng ký tự trong nháy đơn dễ đọc hơn và không phải nhớ số ASCII 65–90 hay 97–122.',
        ],
        formulasOrTerms: ["'A'..'Z'", "'a'..'z'", "'0'..'9'", 'Nháy đơn ký tự'],
        lecturerAddition:
          'Tuyệt đối phân biệt nháy đơn \'A\' (ký tự char) với nháy kép "A" (chuỗi string).',
      },
      {
        slideNumber: 'Đề 17 · Lệnh 3',
        title: 'Ký tự char: Đổi hoa ↔ thường qua mã ASCII (+/- 32) không dùng toupper/tolower (3đ)',
        keyPoints: [
          'Trong bảng ASCII, chữ hoa và chữ thường tương ứng luôn cách nhau 32 đơn vị (\'a\' = 97, \'A\' = 65 ⇒ 97 - 65 = 32).',
          'Đổi chữ hoa sang thường: doi = c + 32;.',
          'Đổi chữ thường sang hoa: doi = c - 32;.',
        ],
        formulasOrTerms: ["'a' - 'A' = 32", 'Hoa → Thường: c + 32', 'Thường → Hoa: c - 32'],
        lecturerAddition:
          'Đề cấm dùng toupper/tolower để kiểm tra sinh viên có hiểu cấu trúc bảng mã ASCII hay không.',
      },
      {
        slideNumber: 'Đề 18 · Lệnh 1',
        title: 'Tọa độ Oxy: Nhập cặp tọa độ A(x1, y1), B(x2, y2) kiểu double (2đ)',
        keyPoints: [
          'Khai báo double x1, y1, x2, y2;.',
          'Nhập mỗi điểm trong một lệnh scanf("%lf %lf", &x1, &y1); (dấu cách cho phép nhập cách bởi khoảng trắng hoặc xuống dòng).',
          'In lại với định dạng (%.2f, %.2f).',
        ],
        formulasOrTerms: ['double x1, y1, x2, y2;', 'scanf("%lf %lf", ...)', '(%.2f, %.2f)'],
        lecturerAddition:
          'Có thể nhấn mạnh sự tiện lợi của "%lf %lf" khi nhập nhiều giá trị trên cùng dòng.',
      },
      {
        slideNumber: 'Đề 18 · Lệnh 2',
        title: 'Tọa độ Oxy: Tính khoảng cách Euclid AB (%.4f) (3đ)',
        keyPoints: [
          'Nạp #include <math.h> và khai báo double khoangCach;.',
          'khoangCach = sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));.',
          'Xuất kết quả làm tròn 4 chữ số thập phân bằng %.4f.',
        ],
        formulasOrTerms: ['sqrt((x2-x1)^2 + (y2-y1)^2)', 'double khoangCach', '%.4f'],
        lecturerAddition:
          'Nhất quán dùng kiểu double vì hàm sqrt() nhận và trả về double.',
      },
      {
        slideNumber: 'Đề 18 · Lệnh 3',
        title: 'Tọa độ Oxy: Tách hàm khoangCachDiem() tính chu vi tam giác ABC (3đ)',
        keyPoints: [
          'Tách công thức thành hàm riêng double khoangCachDiem(double x1, double y1, double x2, double y2).',
          'Trong main(), gọi lại hàm 3 lần cho AB, BC, CA rồi tính chuVi = AB + BC + CA; (nguyên tắc code sạch, tránh lặp code).',
          'Giải thích: giữ toàn bộ chuỗi là double khớp với sqrt() để tránh ép kiểu lặp lại và hạn chế sai số tích lũy khi cộng 3 căn bậc hai.',
        ],
        formulasOrTerms: ['double khoangCachDiem(...)', 'Tránh lặp code (DRY)', 'Giảm sai số tích lũy'],
        lecturerAddition:
          'Nhắc được tư duy tách hàm tái sử dụng (tránh copy-paste 3 lần) rất dễ ghi điểm cộng từ giảng viên.',
      },
      {
        slideNumber: 'Đề 19 · Lệnh 1',
        title: 'Ép kiểu số thực: Tách phần nguyên bằng (int)x (2đ)',
        keyPoints: [
          'Khai báo float x; int phanNguyen;.',
          'Thực hiện ép kiểu tường minh (explicit casting): phanNguyen = (int)x;.',
          'Phép ép kiểu này chỉ cắt bỏ phần thập phân, không làm tròn.',
        ],
        formulasOrTerms: ['phanNguyen = (int)x;', 'Ép kiểu tường minh', 'Không làm tròn'],
        lecturerAddition:
          'Phân biệt ép kiểu tường minh (lập trình viên chủ động viết (int)x) với ép kiểu ngầm định (C tự thực hiện).',
      },
      {
        slideNumber: 'Đề 19 · Lệnh 2',
        title: 'Ép kiểu số thực: Tính trị tuyệt đối bằng if không dùng abs/fabs (3đ)',
        keyPoints: [
          'Dùng cấu trúc rẽ nhánh: if (x < 0) tuyetDoi = -x; else tuyetDoi = x;.',
          'Không gọi abs() hay fabs() để chứng minh hiểu bản chất toán học của giá trị tuyệt đối.',
        ],
        formulasOrTerms: ['if (x < 0) tuyetDoi = -x;', 'Không dùng abs/fabs'],
        lecturerAddition:
          'Nhắc thêm: trong C, abs() chỉ dành cho số nguyên int, còn số thực phải dùng fabs(); nhưng ở bài này ta tự cài đặt bằng if.',
      },
      {
        slideNumber: 'Đề 19 · Lệnh 3',
        title: 'Ép kiểu số thực: Cắt bỏ về 0 (truncation) với số dương vs số âm (3đ)',
        keyPoints: [
          'Tính phần thập phân mất đi: thapPhan = x - phanNguyen; (%.3f).',
          'Với số dương (3.7): (int)3.7 cho 3, phần mất là +0.7.',
          'Với số âm (-3.7): (int)(-3.7) cho -3 (KHÔNG phải -4), phần mất là -0.7.',
          'Giải thích: ép kiểu float → int trong C thực hiện cắt bỏ về phía 0 (truncation toward zero), khác hoàn toàn với floor() luôn làm tròn xuống âm vô cùng.',
        ],
        formulasOrTerms: ['(int)(-3.7) == -3 (không phải -4)', 'Truncation toward zero', 'Khác floor()'],
        lecturerAddition:
          'Câu hỏi tủ kinh điển: "(int)(-3.7) trong C bằng bao nhiêu?" — chốt dứt khoát bằng -3 vì -3 gần số 0 hơn -4.',
      },
      {
        slideNumber: 'Đề 21 · Lệnh 1',
        title: 'sizeof: In kích thước byte của char, int, float, double, long (2đ)',
        keyPoints: [
          'Dùng toán tử sizeof(bien) cho char, int, float, double, long.',
          'Giá trị trả về của sizeof có kiểu size_t (số nguyên không dấu), nên trong printf bắt buộc dùng đặc tả %lu (không dùng %d).',
        ],
        formulasOrTerms: ['sizeof(c)', 'Kiểu size_t', 'Đặc tả %lu'],
        lecturerAddition:
          'Lỗi kỹ thuật nhỏ rất hay bị trừ điểm: viết %d thay cho %lu khi in kết quả sizeof.',
      },
      {
        slideNumber: 'Đề 21 · Lệnh 2',
        title: 'Giới hạn <limits.h>: In INT_MIN, INT_MAX & UINT_MAX (3đ)',
        keyPoints: [
          'Nạp thư viện #include <limits.h>.',
          'In phạm vi int có dấu (INT_MIN đến INT_MAX với %d) và giới hạn trên của unsigned int (UINT_MAX với %u).',
          'Giải thích đây là các macro chuẩn phụ thuộc vào số byte thực tế của int trên hệ thống biên dịch.',
        ],
        formulasOrTerms: ['#include <limits.h>', 'INT_MIN / INT_MAX (%d)', 'UINT_MAX (%u)'],
        lecturerAddition:
          'Không tự gõ tay con số mà phải dùng macro chuẩn từ <limits.h> để chương trình đúng trên mọi kiến trúc.',
      },
      {
        slideNumber: 'Đề 21 · Lệnh 3',
        title: 'Tràn số (Overflow): Gán INT_MAX + 1 & cơ chế bù 2 (3đ)',
        keyPoints: [
          'Thử gán soTranSo = INT_MAX + 1;: trình biên dịch và runtime đều không báo lỗi mà âm thầm quay vòng (wrap-around) về số âm INT_MIN.',
          'Nguyên nhân: số nguyên có dấu biểu diễn bằng hệ bù 2 (two\'s complement); khi cộng vượt giới hạn dương, bit dấu bị lật từ 0 sang 1 làm giá trị nhảy sang cực âm.',
          'Giải pháp: kiểm tra trước khi cộng hoặc chọn kiểu dữ liệu lớn hơn như long / long long.',
        ],
        formulasOrTerms: ['INT_MAX + 1 → INT_MIN', 'Hệ bù 2 (Two\'s complement)', 'Lật bit dấu'],
        lecturerAddition:
          'Đây là lời giải thích gốc rễ cho câu hỏi "Tại sao tràn số dương lại biến thành số âm?".',
      },
      {
        slideNumber: 'Đề 22 · Lệnh 1',
        title: 'Đổi cơ số: Nhập số nguyên n & kiểm tra không âm (n >= 0) (2đ)',
        keyPoints: [
          'Khai báo int n; nhập scanf("%d", &n);.',
          'Kiểm tra if (n < 0) return 1; để đảm bảo đầu vào hợp lệ cho thuật toán chia lấy dư.',
        ],
        formulasOrTerms: ['int n;', 'if (n < 0) return 1;'],
        lecturerAddition:
          'Bước chặn đầu vào sạch trước khi thực hiện vòng lặp đổi hệ cơ số.',
      },
      {
        slideNumber: 'Đề 22 · Lệnh 2',
        title: 'Đổi cơ số: Đổi n sang nhị phân bằng chia dư (% 2) & in ngược mảng (3đ)',
        keyPoints: [
          'Xử lý trường hợp đặc biệt n == 0 (in thẳng 0 và kết thúc).',
          'Dùng mảng int nhiPhan[32]; với vòng lặp while (n > 0): lưu nhiPhan[i] = n % 2; rồi cập nhật n = n / 2; i++;.',
          'Duyệt ngược mảng từ j = i - 1 về 0 để in vì phần dư tính ra đầu tiên ứng với chữ số hàng đơn vị (trọng số nhỏ nhất).',
        ],
        formulasOrTerms: ['n % 2 và n / 2', 'int nhiPhan[32]', 'In ngược từ i-1 về 0'],
        lecturerAddition:
          'Giám khảo thường hỏi: "Vì sao phải in ngược mảng?" — trả lời: vì phép chia dư đầu tiên cho ra bit hàng đơn vị (LSB), phép chia cuối mới là bit cao nhất (MSB).',
      },
      {
        slideNumber: 'Đề 22 · Lệnh 3',
        title: 'Đổi cơ số: Tổng quát hóa hệ 2..16 với bảng tra "0123456789ABCDEF" (3đ)',
        keyPoints: [
          'Thay số 2 cố định bằng biến coSo (kiểm tra coSo >= 2 && coSo <= 16).',
          'Dùng chuỗi tra cứu (lookup table) char kyTu[] = "0123456789ABCDEF"; để ánh xạ các số dư 10..15 thành ký tự A..F.',
          'Lưu ketQua[i++] = n % coSo; n /= coSo; và khi in ngược xuất printf("%c", kyTu[ketQua[j]]);.',
        ],
        formulasOrTerms: ['coSo (2..16)', 'Lookup table "0123456789ABCDEF"', '10..15 → A..F'],
        lecturerAddition:
          'Đề khó nhất về thuật toán trong Phần 2; kỹ thuật lookup table giúp bỏ hoàn toàn chuỗi if/switch rườm rà cho 10..15.',
      },
      {
        slideNumber: 'Đề 23 · Lệnh 1',
        title: 'Cước taxi: Khai báo & nhập số km di chuyển (float) (2đ)',
        keyPoints: [
          'Khai báo float soKm; nhập scanf("%f", &soKm);.',
          'In xác nhận với %.2f.',
        ],
        formulasOrTerms: ['float soKm;', 'scanf("%f", &soKm);', '%.2f'],
        lecturerAddition:
          'Số km thực tế có thể lẻ (ví dụ 2.3 km) nên phải dùng số thực thay vì int.',
      },
      {
        slideNumber: 'Đề 23 · Lệnh 2',
        title: 'Cước taxi: Tính cước 2 bậc (0.5km đầu 15.000đ; tiếp theo 13.500đ/km) (3đ)',
        keyPoints: [
          'Khai báo double tongTien;.',
          'Nếu soKm <= 0.5: tongTien = 15000;.',
          'Ngược lại: tongTien = 15000 + (soKm - 0.5) * 13500; và in %.0f.',
        ],
        formulasOrTerms: ['15000 + (soKm - 0.5) * 13500', 'Logic bậc thang'],
        lecturerAddition:
          'Chỉ phần vượt quá 0.5 km mới tính đơn giá 13.500 đ/km; cần lưu ý (soKm - 0.5) cho giá trị thực.',
      },
      {
        slideNumber: 'Đề 23 · Lệnh 3',
        title: 'Cước taxi: Dùng long để làm tròn hàng nghìn & sai số biểu diễn số thực (3đ)',
        keyPoints: [
          'Dùng kiểu số nguyên đủ lớn long tongTien; rồi làm tròn xuống hàng nghìn đồng bằng phép chia nguyên: tongTien = (tongTien / 1000) * 1000;.',
          'Giải thích: số thực trong máy tính lưu ở hệ nhị phân nên tồn tại sai số biểu diễn (representation error, giống như 1/3 trong hệ thập phân), có thể làm kết quả tiền tệ lệch 1 vài đồng.',
          'Tính và làm tròn bằng số nguyên đủ lớn long giúp giữ kết quả tiền tệ chính xác tuyệt đối.',
        ],
        formulasOrTerms: ['long tongTien;', '(tongTien / 1000) * 1000', 'Representation error'],
        lecturerAddition:
          'Phân biệt rõ sai số ở đây là representation error của dấu phẩy động chứ không chỉ là vấn đề tràn số.',
      },
      {
        slideNumber: 'Đề 25 · Lệnh 1',
        title: 'Điểm TB: Khai báo & nhập điểm 3 môn bằng 3 biến float (2đ)',
        keyPoints: [
          'Khai báo float diem1, diem2, diem3; (không cần mảng vì số môn cố định chỉ có 3).',
          'Nhập bằng %f và xuất kiểm tra %.2f.',
        ],
        formulasOrTerms: ['float diem1, diem2, diem3;', '%.2f'],
        lecturerAddition:
          'Lựa chọn biến rời khi số phần tử cố định và nhỏ giúp code đơn giản, trực quan.',
      },
      {
        slideNumber: 'Đề 25 · Lệnh 2',
        title: 'Điểm TB: Tính trung bình cộng 3 môn (%.2f) (3đ)',
        keyPoints: [
          'Tính diemTB = (diem1 + diem2 + diem3) / 3; và in bằng %.2f.',
          'Dù chia cho số nguyên 3 nhưng tổng trên tử đã là float nên C tự thực hiện phép chia thực chính xác.',
        ],
        formulasOrTerms: ['(diem1 + diem2 + diem3) / 3', 'Chia thực do tử là float'],
        lecturerAddition:
          'Nhắc nhanh: nếu 3 biến điểm là int mà chia cho 3 thì mới bị chia nguyên.',
      },
      {
        slideNumber: 'Đề 25 · Lệnh 3',
        title: 'Điểm TB: Kiểm tra khoảng [0, 10] & xếp loại từ ngưỡng cao xuống thấp (3đ)',
        keyPoints: [
          'Kiểm tra hợp lệ đủ 6 điều kiện: if (diem1 < 0 || diem1 > 10 || diem2 < 0 || diem2 > 10 || diem3 < 0 || diem3 > 10) return 1;.',
          'Xếp loại bằng chuỗi if...else if theo thứ tự giảm dần: >= 8 (Giỏi), >= 6.5 (Khá), >= 5 (Trung bình), còn lại (Yếu).',
          'Giải thích: bắt buộc kiểm tra ngưỡng cao nhất trước; nếu viết diemTB >= 5 trước thì điểm 9.0 cũng bị dừng ngay ở nhánh Trung bình.',
        ],
        formulasOrTerms: ['6 điều kiện [0..10]', '>=8 | >=6.5 | >=5 | <5', 'Kiểm tra ngưỡng cao trước'],
        lecturerAddition:
          'Lỗi đổi ngược thứ tự ngưỡng xếp loại trong chuỗi if...else if là lỗi logic kinh điển nhất của bài này.',
      },
      {
        slideNumber: 'Đề 26 · Lệnh 1',
        title: 'Tính tuổi: Khai báo & nhập năm sinh, năm hiện tại (int) (2đ)',
        keyPoints: [
          'Khai báo int namSinh, namHienTai;.',
          'Nhập bằng scanf("%d", ...) và xuất kiểm tra.',
        ],
        formulasOrTerms: ['int namSinh, namHienTai;', 'scanf("%d")'],
        lecturerAddition:
          'Hai biến số nguyên chuẩn bị cho phép trừ ở Lệnh 2.',
      },
      {
        slideNumber: 'Đề 26 · Lệnh 2',
        title: 'Tính tuổi: Công thức tuoi = namHienTai - namSinh (3đ)',
        keyPoints: [
          'Tính tuoi = namHienTai - namSinh; và in kết quả.',
          'Đây là công thức gần đúng theo năm (chưa tính tháng/ngày sinh cụ thể), phù hợp mức độ Vận dụng.',
        ],
        formulasOrTerms: ['tuoi = namHienTai - namSinh;'],
        lecturerAddition:
          'Có thể nhắc nhẹ nếu cần tính chính xác tuyệt đối theo ngày phải hỏi thêm tháng/ngày hiện tại.',
      },
      {
        slideNumber: 'Đề 26 · Lệnh 3',
        title: 'Tính tuổi: Vòng lặp do...while yêu cầu nhập lại khi năm sinh sai (3đ)',
        keyPoints: [
          'Nhập namHienTai trước; sau đó dùng vòng lặp kiểm tra đầu vào (input validation loop): do { ... scanf("%d", &namSinh); if (namSinh < 1900 || namSinh > namHienTai) printf("Loi..."); } while (namSinh < 1900 || namSinh > namHienTai);.',
          'Chọn do...while vì luôn phải cho người dùng nhập ít nhất 1 lần trước khi có giá trị để kiểm tra điều kiện.',
          'Khác với các đề dừng hẳn bằng return 1, kỹ thuật này cho phép nhập lại ngay lập tức.',
        ],
        formulasOrTerms: ['do { ... } while (namSinh < 1900 || namSinh > namHienTai);', 'Input validation loop'],
        lecturerAddition:
          'Đừng quên dấu ; ở cuối do...while và dùng toán tử logic || (hoặc) chứ không phải &&.',
      },
      {
        slideNumber: 'Tổng kết',
        title: '4 mẹo ôn tập & 4 mẫu hình lý thuyết cốt lõi (Trọn bộ 20 đề KDL)',
        keyPoints: [
          '1. Gõ tay lại từng chương trình và biên dịch thử để nhớ đặc tả (%lf, %lu, %c, %d) và từ khóa.',
          '2. Học nối tiếp theo tiến trình Lệnh 1 → 2 → 3; hiểu lý do mỗi lệnh mở rộng thêm phần nào.',
          '3. Với Lệnh 3, luyện nói trôi chảy phần giải thích lý thuyết: ép kiểu, tràn số bù 2, sai số dấu phẩy động, lookup table, xếp loại giảm dần.',
          '4. Nắm 4 mẫu hình cốt lõi: (a) kiểm tra input hợp lệ, (b) chọn kiểu đủ lớn chống tràn, (c) dùng double với hàm <math.h>, (d) thận trọng sai số biểu diễn số thực.',
        ],
        formulasOrTerms: ['Kiểm tra input', 'Chống tràn số', 'double + <math.h>', 'Sai số số thực'],
        lecturerAddition:
          'Ôn song song Câu 1 lý thuyết Chủ đề Kiểu dữ liệu (Đề 8–14) để phản xạ nhanh mọi câu hỏi phụ của giám khảo.',
      },
    ],
    cleanedLectureNotes: [
      {
        sectionTitle: '1. Chuẩn đặc tả & Độ chính xác số thực với hàm toán học (Đề 14, 15, 18)',
        content:
          'Trong Đề 14 (VND ↔ USD), số tiền VND lên tới hàng trăm triệu/tỷ nên phải dùng double (%lf, ~15–16 chữ số có nghĩa), còn tỷ giá dùng float (%f); khi chia double cho float, C tự nâng float lên double (ép kiểu ngầm định). Trong Đề 15 (Heron) và Đề 18 (Euclid/chu vi tam giác ABC), hàm sqrt() của <math.h> nhận và trả về kiểu double nên các biến p, S, khoangCach phải dùng double nhất quán để tránh ép kiểu hai chiều và giảm sai số tích lũy (đặc biệt khi tam giác gần suy biến). Ngoài ra, Đề 18 minh họa cách tách hàm riêng khoangCachDiem() giúp tái sử dụng code sạch.',
        emphasisNote:
          'Câu hỏi vặn hay gặp: "Tại sao đã nhập float a, b, c mà vẫn phải khai báo p, S là double?" → Trả lời đúng chữ ký double sqrt(double).',
      },
      {
        sectionTitle: '2. Kiểu char, bảng mã ASCII & Cơ chế cắt bỏ khi ép kiểu (Đề 17, 19)',
        content:
          'Đề 17 chứng minh char bản chất là số nguyên nhỏ khi in cùng biến bằng %c và %d; phân loại ký tự bằng so sánh trực tiếp trong nháy đơn (\'A\'..\'Z\', \'a\'..\'z\', \'0\'..\'9\') và đổi hoa ↔ thường qua độ lệch \'a\' - \'A\' = 32 (c + 32 và c - 32) mà không cần toupper/tolower. Đề 19 dùng ép kiểu tường minh (int)x và câu lệnh if tính trị tuyệt đối; khi ép kiểu số âm như (int)(-3.7), C cắt bỏ phần thập phân về phía số 0 (truncation toward zero) cho kết quả -3 chứ KHÔNG làm tròn xuống -4 như floor().',
        emphasisNote:
          'Phân biệt dứt khoát giữa truncation toward zero ((int)(-3.7) == -3) và hàm floor(-3.7) == -4.',
      },
      {
        sectionTitle: '3. Toán tử sizeof, giới hạn <limits.h> & Cơ chế tràn số bù 2 (Đề 21)',
        content:
          'Toán tử sizeof trả về kích thước byte thuộc kiểu size_t (số nguyên không dấu), nên khi in bằng printf phải dùng đặc tả %lu thay vì %d. Thư viện <limits.h> cung cấp các macro INT_MIN, INT_MAX (%d) và UINT_MAX (%u) tùy thuộc vào hệ thống. Khi gán INT_MAX + 1 cho biến int, chương trình không báo lỗi mà âm thầm quay vòng (wrap-around) về INT_MIN do cách máy tính biểu diễn số nguyên có dấu theo hệ bù 2 (two\'s complement) làm lật bit dấu sang 1.',
        emphasisNote:
          'Nhớ đúng hai chi tiết hay bị trừ điểm: %lu cho sizeof và nguyên nhân "hệ bù 2 lật bit dấu" khi tràn số nguyên.',
      },
      {
        sectionTitle: '4. Đổi hệ cơ số 2..16 bằng bảng tra & Làm tròn tiền tệ bằng long (Đề 22, 23)',
        content:
          'Đề 22 đổi số nguyên không âm sang nhị phân bằng vòng while (n > 0) lấy n % 2 và n /= 2 rồi duyệt ngược mảng (vì số dư đầu là chữ số hàng đơn vị); khi mở rộng sang hệ cơ số bất kỳ 2..16, dùng mảng chuỗi tra cứu (lookup table) char kyTu[] = "0123456789ABCDEF"; để ánh xạ nhanh 10..15 thành A..F. Đề 23 (cước taxi) dùng phép chia nguyên (tongTien / 1000) * 1000 trên biến kiểu long để làm tròn hàng nghìn đồng, tránh sai số biểu diễn số thực (representation error) trong hệ nhị phân.',
        emphasisNote:
          'Trong Đề 22 đừng quên xử lý riêng trường hợp n == 0 (in thẳng 0) và kiểm tra cơ số trong [2..16].',
      },
      {
        sectionTitle: '5. Xếp loại theo ngưỡng giảm dần & Input validation loop (Đề 25, 26)',
        content:
          'Đề 25 kiểm tra đủ 6 điều kiện khoảng [0, 10] cho 3 điểm float trước khi xếp loại; chuỗi if...else if bắt buộc đặt ngưỡng cao nhất (>= 8) lên đầu rồi giảm dần xuống 6.5 và 5 (nếu kiểm tra ngưỡng thấp trước, điểm Giỏi sẽ dừng ngay ở nhánh Trung bình). Đề 26 dùng vòng lặp do...while (namSinh < 1900 || namSinh > namHienTai); để bắt người dùng nhập lại khi năm sinh sai — luôn cho phép nhập ít nhất 1 lần trước khi kiểm tra điều kiện dừng.',
        emphasisNote:
          'Luôn kiểm tra dấu || (hoặc) trong điều kiện sai của do...while và dấu ; ở cuối vòng lặp.',
      },
    ],
    oralExamTips: {
      emphasizedPoints: [
        {
          topic: 'Hàm sqrt(double) & giảm ép kiểu hai chiều (Đề 15, Đề 18)',
          whatLecturerSaid:
            'sqrt() nhận tham số double và trả về double; nếu dùng biến float sẽ phải ép kiểu qua lại gây sai số tích lũy, đặc biệt khi tam giác gần thẳng hàng hoặc cộng nhiều căn thức.',
          whyItMatters:
            'Câu hỏi phân loại tinh tế nhất trong Phần 2 để kiểm tra xem sinh viên có hiểu kiểu trả về của thư viện chuẩn hay không.',
        },
        {
          topic: 'Thao tác mã ASCII (+/- 32) & cắt bỏ về 0 với số âm (Đề 17, Đề 19)',
          whatLecturerSaid:
            'Chữ hoa và chữ thường luôn cách nhau 32 trong bảng ASCII (\'a\' - \'A\' = 32). Khi ép kiểu (int)(-3.7), C cắt bỏ phần thập phân về phía 0 nên ra -3 chứ không phải -4 như floor().',
          whyItMatters:
            'Hai câu hỏi lý thuyết đính kèm code kinh điển mà giám khảo gần như chắc chắn hỏi vặn khi bốc trúng Đề 17 hoặc Đề 19.',
        },
        {
          topic: 'Đặc tả %lu của sizeof & tràn số hệ bù 2 (Đề 21)',
          whatLecturerSaid:
            'sizeof trả về size_t nên phải in bằng %lu; gán INT_MAX + 1 không gây lỗi biên dịch hay runtime mà quay vòng về INT_MIN do bit dấu bị lật trong hệ bù 2.',
          whyItMatters:
            'Giải thích trọn vẹn nguyên lý hoạt động bên dưới bộ nhớ số nguyên có dấu trong C.',
        },
        {
          topic: 'Bảng tra cứu 0123456789ABCDEF & in ngược kết quả đổi cơ số (Đề 22)',
          whatLecturerSaid:
            'Chia lấy dư cho cơ số tạo ra các chữ số từ hàng đơn vị trở lên nên phải lưu mảng rồi in ngược; dùng chuỗi lookup table "0123456789ABCDEF" để đổi 10..15 sang A..F.',
          whyItMatters:
            'Đây là đề thuật toán khó nhất trong Phần 2, ghi điểm cao ở tư duy tổng quát hóa.',
        },
        {
          topic: 'Sai số biểu diễn số thực & thứ tự ngưỡng if...else if (Đề 23, 25, 26)',
          whatLecturerSaid:
            'Số thực trong hệ nhị phân có representation error nên làm tròn tiền tệ hàng nghìn bằng (long / 1000) * 1000; chuỗi xếp loại phải xét từ ngưỡng cao xuống thấp; validation loop dùng do...while.',
          whyItMatters:
            'Kết hợp chặt chẽ giữa hiểu biết phần cứng biểu diễn số với thói quen kiểm soát logic và input thực tế.',
        },
      ],
      predictedQuestions: [
        {
          id: 'c-kdl-de14-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 14 · Đổi tiền tệ (Lệnh 1): Khai báo số tiền VND (double) và tỷ giá (float), nhập và in lại hai giá trị.',
          modelAnswerOutline: [
            'Khai báo double soTienVND; float tyGia;.',
            'Nhập bằng scanf("%lf", &soTienVND); và scanf("%f", &tyGia);.',
            'In lại với định dạng %.2f.',
          ],
          mandatoryKeywords: ['double soTienVND', '%lf', 'float tyGia', '%f'],
          commonTrap: 'Dùng nhầm %f trong scanf cho biến soTienVND kiểu double.',
        },
        {
          id: 'c-kdl-de14-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 14 · Đổi tiền tệ (Lệnh 2): Tính số tiền USD tương ứng và giải thích phép chia giữa double và float.',
          modelAnswerOutline: [
            'Khai báo double soTienUSD = soTienVND / tyGia; và in bằng %.2f.',
            'Khi chia double cho float, C tự động nâng float lên double trước khi chia (ép kiểu ngầm định).',
          ],
          mandatoryKeywords: ['soTienVND / tyGia', '%.2f', 'ép kiểu ngầm định'],
          commonTrap: 'Nghĩ rằng chia double cho float bị lỗi hoặc tự động hạ xuống float.',
        },
        {
          id: 'c-kdl-de14-l3',
          difficulty: 'Phản biện',
          question: 'Đề 14 · Đổi tiền tệ (Lệnh 3): Bổ sung đổi ngược USD sang VND và giải thích tại sao tiền VND dùng double thay cho float.',
          modelAnswerOutline: [
            'Tính soTienVND_duoc = soTienUSD_nhap * tyGia;.',
            'float chỉ đảm bảo ~6–7 chữ số có nghĩa, nên tiền VND hàng trăm triệu/tỷ (9–10 chữ số) sẽ bị sai lệch các chữ số cuối.',
            'double có ~15–16 chữ số có nghĩa nên giữ chính xác số tiền lớn.',
          ],
          mandatoryKeywords: ['soTienUSD_nhap * tyGia', 'float 6–7 chữ số', 'double 15–16 chữ số'],
          commonTrap: 'Chỉ nói "double lớn hơn float" mà không nêu rõ ngưỡng chữ số có nghĩa 6–7 vs 15–16.',
        },
        {
          id: 'c-kdl-de15-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 15 · Heron (Lệnh 1): Khai báo và nhập 3 cạnh tam giác a, b, c kiểu float rồi in lại.',
          modelAnswerOutline: [
            'Khai báo float a, b, c;.',
            'Nhập bằng scanf("%f", ...) và xuất lại với %.2f.',
          ],
          mandatoryKeywords: ['float a, b, c', 'scanf("%f"', '%.2f'],
          commonTrap: 'Khai báo int làm sai cạnh tam giác không nguyên.',
        },
        {
          id: 'c-kdl-de15-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 15 · Heron (Lệnh 2): Kiểm tra điều kiện tam giác hợp lệ và tính diện tích theo công thức Heron.',
          modelAnswerOutline: [
            'Kiểm tra đủ 3 bất đẳng thức: if (a + b > c && a + c > b && b + c > a).',
            'Tính p = (a + b + c) / 2.0; và S = sqrt(p * (p - a) * (p - b) * (p - c)); với #include <math.h>.',
          ],
          mandatoryKeywords: ['a + b > c && a + c > b && b + c > a', 'sqrt(', '<math.h>'],
          commonTrap: 'Kiểm tra thiếu 1 trong 3 bất đẳng thức tam giác hoặc quên chia 2.0.',
        },
        {
          id: 'c-kdl-de15-l3',
          difficulty: 'Phản biện',
          question: 'Đề 15 · Heron (Lệnh 3): Giải thích vì sao nên khai báo p và S là double thay vì float khi dùng sqrt().',
          modelAnswerOutline: [
            'Hàm sqrt() trong thư viện chuẩn <math.h> nhận tham số double và trả về kiểu double.',
            'Dùng float sẽ phải ép kiểu 2 lần (float → double → float), gây làm tròn mất độ chính xác.',
            'Sai số càng rõ khi tam giác gần suy biến (gần thẳng hàng) vì biểu thức dưới căn rất nhỏ.',
          ],
          mandatoryKeywords: ['sqrt nhận và trả double', 'ép kiểu 2 lần', 'tam giác gần suy biến'],
          commonTrap: 'Không nhắc tới chữ ký kiểu double của hàm sqrt() trong <math.h>.',
        },
        {
          id: 'c-kdl-de17-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 17 · Kiểu char (Lệnh 1): Nhập một ký tự và in ra cả ký tự lẫn mã ASCII tương ứng.',
          modelAnswerOutline: [
            'Khai báo char c; nhập bằng scanf("%c", &c);.',
            'In bằng printf("Ky tu: %c - Ma ASCII: %d", c, c);.',
            'Chứng minh char bản chất lưu số nguyên mã ASCII.',
          ],
          mandatoryKeywords: ['char c', '%c', '%d', 'mã ASCII'],
          commonTrap: 'Dùng %s cho biến char hoặc không giải thích được vì sao %d lại in ra được mã ASCII.',
        },
        {
          id: 'c-kdl-de17-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 17 · Kiểu char (Lệnh 2): Phân loại ký tự vừa nhập là chữ hoa, chữ thường, chữ số hay ký tự đặc biệt.',
          modelAnswerOutline: [
            'Chữ hoa: c >= \'A\' && c <= \'Z\'.',
            'Chữ thường: c >= \'a\' && c <= \'z\'.',
            'Chữ số: c >= \'0\' && c <= \'9\'; còn lại là ký tự đặc biệt.',
          ],
          mandatoryKeywords: ["'A'..'Z'", "'a'..'z'", "'0'..'9'", 'ký tự đặc biệt'],
          commonTrap: 'Dùng nháy kép "A" thay vì nháy đơn \'A\' khi so sánh ký tự.',
        },
        {
          id: 'c-kdl-de17-l3',
          difficulty: 'Phản biện',
          question: 'Đề 17 · Kiểu char (Lệnh 3): Đổi chữ hoa thành thường (và ngược lại) trực tiếp trên mã ASCII, không dùng toupper/tolower.',
          modelAnswerOutline: [
            'Khoảng cách giữa chữ thường và chữ hoa tương ứng trong ASCII luôn là 32 (\'a\' - \'A\' = 97 - 65 = 32).',
            'Nếu là chữ hoa: doi = c + 32;.',
            'Nếu là chữ thường: doi = c - 32;.',
          ],
          mandatoryKeywords: ['khoảng cách 32', 'c + 32', 'c - 32', 'ASCII'],
          commonTrap: 'Nhầm dấu cộng/trừ (cộng 32 cho chữ thường khiến vượt ra khỏi bảng chữ cái).',
        },
        {
          id: 'c-kdl-de18-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 18 · Tọa độ Oxy (Lệnh 1): Nhập tọa độ hai điểm A(x1, y1), B(x2, y2) kiểu double và in lại.',
          modelAnswerOutline: [
            'Khai báo double x1, y1, x2, y2;.',
            'Nhập scanf("%lf %lf", &x1, &y1); và tương tự cho B, in %.2f.',
          ],
          mandatoryKeywords: ['double x1, y1, x2, y2', '%lf %lf', '%.2f'],
          commonTrap: 'Dùng %f khi scanf biến double.',
        },
        {
          id: 'c-kdl-de18-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 18 · Tọa độ Oxy (Lệnh 2): Tính khoảng cách giữa A và B bằng căn bậc hai, làm tròn 4 chữ số thập phân.',
          modelAnswerOutline: [
            'Nạp #include <math.h>.',
            'khoangCach = sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));.',
            'In bằng %.4f.',
          ],
          mandatoryKeywords: ['sqrt(', '(x2 - x1) * (x2 - x1)', '%.4f'],
          commonTrap: 'Quên nạp <math.h> hoặc nhầm dấu cộng thành trừ giữa hai bình phương.',
        },
        {
          id: 'c-kdl-de18-l3',
          difficulty: 'Phản biện',
          question: 'Đề 18 · Tọa độ Oxy (Lệnh 3): Nhập thêm điểm C để tính chu vi tam giác ABC; giải thích lý do dùng sqrt() và kiểu double.',
          modelAnswerOutline: [
            'Tách hàm riêng double khoangCachDiem(double x1, double y1, double x2, double y2) để tránh lặp code khi tính AB, BC, CA.',
            'Tính chuVi = AB + BC + CA; và in %.4f.',
            'Dùng double nhất quán với sqrt() giúp tránh ép kiểu lặp và giảm sai số tích lũy khi cộng 3 căn bậc hai.',
          ],
          mandatoryKeywords: ['tách hàm khoangCachDiem', 'AB + BC + CA', 'double nhất quán với sqrt', 'sai số tích lũy'],
          commonTrap: 'Viết lặp lại công thức sqrt dài dòng 3 lần trong main() mà không tách hàm.',
        },
        {
          id: 'c-kdl-de19-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 19 · Ép kiểu (Lệnh 1): Nhập số thực float x và in ra phần nguyên bằng cách ép kiểu sang int.',
          modelAnswerOutline: [
            'Khai báo float x; int phanNguyen;.',
            'Thực hiện ép kiểu tường minh: phanNguyen = (int)x; và in bằng %d.',
          ],
          mandatoryKeywords: ['float x', 'phanNguyen = (int)x', 'ép kiểu tường minh'],
          commonTrap: 'Nghĩ rằng (int)x tự động làm tròn số thập phân >= 0.5.',
        },
        {
          id: 'c-kdl-de19-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 19 · Ép kiểu (Lệnh 2): Tính giá trị tuyệt đối của x bằng câu lệnh if, không dùng abs/fabs.',
          modelAnswerOutline: [
            'Kiểm tra if (x < 0) tuyetDoi = -x; else tuyetDoi = x;.',
            'In giá trị tuyệt đối với %.2f.',
          ],
          mandatoryKeywords: ['if (x < 0)', 'tuyetDoi = -x', 'không dùng abs/fabs'],
          commonTrap: 'Gọi hàm abs(x) của int cho số thực float làm mất phần thập phân.',
        },
        {
          id: 'c-kdl-de19-l3',
          difficulty: 'Phản biện',
          question: 'Đề 19 · Ép kiểu (Lệnh 3): So sánh phần thập phân bị mất khi ép (int) với số dương vs số âm; giải thích cơ chế truncation.',
          modelAnswerOutline: [
            'Tính phần thập phân mất đi: thapPhan = x - phanNguyen; (in %.3f).',
            'Ví dụ 3.7 → 3 (mất 0.7), còn -3.7 → -3 (mất -0.7, KHÔNG phải -4).',
            'Giải thích: C thực hiện cắt bỏ về phía 0 (truncation toward zero), khác với floor() làm tròn xuống âm vô cùng.',
          ],
          mandatoryKeywords: ['-3.7 → -3', 'truncation toward zero', 'khác floor()'],
          commonTrap: 'Trả lời nhầm (int)(-3.7) bằng -4 giống hàm làm tròn xuống floor().',
        },
        {
          id: 'c-kdl-de21-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 21 · sizeof & giới hạn (Lệnh 1): Khai báo char, int, float, double, long và in kích thước byte bằng sizeof.',
          modelAnswerOutline: [
            'Khai báo đủ 5 biến thuộc các kiểu char, int, float, double, long.',
            'Dùng sizeof(tenBien) trong printf với đặc tả %lu (kiểu size_t không dấu).',
          ],
          mandatoryKeywords: ['sizeof', '%lu', 'size_t'],
          commonTrap: 'Dùng đặc tả %d thay vì %lu khi in kết quả của sizeof.',
        },
        {
          id: 'c-kdl-de21-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 21 · sizeof & giới hạn (Lệnh 2): Dùng <limits.h> in ra giới hạn biểu diễn của int và unsigned int.',
          modelAnswerOutline: [
            'Nạp #include <limits.h>.',
            'In INT_MIN và INT_MAX bằng %d; in UINT_MAX (từ 0 đến UINT_MAX) bằng %u.',
          ],
          mandatoryKeywords: ['<limits.h>', 'INT_MIN', 'INT_MAX', 'UINT_MAX (%u)'],
          commonTrap: 'Dùng %d để in UINT_MAX dẫn đến in ra số âm -1.',
        },
        {
          id: 'c-kdl-de21-l3',
          difficulty: 'Phản biện',
          question: 'Đề 21 · sizeof & giới hạn (Lệnh 3): Minh họa tràn số với INT_MAX + 1 và giải thích nguyên nhân kết quả âm.',
          modelAnswerOutline: [
            'Gán soTranSo = INT_MAX + 1;: chương trình không báo lỗi mà quay vòng (wrap-around) về INT_MIN.',
            'Nguyên nhân: số nguyên có dấu lưu theo hệ bù 2 (two\'s complement); khi cộng tràn, bit dấu bị lật sang 1 nên nhảy sang cực âm.',
            'Khắc phục bằng cách kiểm tra giới hạn trước khi cộng hoặc dùng long / long long.',
          ],
          mandatoryKeywords: ['INT_MAX + 1 → INT_MIN', 'hệ bù 2', 'lật bit dấu'],
          commonTrap: 'Nghĩ rằng C sẽ ném ngoại lệ hoặc tự nâng INT_MAX + 1 lên long.',
        },
        {
          id: 'c-kdl-de22-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 22 · Đổi cơ số (Lệnh 1): Nhập một số nguyên dương n và kiểm tra điều kiện hợp lệ (n >= 0).',
          modelAnswerOutline: [
            'Khai báo int n; nhập scanf("%d", &n);.',
            'Kiểm tra if (n < 0) return 1; báo lỗi.',
          ],
          mandatoryKeywords: ['int n', 'if (n < 0)'],
          commonTrap: 'Chặn sai thành n <= 0 khiến bỏ sót số 0 hợp lệ.',
        },
        {
          id: 'c-kdl-de22-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 22 · Đổi cơ số (Lệnh 2): Đổi n sang nhị phân bằng phép chia lấy dư kết hợp vòng lặp.',
          modelAnswerOutline: [
            'Xử lý riêng if (n == 0) in 0.',
            'Dùng mảng int nhiPhan[32] và while (n > 0) lấy nhiPhan[i++] = n % 2; n = n / 2;.',
            'Duyệt ngược mảng từ i - 1 về 0 vì số dư đầu tiên là chữ số hàng đơn vị.',
          ],
          mandatoryKeywords: ['n % 2', 'n = n / 2', 'duyệt ngược mảng', 'xử lý n == 0'],
          commonTrap: 'In xuôi mảng từ 0 đến i - 1 làm chuỗi nhị phân bị đảo ngược hoặc quên ca n == 0.',
        },
        {
          id: 'c-kdl-de22-l3',
          difficulty: 'Phản biện',
          question: 'Đề 22 · Đổi cơ số (Lệnh 3): Mở rộng đổi sang hệ cơ số bất kỳ (2..16), xử lý ký tự chữ số 10..15 [A–F].',
          modelAnswerOutline: [
            'Nhập coSo và kiểm tra 2 <= coSo <= 16.',
            'Dùng bảng tra cứu char kyTu[] = "0123456789ABCDEF";.',
            'Lưu ketQua[i++] = n % coSo; n /= coSo; rồi in ngược từng phần tử qua kyTu[ketQua[j]].',
          ],
          mandatoryKeywords: ['coSo (2..16)', '"0123456789ABCDEF"', 'lookup table'],
          commonTrap: 'In trực tiếp ketQua[j] bằng %d làm số 10 in ra "10" thay vì chữ "A".',
        },
        {
          id: 'c-kdl-de23-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 23 · Cước taxi (Lệnh 1): Nhập số km di chuyển (kiểu float) và in lại giá trị vừa nhập.',
          modelAnswerOutline: [
            'Khai báo float soKm; nhập scanf("%f", &soKm);.',
            'In kiểm tra bằng %.2f.',
          ],
          mandatoryKeywords: ['float soKm', 'scanf("%f"', '%.2f'],
          commonTrap: 'Khai báo int làm mất phần thập phân của quãng đường.',
        },
        {
          id: 'c-kdl-de23-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 23 · Cước taxi (Lệnh 2): Tính tổng tiền cước taxi (0.5km đầu 15.000đ, từ km tiếp theo 13.500đ/km).',
          modelAnswerOutline: [
            'Khai báo double tongTien;.',
            'Nếu soKm <= 0.5: tongTien = 15000;.',
            'Ngược lại: tongTien = 15000 + (soKm - 0.5) * 13500; in %.0f.',
          ],
          mandatoryKeywords: ['soKm <= 0.5', '15000 + (soKm - 0.5) * 13500', '%.0f'],
          commonTrap: 'Nhân toàn bộ soKm với 13500 mà quên trừ đi 0.5 km mở cửa.',
        },
        {
          id: 'c-kdl-de23-l3',
          difficulty: 'Phản biện',
          question: 'Đề 23 · Cước taxi (Lệnh 3): Giải thích vì sao biến tiền cước nên dùng kiểu nguyên đủ lớn (long) thay vì float khi làm tròn hàng nghìn.',
          modelAnswerOutline: [
            'Làm tròn hàng nghìn bằng số nguyên: tongTien = (tongTien / 1000) * 1000; trên biến kiểu long.',
            'Số thực trong máy tính lưu theo nhị phân nên có sai số biểu diễn (representation error), dễ làm tròn lệch vài đồng.',
            'Số nguyên đủ lớn long xử lý phép chia/làm tròn tiền tệ chính xác tuyệt đối.',
          ],
          mandatoryKeywords: ['long tongTien', '(tongTien / 1000) * 1000', 'representation error'],
          commonTrap: 'Không phân biệt được representation error của số thực nhị phân với tràn số nguyên.',
        },
        {
          id: 'c-kdl-de25-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 25 · Xếp loại điểm (Lệnh 1): Nhập điểm 3 môn của sinh viên (float, [0..10]) và in lại.',
          modelAnswerOutline: [
            'Khai báo 3 biến riêng float diem1, diem2, diem3; (không cần mảng).',
            'Nhập bằng %f và in %.2f.',
          ],
          mandatoryKeywords: ['float diem1, diem2, diem3', '%f', '%.2f'],
          commonTrap: 'Dùng %d cho biến điểm số thực.',
        },
        {
          id: 'c-kdl-de25-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 25 · Xếp loại điểm (Lệnh 2): Tính điểm trung bình ba môn (%.2f) và giải thích phép chia.',
          modelAnswerOutline: [
            'Tính diemTB = (diem1 + diem2 + diem3) / 3; và in %.2f.',
            'Dù chia cho số nguyên 3 nhưng tử đã là float nên C tự thực hiện phép chia thực.',
          ],
          mandatoryKeywords: ['(diem1 + diem2 + diem3) / 3', '%.2f', 'chia thực'],
          commonTrap: 'Quên ngoặc quanh tổng 3 điểm thành diem1 + diem2 + diem3 / 3.',
        },
        {
          id: 'c-kdl-de25-l3',
          difficulty: 'Phản biện',
          question: 'Đề 25 · Xếp loại điểm (Lệnh 3): Kiểm tra hợp lệ [0..10] và xếp loại Giỏi/Khá/Trung bình/Yếu; nêu lưu ý thứ tự nhánh if.',
          modelAnswerOutline: [
            'Kiểm tra đủ 6 điều kiện: diem1 < 0 || diem1 > 10 || diem2 < 0 || diem2 > 10 || diem3 < 0 || diem3 > 10.',
            'Xếp loại giảm dần: >= 8 Giỏi; >= 6.5 Khá; >= 5 Trung bình; còn lại Yếu.',
            'Bắt buộc kiểm tra ngưỡng cao nhất trước; nếu kiểm tra >= 5 trước thì điểm Giỏi cũng dừng ngay ở nhánh Trung bình.',
          ],
          mandatoryKeywords: ['6 điều kiện [0..10]', '>= 8', '>= 6.5', '>= 5', 'kiểm tra ngưỡng cao trước'],
          commonTrap: 'Đặt nhánh diemTB >= 5 lên trước hoặc thiếu điều kiện > 10.',
        },
        {
          id: 'c-kdl-de26-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 26 · Tính tuổi (Lệnh 1): Nhập năm sinh và năm hiện tại (kiểu int) rồi in lại.',
          modelAnswerOutline: [
            'Khai báo int namSinh, namHienTai;.',
            'Nhập bằng scanf("%d", ...) và xuất kiểm tra.',
          ],
          mandatoryKeywords: ['int namSinh, namHienTai', 'scanf("%d"'],
          commonTrap: 'Thiếu & trước tên biến trong scanf.',
        },
        {
          id: 'c-kdl-de26-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 26 · Tính tuổi (Lệnh 2): Tính và in ra tuổi theo công thức namHienTai - namSinh.',
          modelAnswerOutline: [
            'Tính tuoi = namHienTai - namSinh; và in %d.',
            'Lưu ý đây là tuổi tính gần đúng theo năm (chưa xét tháng/ngày sinh).',
          ],
          mandatoryKeywords: ['namHienTai - namSinh', 'công thức gần đúng'],
          commonTrap: 'Trừ ngược thành namSinh - namHienTai gây ra tuổi âm.',
        },
        {
          id: 'c-kdl-de26-l3',
          difficulty: 'Phản biện',
          question: 'Đề 26 · Tính tuổi (Lệnh 3): Kiểm tra năm sinh hợp lệ (1900 <= namSinh <= namHienTai) và bắt nhập lại bằng vòng lặp.',
          modelAnswerOutline: [
            'Nhập namHienTai trước, sau đó dùng do { ... scanf("%d", &namSinh); if (namSinh < 1900 || namSinh > namHienTai) printf("Loi..."); } while (namSinh < 1900 || namSinh > namHienTai);.',
            'Dùng do...while vì cần nhập ít nhất 1 lần trước khi kiểm tra điều kiện dừng (input validation loop).',
          ],
          mandatoryKeywords: ['do { ... } while', 'namSinh < 1900 || namSinh > namHienTai', 'input validation loop'],
          commonTrap: 'Dùng toán tử && thay vì || trong điều kiện sai, hoặc quên dấu ; cuối do...while.',
        },
      ],
      trapWarnings: [
        {
          mistake: 'Dùng %d khi in sizeof() hoặc UINT_MAX (Đề 21)',
          howToAvoid:
            'sizeof trả về size_t nên luôn dùng %lu; UINT_MAX là số không dấu nên phải dùng %u.',
        },
        {
          mistake: 'Nghĩ ép kiểu (int)(-3.7) ra -4 giống floor() (Đề 19)',
          howToAvoid:
            'Nhớ quy tắc truncation toward zero: C chỉ cắt bỏ phần thập phân về phía số 0, nên (int)(-3.7) = -3.',
        },
        {
          mistake: 'Khai báo float cho biến nhận kết quả sqrt() hoặc quên xử lý n == 0 khi đổi nhị phân (Đề 15, 18, 22)',
          howToAvoid:
            'Luôn dùng double cho sqrt(), kiểm tra đủ 3 bất đẳng thức tam giác và viết nhánh riêng if (n == 0) trước vòng while (n > 0).',
        },
        {
          mistake: 'Đặt ngược thứ tự ngưỡng trong chuỗi if...else if hoặc dùng && thay || khi kiểm tra năm sinh sai (Đề 25, 26)',
          howToAvoid:
            'Xếp loại luôn kiểm tra ngưỡng cao (>= 8) trước rồi giảm dần; kiểm tra ngoài đoạn [a, b] phải viết x < a || x > b.',
        },
      ],
      deliveryTips: [
        'Tự gõ tay và biên dịch thử từng chương trình (nhớ cờ -lm trên Linux khi dùng <math.h>) để ghi nhớ cú pháp lâu bền.',
        'Luyện thuyết trình Lệnh 3 thành câu hoàn chỉnh: hàm sqrt(double), truncation toward zero, hệ bù 2 lật bit dấu, lookup table 0123456789ABCDEF và representation error.',
        'Gắn kết 4 mẫu hình lý thuyết chung (kiểm tra input, chống tràn số, double cho toán học, thận trọng sai số số thực) để tự tin giải cả những đề biến thể mới.',
        'Ôn song song Câu 1 lý thuyết Chủ đề 2 (Đề 8–14) để liên kết ngay kiến thức kích thước byte và ép kiểu khi giám khảo hỏi sâu.',
      ],
    },
  }),
  attachCExerciseCode({
    id: 'c-programming-kdl-bt-part3',
    courseName: 'Lập trình ngôn ngữ C',
    sessionTitle: 'BT · Kiểu dữ liệu — Phần 3 (Câu 2 · 10 đề · 8đ)',
    lecturerName: 'Khoa Kỹ thuật và Công nghệ',
    createdAt: '2026-12-18T06:00:00.000Z',
    updatedAt: '2026-12-18T06:00:00.000Z',
    slideCount: 32,
    durationLabel: '26:59',
    rawTranscript:
      '00:00–01:55 (Giới thiệu Phần 3 — Hoàn thiện 30/30 Đề Kiểu dữ liệu): Phần 3 tổng hợp 10 đề cuối của chuyên đề Kiểu dữ liệu (Câu 2 · 8 điểm): Đề 27, 29, 30, 31, 33, 34, 35, 36, 38, 39. Mỗi đề gồm 3 lệnh liên hoàn: Lệnh 1 (2đ — Hiểu), Lệnh 2 (3đ — Vận dụng), Lệnh 3 (3đ — Vận dụng cao + giải thích lý thuyết). Trọng tâm Phần 3: số phức, quy đổi đơn vị độ dài, lãi kép nâng cao tìm số năm, thống kê ký tự với khoảng trắng trước %c, khảo sát limits.h & bù 2 của -1, tự làm tròn vs round(), hình hộp chữ nhật, quy đổi 3 thang nhiệt độ C-F-K, tiền thưởng doanh số lớn & tràn int, và sai số tích lũy float vs double + so sánh epsilon.\n\n' +
      '01:56–04:18 (Đề 27 — Số phức): Lệnh 1: float a1, b1, a2, b2; nhập bằng scanf("%f %f", ...), in %.2f + %.2fi. Lệnh 2: tongThuc = a1 + a2; tongAo = b1 + b2;. Lệnh 3: tichThuc = a1 * a2 - b1 * b2; tichAo = a1 * b2 + a2 * b1; — giải thích dấu trừ ở phần thực là do tính chất i^2 = -1.\n\n' +
      '04:19–06:45 (Đề 29 — Đổi mét sang feet, inch): Lệnh 1: double soMet; nhập %lf, in %.2f. Lệnh 2: soFeet = soMet * 3.28084; soInch = soMet * 39.3701;. Lệnh 3: char donVi; dùng scanf(" %c", &donVi); (có khoảng trắng trước %c để nuốt phím Enter còn trong bộ đệm), rẽ nhánh f/i/c và báo lỗi nếu nhập ký tự khác.\n\n' +
      '06:46–09:30 (Đề 30 — Lãi kép nâng cao): Lệnh 1: double soTienGoc; float laiSuat; int soNam;. Lệnh 2: lặp for i = 1..soNam cộng dồn soTienTichLuy = soTienTichLuy + soTienTichLuy * laiSuat / 100.0; và in từng năm. Lệnh 3: nhập mucTieu, kiểm tra soTienGoc > 0 && laiSuat > 0 để tránh lặp vô tận, dùng while (soTienTichLuy < mucTieu) đếm số năm tối thiểu.\n\n' +
      '09:31–12:05 (Đề 31 — Thống kê 10 ký tự): Lệnh 1: vòng for 10 lần đọc scanf(" %c", &c); in ký tự và mã ASCII (%d). Lệnh 2: đếm chữ cái (A..Z, a..z) và chữ số (0..9). Lệnh 3: thêm nhánh else đếm ký tự đặc biệt và in bảng tổng hợp đủ 10 ký tự.\n\n' +
      '12:06–14:40 (Đề 33 — Giới hạn số nguyên có dấu & không dấu): Lệnh 1: khai báo int, unsigned int, long, unsigned long và in sizeof(...) bằng %lu. Lệnh 2: #include <limits.h>, in INT_MAX, UINT_MAX (%u), LONG_MAX (%ld), ULONG_MAX (%lu), giải thích UINT_MAX gấp đôi INT_MAX vì int mất 1 bit làm bit dấu. Lệnh 3: int soInt = -1; unsigned int soUInt = -1; — trong hệ bù 2, -1 toàn bit 1 nên in %u ra UINT_MAX.\n\n' +
      '14:41–17:12 (Đề 34 — Tự làm tròn số thực vs round()): Lệnh 1: double x; int phanNguyen = (int)x; (chỉ cắt phần thập phân). Lệnh 2: if (x >= 0) (int)(x + 0.5) else (int)(x - 0.5). Lệnh 3: #include <math.h>, đối chiếu với round(2.5) = 3 và round(-2.5) = -3 (quy tắc làm tròn nửa ra xa số 0, khác banker\'s rounding).\n\n' +
      '17:13–19:35 (Đề 35 — Hình hộp chữ nhật): Lệnh 1: float dai, rong, cao;. Lệnh 2: dienTich = 2 * (dai * rong + dai * cao + rong * cao); theTich = dai * rong * cao;. Lệnh 3: dùng do...while (dai <= 0 || rong <= 0 || cao <= 0) để bắt nhập lại khi có ít nhất 1 cạnh <= 0.\n\n' +
      '19:36–22:15 (Đề 36 — Quy đổi nhiệt độ C ↔ F ↔ K): Lệnh 1: double doK; kiểm tra doK < 0 (không tồn tại nhiệt độ dưới 0 tuyệt đối Kelvin). Lệnh 2: doC = doK - 273.15; doF = doC * 9.0 / 5.0 + 32.0;. Lệnh 3: nhập giá trị kèm đơn vị (C/F/K), quy đổi cả 2 thang còn lại, xử lý lỗi đơn vị lạ và lỗi dưới 0 K.\n\n' +
      '22:16–24:35 (Đề 38 — Tiền thưởng kinh doanh & tràn int): Lệnh 1: unsigned long doanhSo; (%lu). Lệnh 2: < 50 triệu thưởng 0; 50–100 triệu thưởng 2%; > 100 triệu thưởng 3%, dùng double tienThuong (%.0f). Lệnh 3: giải thích vì sao doanh số 3 tỷ vượt INT_MAX (~2,14 tỷ) sẽ tràn sang số âm nếu dùng int.\n\n' +
      '24:36–26:59 (Đề 39 — Độ chính xác float vs double & so sánh epsilon): Lệnh 1: 1.0f/3 vs 1.0/3 in %.10f. Lệnh 2: cộng dồn 10 lần 0.1f và 0.1 so sánh với 1.0000000000. Lệnh 3: giải thích sai số biểu diễn nhị phân của 0.1 và dùng fabs(tongDouble - 1.0) < 1e-9 thay cho phép ==.',
    summary:
      'Trọn bộ Bài tập vấn đáp Lập trình ngôn ngữ C — Chủ đề Kiểu dữ liệu (Phần 3, 26:59): 10 đề cuối hoàn thành 30/30 Đề Kiểu dữ liệu (Đề 27, 29, 30, 31, 33, 34, 35, 36, 38, 39 — 8 điểm/đề) theo cấu trúc 3 lệnh (2đ – 3đ – 3đ), kèm 30 chương trình C mẫu biên dịch chuẩn.',
    slideNotes: [
      {
        slideNumber: 'Slide 01',
        title: 'Tổng quan Phần 3 · Hoàn thiện 30/30 Đề Kiểu dữ liệu',
        keyPoints: [
          '10 đề cuối trong Phần 3: Đề 27, 29, 30, 31, 33, 34, 35, 36, 38, 39 (nối tiếp Phần 1 & 2 → đủ 30/30 đề Kiểu dữ liệu).',
          'Mỗi đề 8 điểm chia 3 lệnh tăng tiến: Lệnh 1 (2đ — Hiểu), Lệnh 2 (3đ — Vận dụng), Lệnh 3 (3đ — Vận dụng cao + biện luận).',
          'Trọng tâm Phần 3: buffer khi đọc char (" %c"), bù 2 với số -1, tự làm tròn vs round(), tràn INT_MAX với doanh số tỷ đồng và so sánh số thực theo epsilon 1e-9.',
        ],
        formulasOrTerms: ['Đề 27–39 (10 đề)', '30/30 đề Kiểu dữ liệu', 'Lệnh 1 (2đ) → 2 (3đ) → 3 (3đ)'],
        lecturerAddition:
          'Sau Phần 3, bạn đã nắm toàn bộ 30 đề bài tập Kiểu dữ liệu — chiếm khoảng 3/4 ngân hàng đề thi vấn đáp Câu 2.',
      },
      {
        slideNumber: 'Đề 27 · Lệnh 1',
        title: 'Số phức: Khai báo & nhập hai số phức z1, z2 (2đ)',
        keyPoints: [
          'Khai báo 4 biến float a1, b1, a2, b2; đại diện phần thực và phần ảo của z1, z2.',
          'Nhập theo cặp scanf("%f %f", &a1, &b1); và xuất dạng %.2f + %.2fi.',
        ],
        formulasOrTerms: ['float a1, b1, a2, b2;', '%.2f + %.2fi'],
        lecturerAddition:
          'Chưa dùng struct ở chuyên đề Kiểu dữ liệu cơ bản — khai báo 4 biến float rời là đúng trọng tâm đề.',
      },
      {
        slideNumber: 'Đề 27 · Lệnh 2',
        title: 'Số phức: Tính tổng hai số phức z1 + z2 (3đ)',
        keyPoints: [
          'Phần thực của tổng: tongThuc = a1 + a2;.',
          'Phần ảo của tổng: tongAo = b1 + b2;.',
          'Xuất kết quả theo định dạng %.2f + %.2fi.',
        ],
        formulasOrTerms: ['tongThuc = a1 + a2', 'tongAo = b1 + b2'],
        lecturerAddition:
          'Cộng số phức thực chất là cộng riêng từng thành phần thực và ảo tương ứng.',
      },
      {
        slideNumber: 'Đề 27 · Lệnh 3',
        title: 'Số phức: Tính tích z1 * z2 & giải thích dấu trừ từ i² = -1 (3đ)',
        keyPoints: [
          'Khai triển (a1 + b1·i)(a2 + b2·i) = (a1·a2 - b1·b2) + (a1·b2 + a2·b1)·i.',
          'tichThuc = a1 * a2 - b1 * b2; (dấu trừ xuất hiện vì b1·b2·i² = -b1·b2 do i² = -1).',
          'tichAo = a1 * b2 + a2 * b1;.',
        ],
        formulasOrTerms: ['tichThuc = a1*a2 - b1*b2', 'tichAo = a1*b2 + a2*b1', 'i² = -1'],
        lecturerAddition:
          'Nếu thầy cô hỏi vì sao công thức phần thực lại mang dấu trừ thay vì dấu cộng, hãy nói thẳng do i² = -1.',
      },
      {
        slideNumber: 'Đề 29 · Lệnh 1',
        title: 'Đổi đơn vị mét: Khai báo & nhập double soMet (2đ)',
        keyPoints: [
          'Khai báo double soMet; để giữ độ chính xác cao khi nhân hệ số thập phân nhiều chữ số.',
          'Nhập bằng scanf("%lf", &soMet); và in kiểm tra %.2f.',
        ],
        formulasOrTerms: ['double soMet;', 'scanf("%lf", &soMet)'],
        lecturerAddition:
          'Dùng double ngay từ Lệnh 1 giúp không mất độ chính xác khi quy đổi sang feet và inch ở Lệnh 2.',
      },
      {
        slideNumber: 'Đề 29 · Lệnh 2',
        title: 'Đổi đơn vị mét: Quy đổi sang feet và inch (3đ)',
        keyPoints: [
          'soFeet = soMet * 3.28084; (1 mét ≈ 3,28084 feet).',
          'soInch = soMet * 39.3701; (1 mét ≈ 39,3701 inch).',
          'Xuất cả hai giá trị với định dạng %.2f.',
        ],
        formulasOrTerms: ['soFeet = soMet * 3.28084', 'soInch = soMet * 39.3701'],
        lecturerAddition:
          'Lưu ý dùng hằng số nhân thập phân trực tiếp theo đúng quy ước bài toán.',
      },
      {
        slideNumber: 'Đề 29 · Lệnh 3',
        title: 'Đổi đơn vị mét: Chọn chế độ (f/i/c) & xử lý " %c" (3đ)',
        keyPoints: [
          'Đọc ký tự lựa chọn bằng scanf(" %c", &donVi); — bắt buộc có khoảng trắng trước %c để bỏ qua ký tự Enter (\\n) còn sót trong bộ đệm nhập.',
          'Rẽ nhánh: f/F in feet, i/I in inch, c/C in cả hai, trường hợp còn lại báo "Lua chon khong hop le!".',
        ],
        formulasOrTerms: ['scanf(" %c", &donVi)', 'Bộ đệm bàn phím (\\n)', 'f / i / c'],
        lecturerAddition:
          'Đây là bẫy thực hành số 1 khi đọc char sau khi nhập số: thiếu khoảng trắng trước %c sẽ bị trôi lệnh nhập ngay.',
      },
      {
        slideNumber: 'Đề 30 · Lệnh 1',
        title: 'Lãi kép nâng cao: Nhập tiền gốc, lãi suất & số năm (2đ)',
        keyPoints: [
          'Khai báo double soTienGoc; (%lf), float laiSuat; (%f), int soNam; (%d).',
          'Lãi suất nhập theo phần trăm/năm (ví dụ 6.5 nghĩa là 6,5%/năm).',
        ],
        formulasOrTerms: ['double soTienGoc (%lf)', 'float laiSuat (%f)', 'int soNam (%d)'],
        lecturerAddition:
          'Phối hợp 3 kiểu dữ liệu khác nhau trong cùng một bài toán thực tế.',
      },
      {
        slideNumber: 'Đề 30 · Lệnh 2',
        title: 'Lãi kép nâng cao: Tính tiền tích lũy từng năm bằng vòng for (3đ)',
        keyPoints: [
          'Khởi tạo soTienTichLuy = soTienGoc;.',
          'Trong vòng lặp for (i = 1; i <= soNam; i++): soTienTichLuy += soTienTichLuy * laiSuat / 100.0;.',
          'In số dư sau mỗi năm với %.2f để theo dõi tăng trưởng lãi kép.',
        ],
        formulasOrTerms: ['soTienTichLuy += soTienTichLuy * laiSuat / 100.0', 'for (1..soNam)'],
        lecturerAddition:
          'Nhắc rõ phải chia cho 100.0 để đổi phần trăm lãi suất sang hệ số thập phân.',
      },
      {
        slideNumber: 'Đề 30 · Lệnh 3',
        title: 'Lãi kép nâng cao: Tìm số năm đạt mục tiêu bằng while (3đ)',
        keyPoints: [
          'Kiểm tra điều kiện biên trước vòng lặp: if (soTienGoc <= 0 || laiSuat <= 0 || mucTieu <= 0) return 1; để tránh lặp vô tận.',
          'Khởi tạo soNam = 0; dùng while (soTienTichLuy < mucTieu) cộng dồn lãi và tăng soNam++.',
        ],
        formulasOrTerms: ['while (soTienTichLuy < mucTieu)', 'Chống lặp vô tận (laiSuat <= 0)'],
        lecturerAddition:
          'Nếu gốc <= 0 hoặc lãi suất <= 0 mà vẫn chạy while (soTienTichLuy < mucTieu) thì chương trình sẽ treo vô hạn.',
      },
      {
        slideNumber: 'Đề 31 · Lệnh 1',
        title: 'Thống kê 10 ký tự: Nhập lần lượt 10 ký tự & in mã ASCII (2đ)',
        keyPoints: [
          'Dùng vòng for chạy 10 lần đọc từng ký tự bằng scanf(" %c", &c);.',
          'In đồng thời ký tự (%c) và mã ASCII (%d) của từng ký tự.',
        ],
        formulasOrTerms: ['for (i = 0; i < 10; i++)', 'scanf(" %c", &c)', '%c & %d'],
        lecturerAddition:
          'Khoảng trắng trong " %c" giúp bỏ qua khoảng trắng hoặc phím Enter giữa các lần nhập.',
      },
      {
        slideNumber: 'Đề 31 · Lệnh 2',
        title: 'Thống kê 10 ký tự: Đếm chữ cái và chữ số (3đ)',
        keyPoints: [
          'Chữ cái: (c >= \'A\' && c <= \'Z\') || (c >= \'a\' && c <= \'z\') → demChuCai++.',
          'Chữ số: else if (c >= \'0\' && c <= \'9\') → demChuSo++.',
        ],
        formulasOrTerms: ["'A'..'Z' || 'a'..'z'", "'0'..'9'", 'demChuCai, demChuSo'],
        lecturerAddition:
          'Không cần gọi <ctype.h> vẫn kiểm tra chuẩn xác bằng so sánh khoảng ký tự trong bảng ASCII.',
      },
      {
        slideNumber: 'Đề 31 · Lệnh 3',
        title: 'Thống kê 10 ký tự: Đếm ký tự đặc biệt & in bảng tổng hợp (3đ)',
        keyPoints: [
          'Nhánh else cuối cùng tăng biến demDacBiet++ cho mọi ký tự không phải chữ cái hay chữ số.',
          'In bảng thống kê 3 nhóm và kiểm chứng tổng demChuCai + demChuSo + demDacBiet == 10.',
        ],
        formulasOrTerms: ['else demDacBiet++', 'Tổng = 10 ký tự'],
        lecturerAddition:
          'Nhờ 3 nhánh phủ kín tập ASCII (if - else if - else) nên tổng 3 bộ đếm luôn khớp đúng 10.',
      },
      {
        slideNumber: 'Đề 33 · Lệnh 1',
        title: 'Giới hạn số nguyên: So sánh sizeof có dấu & không dấu (2đ)',
        keyPoints: [
          'Khai báo int, unsigned int, long, unsigned long và in sizeof từng kiểu bằng đặc tả %lu.',
          'Nhận xét: kiểu có dấu và kiểu không dấu tương ứng chiếm cùng một số byte trong bộ nhớ.',
        ],
        formulasOrTerms: ['sizeof(int) == sizeof(unsigned int)', '%lu (unsigned long)'],
        lecturerAddition:
          'Kiểu signed và unsigned chỉ khác nhau ở cách diễn giải bit cao nhất, không khác nhau về dung lượng byte.',
      },
      {
        slideNumber: 'Đề 33 · Lệnh 2',
        title: 'Giới hạn số nguyên: <limits.h> & lý do UINT_MAX ≈ 2 × INT_MAX (3đ)',
        keyPoints: [
          '#include <limits.h> để in INT_MIN, INT_MAX (%d), UINT_MAX (%u), LONG_MAX (%ld), ULONG_MAX (%lu).',
          'Giải thích: int 32-bit dành 1 bit dấu (chỉ còn 31 bit giá trị: 2³¹ - 1), còn unsigned int dùng trọn 32 bit cho giá trị (2³² - 1) nên UINT_MAX gấp đôi INT_MAX.',
        ],
        formulasOrTerms: ['<limits.h>', 'INT_MAX (%d) vs UINT_MAX (%u)', '31 bit vs 32 bit giá trị'],
        lecturerAddition:
          'Chú ý in UINT_MAX phải dùng %u và ULONG_MAX phải dùng %lu, dùng %d sẽ bị tràn âm ngay khi in.',
      },
      {
        slideNumber: 'Đề 33 · Lệnh 3',
        title: 'Giới hạn số nguyên: Gán -1 cho unsigned int & hệ bù 2 (3đ)',
        keyPoints: [
          'Khai báo int soInt = -1; và unsigned int soUInt = -1;.',
          'Trong biểu diễn bù 2, số -1 có tất cả các bit đều bằng 1 (0xFFFFFFFF trên 32-bit).',
          'Khi in soUInt bằng %u, máy tính diễn giải dãy toàn bit 1 đó thành số dương lớn nhất UINT_MAX (4294967295).',
        ],
        formulasOrTerms: ['Hệ bù 2 (two\'s complement)', '-1 → toàn bit 1', 'unsigned int(-1) == UINT_MAX'],
        lecturerAddition:
          'Đây là ví dụ kinh điển chứng minh cùng một dãy bit trong RAM nhưng kiểu dữ liệu khác nhau sẽ cho ra giá trị hoàn toàn khác nhau.',
      },
      {
        slideNumber: 'Đề 34 · Lệnh 1',
        title: 'Làm tròn số thực: Ép kiểu (int)x cắt bỏ phần thập phân (2đ)',
        keyPoints: [
          'Nhập double x; (%lf) và ép kiểu phanNguyen = (int)x;.',
          'Nhấn mạnh (int)x chỉ cắt bỏ phần thập phân về phía 0, hoàn toàn không làm tròn.',
        ],
        formulasOrTerms: ['phanNguyen = (int)x', 'Truncation toward zero'],
        lecturerAddition:
          'Ví dụ 3.9 khi ép (int) chỉ ra 3 chứ không phải 4.',
      },
      {
        slideNumber: 'Đề 34 · Lệnh 2',
        title: 'Làm tròn số thực: Tự viết công thức làm tròn (+0.5 / -0.5) (3đ)',
        keyPoints: [
          'Với số không âm (x >= 0): lamTron = (int)(x + 0.5);.',
          'Với số âm (x < 0): lamTron = (int)(x - 0.5); (nếu cộng +0.5 cho -2.7 sẽ thành -2.2 → cắt thành -2 là sai!).',
        ],
        formulasOrTerms: ['x >= 0: (int)(x + 0.5)', 'x < 0: (int)(x - 0.5)'],
        lecturerAddition:
          'Bắt buộc tách 2 nhánh dấu >= 0 và < 0; đây là điểm phân loại sinh viên có thử test với số âm hay không.',
      },
      {
        slideNumber: 'Đề 34 · Lệnh 3',
        title: 'Làm tròn số thực: Đối chiếu tự viết với hàm round() ở 2.5 và -2.5 (3đ)',
        keyPoints: [
          'Dùng #include <math.h> và hàm round(x) (trả về double, in %.0f).',
          'Với 2.5 → cả hai đều ra 3; với -2.5 → cả hai đều ra -3.',
          'Cả công thức tự viết và round() đều tuân theo quy tắc làm tròn nửa ra xa số 0 (round half away from zero), khác với banker\'s rounding (làm tròn về số chẵn).',
        ],
        formulasOrTerms: ['round(x) trong <math.h>', '2.5 → 3 | -2.5 → -3', 'Round half away from zero'],
        lecturerAddition:
          'Phân biệt được round half away from zero với banker\'s rounding (rint/round to even) sẽ ghi điểm tuyệt đối.',
      },
      {
        slideNumber: 'Đề 35 · Lệnh 1',
        title: 'Hình hộp chữ nhật: Khai báo & nhập dài, rộng, cao (2đ)',
        keyPoints: [
          'Khai báo 3 biến float dai, rong, cao;.',
          'Nhập bằng scanf("%f %f %f", ...) và in kiểm tra %.2f.',
        ],
        formulasOrTerms: ['float dai, rong, cao;', '%.2f'],
        lecturerAddition:
          'Đặt tên biến rõ nghĩa bằng tiếng Việt không dấu để đọc code dễ hiểu khi bảo vệ.',
      },
      {
        slideNumber: 'Đề 35 · Lệnh 2',
        title: 'Hình hộp chữ nhật: Diện tích toàn phần & thể tích (3đ)',
        keyPoints: [
          'Diện tích toàn phần: dienTich = 2 * (dai * rong + dai * cao + rong * cao);.',
          'Thể tích: theTich = dai * rong * cao;.',
          'In kết quả bằng %.2f.',
        ],
        formulasOrTerms: ['S_tp = 2*(ab + ac + bc)', 'V = a*b*c'],
        lecturerAddition:
          'Nhớ có dấu ngoặc và nhân 2 cho tổng diện tích 3 cặp mặt đối diện.',
      },
      {
        slideNumber: 'Đề 35 · Lệnh 3',
        title: 'Hình hộp chữ nhật: Kiểm tra dương > 0 bằng do...while (3đ)',
        keyPoints: [
          'Bọc phần nhập trong vòng do { ... } while (dai <= 0 || rong <= 0 || cao <= 0);.',
          'Dùng toán tử || (HOẶC) vì chỉ cần ít nhất 1 trong 3 kích thước <= 0 là phải báo lỗi và nhập lại.',
        ],
        formulasOrTerms: ['do...while', 'dai <= 0 || rong <= 0 || cao <= 0'],
        lecturerAddition:
          'Cẩn thận không viết nhầm thành && — nếu viết && thì chỉ bắt nhập lại khi cả 3 cạnh cùng âm/0.',
      },
      {
        slideNumber: 'Đề 36 · Lệnh 1',
        title: 'Quy đổi nhiệt độ C-F-K: Nhập độ Kelvin & chặn < 0 K (2đ)',
        keyPoints: [
          'Khai báo double doK; và nhập bằng %lf.',
          'Kiểm tra ngay điều kiện vật lý: if (doK < 0) thì báo lỗi không có nhiệt độ âm tuyệt đối theo thang Kelvin.',
        ],
        formulasOrTerms: ['double doK;', 'doK < 0 (không độ tuyệt đối)'],
        lecturerAddition:
          '0 K là độ không tuyệt đối (-273,15°C), nên nhiệt độ Kelvin không bao giờ âm.',
      },
      {
        slideNumber: 'Đề 36 · Lệnh 2',
        title: 'Quy đổi nhiệt độ C-F-K: Đổi từ Kelvin sang Celsius & Fahrenheit (3đ)',
        keyPoints: [
          'doC = doK - 273.15;.',
          'doF = doC * 9.0 / 5.0 + 32.0; (bắt buộc viết 9.0 / 5.0 để tránh chia nguyên 9 / 5 = 1).',
        ],
        formulasOrTerms: ['doC = doK - 273.15', 'doF = doC * 9.0 / 5.0 + 32.0'],
        lecturerAddition:
          'Nếu viết 9 / 5 thì C chia nguyên ra 1 khiến công thức đổi sang độ F bị sai hoàn toàn.',
      },
      {
        slideNumber: 'Đề 36 · Lệnh 3',
        title: 'Quy đổi nhiệt độ C-F-K: Chọn đơn vị nhập (C/F/K) & đổi cả 2 thang còn lại (3đ)',
        keyPoints: [
          'Đọc giaTri (%lf) và donVi (" %c").',
          'Từ bất kỳ thang C, F hoặc K đều quy đổi sang đủ cả 3 giá trị doC, doF, doK (với F: doC = (doF - 32.0) * 5.0 / 9.0).',
          'Kiểm tra cả đơn vị không hợp lệ lẫn nhiệt độ sau quy đổi có nhỏ hơn 0 K hay không.',
        ],
        formulasOrTerms: ['5.0 / 9.0', 'C / F / K', 'Kiểm tra doK < 0 chung'],
        lecturerAddition:
          'Quy về kiểm tra doK < 0 sau khi tính ở cả 3 nhánh giúp chặn được cả nhiệt độ âm tuyệt đối khi người dùng nhập theo độ C (< -273.15) hay độ F.',
      },
      {
        slideNumber: 'Đề 38 · Lệnh 1',
        title: 'Tiền thưởng kinh doanh: Nhập doanh số kiểu unsigned long (2đ)',
        keyPoints: [
          'Khai báo unsigned long doanhSo; vì doanh số bán hàng luôn >= 0 và có thể lên tới vài tỷ đồng.',
          'Nhập và xuất đúng đặc tả %lu.',
        ],
        formulasOrTerms: ['unsigned long doanhSo;', 'scanf("%lu", &doanhSo)'],
        lecturerAddition:
          'Nếu dùng int mà nhập doanh số 3 tỷ đồng sẽ bị tràn số ngay tại bước nhập.',
      },
      {
        slideNumber: 'Đề 38 · Lệnh 2',
        title: 'Tiền thưởng kinh doanh: Tính thưởng theo 3 bậc (3đ)',
        keyPoints: [
          'Dưới 50 triệu (< 50000000UL): thưởng = 0.',
          'Từ 50 triệu đến 100 triệu (<= 100000000UL): thưởng = doanhSo * 0.02 (2%).',
          'Trên 100 triệu: thưởng = doanhSo * 0.03 (3%); lưu bằng double tienThuong và in %.0f.',
        ],
        formulasOrTerms: ['0% / 2% / 3%', 'double tienThuong', '%.0f VND'],
        lecturerAddition:
          'Ghi hậu tố UL cho các mốc 50 triệu, 100 triệu giúp so sánh cùng kiểu unsigned long sạch sẽ.',
      },
      {
        slideNumber: 'Đề 38 · Lệnh 3',
        title: 'Tiền thưởng kinh doanh: Giải thích tràn INT_MAX với doanh số 3 tỷ (3đ)',
        keyPoints: [
          'Kiểu int có dấu (32-bit) chỉ biểu diễn tối đa INT_MAX = 2.147.483.647 (~2,14 tỷ).',
          'Doanh số thực tế như 3 tỷ đồng vượt quá INT_MAX, nếu dùng int sẽ bị tràn thành số âm gây sai nghiêm trọng tính toán tài chính.',
          'Kết hợp unsigned long cho doanh số và double khi nhân tỷ lệ phần trăm vừa chống tràn vừa giữ chính xác phần thập phân.',
        ],
        formulasOrTerms: ['INT_MAX ≈ 2,14 tỷ', 'Doanh số 3 tỷ > INT_MAX', 'unsigned long + double'],
        lecturerAddition:
          'Liên hệ trực tiếp con số INT_MAX ≈ 2,14 tỷ với bài toán tiền tệ thực tế là câu trả lời ghi điểm tối đa.',
      },
      {
        slideNumber: 'Đề 39 · Lệnh 1',
        title: 'Float vs Double: In 1/3 với %.10f để thấy giới hạn chữ số có nghĩa (2đ)',
        keyPoints: [
          'Khai báo float soFloat = 1.0f / 3; và double soDouble = 1.0 / 3;.',
          'In cả hai bằng %.10f: float chỉ đúng khoảng 6–7 chữ số đầu rồi sai lệch, còn double giữ đúng cả 10 chữ số thập phân.',
        ],
        formulasOrTerms: ['1.0f / 3 vs 1.0 / 3', '%.10f', '6–7 vs 15–16 chữ số'],
        lecturerAddition:
          'Nhớ viết 1.0f / 3 hoặc 1.0 / 3 chứ không viết 1 / 3 (vì 1 / 3 là phép chia nguyên bằng 0!).',
      },
      {
        slideNumber: 'Đề 39 · Lệnh 2',
        title: 'Float vs Double: Cộng dồn 10 lần 0.1 & quan sát sai số tích lũy (3đ)',
        keyPoints: [
          'Dùng vòng for 10 lần cộng 0.1f vào tongFloat và 0.1 vào tongDouble.',
          'In %.10f để thấy tongFloat lệch xa 1.0000000000 hơn so với tongDouble do sai số tích lũy qua từng bước cộng.',
        ],
        formulasOrTerms: ['10 × 0.1 ≠ 1.0 tuyệt đối', 'Sai số tích lũy (accumulated error)'],
        lecturerAddition:
          'Sai số tuy rất nhỏ trên mỗi phép cộng nhưng sẽ khuếch đại dần trong các vòng lặp lớn.',
      },
      {
        slideNumber: 'Đề 39 · Lệnh 3',
        title: 'Float vs Double: Vì sao 0.1 sai số nhị phân & cách so sánh bằng epsilon (3đ)',
        keyPoints: [
          'Giải thích: số thập phân 0.1 (= 1/10) không thể biểu diễn hữu hạn chính xác trong hệ nhị phân (tương tự 1/3 = 0,333... trong hệ thập phân).',
          'Do đó biểu thức tongDouble == 1.0 có thể trả về Sai.',
          'Cách chuẩn trong C: kiểm tra độ lệch tuyệt đối nhỏ hơn một ngưỡng sai số nhỏ (epsilon), ví dụ fabs(tongDouble - 1.0) < 1e-9.',
        ],
        formulasOrTerms: ['0.1 vô hạn tuần hoàn ở hệ nhị phân', 'Tránh == cho số thực', 'fabs(x - 1.0) < 1e-9'],
        lecturerAddition:
          'Đây là quy tắc vàng cuối cùng của chuyên đề Kiểu dữ liệu: không bao giờ so sánh bằng (==) trực tiếp hai số thực.',
      },
      {
        slideNumber: 'Tổng kết',
        title: 'Tổng kết Phần 3 & Toàn bộ 30/30 Đề Kiểu dữ liệu',
        keyPoints: [
          'Đã hoàn tất trọn vẹn 30 đề bài tập Câu 2 (8đ/đề) thuộc chủ đề Kiểu dữ liệu qua 3 phần (Phần 1 + Phần 2 + Phần 3).',
          '4 mẫu hình lặp lại xuyên suốt 30 đề: (1) Kiểm tra input & đọc char an toàn với " %c"; (2) Chọn kiểu đủ lớn tránh tràn INT_MAX; (3) Dùng double cho toán học & tiền tệ lớn; (4) Hiểu bản chất bù 2, cắt cụt ép kiểu và sai số epsilon 1e-9.',
          'Khi thi vấn đáp: trình bày theo đúng thứ tự Lệnh 1 → Lệnh 2 → Lệnh 3 và tự tin giải thích "vì sao" ở từng dòng code.',
        ],
        formulasOrTerms: ['30/30 Đề hoàn tất', '" %c" buffer', 'INT_MAX / Bù 2', 'Epsilon < 1e-9'],
        lecturerAddition:
          'Chúc bạn ôn tập chắc tay toàn bộ 30 đề Kiểu dữ liệu — tự tin làm chủ Câu 2 (8 điểm) trong phòng thi vấn đáp!',
      },
    ],
    cleanedLectureNotes: [
      {
        sectionTitle: '0. Toàn cảnh Phần 3 — Hoàn thành 30/30 Đề Kiểu dữ liệu (Câu 2 · 8 điểm)',
        content:
          'Phần 3 khép lại toàn bộ 30 đề bài tập Câu 2 (8 điểm/đề) của chuyên đề Kiểu dữ liệu với 10 đề cuối: Đề 27, 29, 30, 31, 33, 34, 35, 36, 38 và 39. Mỗi đề vẫn giữ cấu trúc 3 lệnh tăng tiến từ Lệnh 1 (2đ — Hiểu: khai báo kiểu phù hợp, I/O đúng đặc tả), Lệnh 2 (3đ — Vận dụng: cài đặt công thức, rẽ nhánh, vòng lặp) đến Lệnh 3 (3đ — Vận dụng cao: xử lý biên, bẫy bộ đệm, giải thích bản chất biểu diễn số trong bộ nhớ).',
        emphasisNote:
          'Hoàn thành Phần 3 đồng nghĩa bạn đã phủ 100% mảng bài tập Kiểu dữ liệu — nhóm chiếm tỷ trọng lớn nhất trong ngân hàng đề thi vấn đáp Lập trình C.',
      },
      {
        sectionTitle: '1. Xử lý ký tự an toàn với " %c" & Thống kê ASCII (Đề 29, 31, 36)',
        content:
          'Khi đọc một ký tự char bằng scanf() ngay sau thao tác nhập số hoặc trong vòng lặp (như chọn đơn vị ở Đề 29, Đề 36 hoặc nhập 10 ký tự ở Đề 31), bộ đệm bàn phím thường còn sót ký tự xuống dòng (\\n) từ lần bấm Enter trước. Chỉ cần đặt một dấu cách trước đặc tả — viết scanf(" %c", &c); — C sẽ tự động bỏ qua mọi ký tự trắng/Enter dư thừa trước khi đọc ký tự mới. Đồng thời có thể phân loại trực tiếp chữ cái (\'A\'..\'Z\', \'a\'..\'z\'), chữ số (\'0\'..\'9\') và ký tự đặc biệt bằng phép so sánh trên bảng mã ASCII.',
        emphasisNote:
          'Thiếu dấu cách trong " %c" là nguyên nhân phổ biến nhất khiến sinh viên bị trôi lệnh nhập ký tự khi chạy demo trước giám khảo.',
      },
      {
        sectionTitle: '2. Số phức, Hình học, Lãi kép & Nhiệt độ (Đề 27, 30, 35, 36)',
        content:
          'Nhóm bài tính toán ứng dụng rèn kỹ năng chọn kiểu và kiểm soát điều kiện biên: Đề 27 tính tích hai số phức (a1·a2 - b1·b2) + (a1·b2 + a2·b1)i (nhấn mạnh dấu trừ do i² = -1); Đề 30 dùng vòng lặp while tìm số năm đạt mục tiêu lãi kép kèm chặn soTienGoc <= 0 || laiSuat <= 0 để không lặp vô tận; Đề 35 dùng do...while với toán tử || bắt nhập lại nếu có cạnh hình hộp <= 0; Đề 36 quy đổi giữa C, F, K và dùng 9.0 / 5.0 hoặc 5.0 / 9.0 để tránh chia nguyên, đồng thời chặn nhiệt độ dưới 0 K.',
        emphasisNote:
          'Luôn kiểm tra điều kiện chặn lặp vô tận (lãi suất <= 0) và phép chia thực (9.0 / 5.0) trước khi kết thúc bài.',
      },
      {
        sectionTitle: '3. Giới hạn kiểu nguyên, Hệ bù 2 & Tràn doanh số (Đề 33, 38)',
        content:
          'Đề 33 khảo sát <limits.h> cho thấy UINT_MAX (2³² - 1) xấp xỉ gấp đôi INT_MAX (2³¹ - 1) vì kiểu có dấu dành 1 bit cao nhất làm bit dấu. Khi gán int soInt = -1; và unsigned int soUInt = -1;, trong hệ bù 2 giá trị -1 gồm toàn bit 1 nên in %u sẽ ra chính UINT_MAX. Vận dụng thực tế ở Đề 38: doanh số 3 tỷ đồng vượt quá INT_MAX (~2,14 tỷ) nên phải khai báo unsigned long (%lu) cho doanh số và double cho tiền thưởng phần trăm để tránh tràn số âm.',
        emphasisNote:
          'Cùng một dãy toàn bit 1 trong bộ nhớ: đọc theo int là -1, đọc theo unsigned int là UINT_MAX — minh họa rõ ràng nhất cho ý nghĩa của kiểu dữ liệu.',
      },
      {
        sectionTitle: '4. Làm tròn số thực vs round() & So sánh bằng Epsilon (Đề 34, 39)',
        content:
          'Đề 34 chỉ ra phép ép kiểu (int)x chỉ cắt bỏ phần thập phân về phía 0; muốn tự làm tròn phải tách 2 nhánh: (int)(x + 0.5) khi x >= 0 và (int)(x - 0.5) khi x < 0, cho kết quả trùng với round() tại 2.5 (→ 3) và -2.5 (→ -3) theo quy tắc round half away from zero. Đề 39 chứng minh 0.1 trong hệ nhị phân là số vô hạn tuần hoàn gây sai số tích lũy khi cộng lặp (float sai nhiều hơn double), do đó không dùng toán tử == để so sánh số thực mà phải kiểm tra |x - y| < 1e-9 (fabs(tongDouble - 1.0) < 1e-9).',
        emphasisNote:
          'Quy tắc vàng của số thực dấu phẩy động: không bao giờ so sánh == trực tiếp mà luôn kiểm tra độ lệch tuyệt đối nhỏ hơn ngưỡng epsilon (1e-9).',
      },
    ],
    oralExamTips: {
      emphasizedPoints: [
        {
          topic: 'Bẫy bộ đệm khi nhập char: phải viết scanf(" %c", &c) (Đề 29, 31, 36)',
          whatLecturerSaid:
            'Khoảng trắng trước %c bảo scanf tự động bỏ qua dấu Enter (\\n) và khoảng trắng còn sót trong bộ đệm bàn phím sau lần nhập trước.',
          whyItMatters:
            'Đây là câu hỏi thực chiến kinh điển — nếu thiếu dấu cách, chương trình lướt qua bước nhập ký tự ngay lập tức.',
        },
        {
          topic: 'Hệ bù 2: vì sao unsigned int(-1) ra UINT_MAX (Đề 33)',
          whatLecturerSaid:
            'Số -1 trong biểu diễn bù 2 có tất cả các bit đều bằng 1; khi diễn giải không dấu (unsigned int), dãy bit đó chính là giá trị lớn nhất UINT_MAX ≈ 2 × INT_MAX.',
          whyItMatters:
            'Kiểm tra hiểu biết tận gốc về tổ chức bit dấu và biểu diễn số nguyên có dấu/không dấu.',
        },
        {
          topic: 'Tự làm tròn số âm & quy tắc round half away from zero (Đề 34)',
          whatLecturerSaid:
            'Số dương cộng 0.5 rồi ép (int), nhưng số âm phải trừ 0.5 rồi mới ép (int); cả hai và hàm round() đều làm tròn 2.5 thành 3 và -2.5 thành -3.',
          whyItMatters:
            'Sinh viên viết mỗi (int)(x + 0.5) sẽ sai ngay khi giám khảo thử test x = -2.7 hoặc x = -2.5.',
        },
        {
          topic: 'Tràn INT_MAX (~2,14 tỷ) khi tính doanh số 3 tỷ (Đề 38)',
          whatLecturerSaid:
            'INT_MAX chỉ khoảng 2,14 tỷ nên doanh số 3 tỷ sẽ tràn thành số âm nếu khai báo int; phải dùng unsigned long (%lu) cho doanh số và double cho tiền thưởng.',
          whyItMatters:
            'Gắn lý thuyết giới hạn kiểu dữ liệu với lỗi tài chính thực tế rất thuyết phục hội đồng.',
        },
        {
          topic: 'Không dùng == cho số thực — dùng epsilon fabs(x - 1.0) < 1e-9 (Đề 39)',
          whatLecturerSaid:
            'Số 0.1 không biểu diễn chính xác hữu hạn trong hệ nhị phân (như 1/3 trong hệ thập phân), nên cộng 10 lần 0.1 có thể không bằng tuyệt đối 1.0.',
          whyItMatters:
            'Là điểm chốt hạ phân biệt người hiểu bản chất IEEE-754 với người chỉ thuộc cú pháp.',
        },
      ],
      predictedQuestions: [
        {
          id: 'c-kdl-de27-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 27 · Số phức (Lệnh 1): Khai báo phần thực, phần ảo của 2 số phức z1, z2 (float) và in dạng a + bi.',
          modelAnswerOutline: [
            'Khai báo float a1, b1, a2, b2; và nhập bằng scanf("%f %f", ...).',
            'In mỗi số phức theo định dạng %.2f + %.2fi.',
          ],
          mandatoryKeywords: ['float a1, b1, a2, b2', '%.2f + %.2fi'],
          commonTrap: 'Dùng %d hoặc %lf cho biến float trong scanf.',
        },
        {
          id: 'c-kdl-de27-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 27 · Số phức (Lệnh 2): Tính và in tổng hai số phức z1 + z2.',
          modelAnswerOutline: [
            'Tính phần thực tongThuc = a1 + a2; và phần ảo tongAo = b1 + b2;.',
            'In kết quả dạng %.2f + %.2fi.',
          ],
          mandatoryKeywords: ['tongThuc = a1 + a2', 'tongAo = b1 + b2'],
          commonTrap: 'Cộng nhầm phần thực với phần ảo.',
        },
        {
          id: 'c-kdl-de27-l3',
          difficulty: 'Phản biện',
          question: 'Đề 27 · Số phức (Lệnh 3): Tính tích z1 * z2 và giải thích vì sao phần thực có dấu trừ.',
          modelAnswerOutline: [
            'tichThuc = a1 * a2 - b1 * b2; và tichAo = a1 * b2 + a2 * b1;.',
            'Khai triển (a1 + b1*i)(a2 + b2*i) tạo thành số hạng b1*b2*i^2; vì i^2 = -1 nên đổi thành -b1*b2 gộp vào phần thực.',
          ],
          mandatoryKeywords: ['a1*a2 - b1*b2', 'a1*b2 + a2*b1', 'i^2 = -1'],
          commonTrap: 'Viết nhầm dấu + thành a1*a2 + b1*b2 ở phần thực của tích.',
        },
        {
          id: 'c-kdl-de29-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 29 · Đổi đơn vị mét (Lệnh 1): Khai báo double soMet, nhập từ bàn phím và in kiểm tra.',
          modelAnswerOutline: [
            'Khai báo double soMet; và nhập bằng scanf("%lf", &soMet);.',
            'Xuất lại giá trị với %.2f.',
          ],
          mandatoryKeywords: ['double soMet', '%lf', '%.2f'],
          commonTrap: 'Dùng %f khi nhập biến double bằng scanf.',
        },
        {
          id: 'c-kdl-de29-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 29 · Đổi đơn vị mét (Lệnh 2): Quy đổi số mét sang feet (× 3.28084) và inch (× 39.3701).',
          modelAnswerOutline: [
            'Tính soFeet = soMet * 3.28084; và soInch = soMet * 39.3701;.',
            'In cả hai kết quả với %.2f.',
          ],
          mandatoryKeywords: ['3.28084', '39.3701', '%.2f'],
          commonTrap: 'Khai báo kết quả kiểu int làm mất hết phần thập phân.',
        },
        {
          id: 'c-kdl-de29-l3',
          difficulty: 'Phản biện',
          question: 'Đề 29 · Đổi đơn vị mét (Lệnh 3): Cho người dùng chọn đơn vị (f/i/c) bằng char và giải thích dấu cách trong scanf(" %c", &donVi).',
          modelAnswerOutline: [
            'Đọc char donVi; bằng scanf(" %c", &donVi); để dấu cách tự động bỏ qua ký tự Enter (\\n) còn dư trong bộ đệm.',
            'Dùng if...else if xử lý f/F (feet), i/I (inch), c/C (cả hai) và báo lỗi nếu nhập ký tự khác.',
          ],
          mandatoryKeywords: ['scanf(" %c"', 'bộ đệm bàn phím', 'Enter (\\n)', 'f / i / c'],
          commonTrap: 'Viết scanf("%c", &donVi) không có dấu cách nên chương trình đọc luôn phím Enter và nhảy sang nhánh lỗi.',
        },
        {
          id: 'c-kdl-de30-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 30 · Lãi kép nâng cao (Lệnh 1): Nhập tiền gốc (double), lãi suất %/năm (float) và số năm (int).',
          modelAnswerOutline: [
            'Khai báo đúng 3 kiểu: double soTienGoc, float laiSuat, int soNam.',
            'Nhập bằng các đặc tả tương ứng %lf, %f, %d.',
          ],
          mandatoryKeywords: ['double (%lf)', 'float (%f)', 'int (%d)'],
          commonTrap: 'Nhầm đặc tả giữa double và float khi dùng scanf.',
        },
        {
          id: 'c-kdl-de30-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 30 · Lãi kép nâng cao (Lệnh 2): Dùng vòng for tính và in tiền tích lũy sau từng năm.',
          modelAnswerOutline: [
            'Khởi tạo soTienTichLuy = soTienGoc;.',
            'Lặp for (i = 1; i <= soNam; i++) cập nhật soTienTichLuy += soTienTichLuy * laiSuat / 100.0; và in từng năm (%.2f).',
          ],
          mandatoryKeywords: ['for (1..soNam)', 'laiSuat / 100.0', '%.2f'],
          commonTrap: 'Quên chia 100.0 khiến tiền lãi tăng gấp 100 lần mỗi năm.',
        },
        {
          id: 'c-kdl-de30-l3',
          difficulty: 'Phản biện',
          question: 'Đề 30 · Lãi kép nâng cao (Lệnh 3): Nhập số tiền mục tiêu và dùng vòng while tìm số năm cần gửi; nêu điều kiện chặn lặp vô tận.',
          modelAnswerOutline: [
            'Kiểm tra trước if (soTienGoc <= 0 || laiSuat <= 0 || mucTieu <= 0) return 1; vì gốc hoặc lãi suất <= 0 sẽ làm vòng while chạy vô hạn.',
            'Khởi tạo soNam = 0; lặp while (soTienTichLuy < mucTieu) để cộng lãi từng năm và tăng soNam++.',
          ],
          mandatoryKeywords: ['while (soTienTichLuy < mucTieu)', 'soNam++', 'chặn laiSuat <= 0'],
          commonTrap: 'Không kiểm tra soTienGoc <= 0 || laiSuat <= 0 khiến vòng while bị treo vô tận.',
        },
        {
          id: 'c-kdl-de31-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 31 · Thống kê 10 ký tự (Lệnh 1): Nhập lần lượt 10 ký tự và in ký tự kèm mã ASCII.',
          modelAnswerOutline: [
            'Lặp for 10 lần dùng scanf(" %c", &c); để đọc từng ký tự sạch Enter.',
            'In bằng printf("Ky tu: %c | Ma ASCII: %d\\n", c, c);.',
          ],
          mandatoryKeywords: ['for 10 lần', 'scanf(" %c"', '%c và %d'],
          commonTrap: 'Thiếu khoảng trắng trước %c làm Enter bị tính thành một ký tự nhập.',
        },
        {
          id: 'c-kdl-de31-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 31 · Thống kê 10 ký tự (Lệnh 2): Đếm riêng số lượng chữ cái và chữ số trong 10 ký tự nhập vào.',
          modelAnswerOutline: [
            'Kiểm tra chữ cái: (c >= \'A\' && c <= \'Z\') || (c >= \'a\' && c <= \'z\').',
            'Kiểm tra chữ số: else if (c >= \'0\' && c <= \'9\').',
          ],
          mandatoryKeywords: ["'A'..'Z' || 'a'..'z'", "'0'..'9'", 'demChuCai, demChuSo'],
          commonTrap: 'Quên khởi tạo biến đếm về 0 trước vòng lặp.',
        },
        {
          id: 'c-kdl-de31-l3',
          difficulty: 'Phản biện',
          question: 'Đề 31 · Thống kê 10 ký tự (Lệnh 3): Đếm thêm ký tự đặc biệt và in bảng thống kê tổng đủ 10 ký tự.',
          modelAnswerOutline: [
            'Thêm nhánh else demDacBiet++; để hứng mọi ký tự còn lại ngoài chữ cái và chữ số.',
            'In bảng tổng hợp 3 loại và kiểm chứng tổng demChuCai + demChuSo + demDacBiet == 10.',
          ],
          mandatoryKeywords: ['else demDacBiet++', 'bảng thống kê', 'tổng = 10'],
          commonTrap: 'So sánh nhầm \'0\' với số 0 (mã ASCII 0 thay vì 48).',
        },
        {
          id: 'c-kdl-de33-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 33 · Giới hạn số nguyên (Lệnh 1): In kích thước byte của int, unsigned int, long, unsigned long bằng sizeof.',
          modelAnswerOutline: [
            'Khai báo đủ 4 biến tương ứng và dùng toán tử sizeof(...).',
            'In với đặc tả %lu (ép kiểu (unsigned long)sizeof(...) để chuẩn đa nền tảng).',
          ],
          mandatoryKeywords: ['sizeof()', '%lu', 'có dấu = không dấu về byte'],
          commonTrap: 'Dùng %d để in giá trị sizeof.',
        },
        {
          id: 'c-kdl-de33-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 33 · Giới hạn số nguyên (Lệnh 2): Dùng <limits.h> in INT_MAX, UINT_MAX, LONG_MAX, ULONG_MAX và giải thích tại sao UINT_MAX ≈ 2 × INT_MAX.',
          modelAnswerOutline: [
            'Include <limits.h>; in INT_MAX (%d), UINT_MAX (%u), LONG_MAX (%ld), ULONG_MAX (%lu).',
            'Kiểu int 32-bit mất 1 bit cao nhất làm bit dấu (chỉ còn 31 bit giá trị: 2^31 - 1), còn unsigned int dùng trọn 32 bit giá trị (2^32 - 1) nên lớn gấp đôi.',
          ],
          mandatoryKeywords: ['<limits.h>', 'UINT_MAX (%u)', '1 bit dấu (31 vs 32 bit)'],
          commonTrap: 'In UINT_MAX bằng %d khiến màn hình hiển thị -1.',
        },
        {
          id: 'c-kdl-de33-l3',
          difficulty: 'Phản biện',
          question: 'Đề 33 · Giới hạn số nguyên (Lệnh 3): Gán -1 cho int và unsigned int rồi giải thích kết quả in ra bằng hệ bù 2.',
          modelAnswerOutline: [
            'Gán int soInt = -1; unsigned int soUInt = -1;.',
            'Trong hệ bù 2, -1 được biểu diễn bằng dãy toàn bit 1; khi đọc theo unsigned int (%u), toàn bộ dãy bit 1 đó mang giá trị lớn nhất UINT_MAX.',
          ],
          mandatoryKeywords: ['hệ bù 2', '-1 toàn bit 1', 'unsigned int(-1) = UINT_MAX'],
          commonTrap: 'Nghĩ gán -1 cho unsigned int sẽ tự động biến thành 0 hoặc báo lỗi biên dịch.',
        },
        {
          id: 'c-kdl-de34-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 34 · Tự làm tròn số thực (Lệnh 1): Nhập double x và in phần nguyên bằng ép kiểu (int)x.',
          modelAnswerOutline: [
            'Khai báo double x; nhập %lf và gán phanNguyen = (int)x;.',
            'Nhấn mạnh phép ép (int) chỉ cắt bỏ phần thập phân về phía 0, không làm tròn.',
          ],
          mandatoryKeywords: ['double x (%lf)', '(int)x', 'cắt phần thập phân'],
          commonTrap: 'Lầm tưởng (int)3.8 sẽ tự làm tròn lên 4.',
        },
        {
          id: 'c-kdl-de34-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 34 · Tự làm tròn số thực (Lệnh 2): Tự viết logic làm tròn cho cả số dương và số âm không dùng hàm thư viện.',
          modelAnswerOutline: [
            'Nếu x >= 0: lamTron = (int)(x + 0.5);.',
            'Nếu x < 0: lamTron = (int)(x - 0.5);.',
          ],
          mandatoryKeywords: ['x >= 0: (int)(x + 0.5)', 'x < 0: (int)(x - 0.5)'],
          commonTrap: 'Dùng chung (int)(x + 0.5) cho cả số âm (ví dụ -2.7 + 0.5 = -2.2 → -2 là sai).',
        },
        {
          id: 'c-kdl-de34-l3',
          difficulty: 'Phản biện',
          question: 'Đề 34 · Tự làm tròn số thực (Lệnh 3): Đối chiếu kết quả tự viết với round() trong <math.h> tại 2.5 và -2.5.',
          modelAnswerOutline: [
            'Include <math.h> và gọi round(x) (trả về double, in %.0f).',
            'Cả hai cách đều cho 2.5 → 3 và -2.5 → -3 theo quy tắc làm tròn nửa ra xa số 0 (round half away from zero), khác với banker\'s rounding (làm tròn về số chẵn).',
          ],
          mandatoryKeywords: ['round() (<math.h>)', '2.5 -> 3 | -2.5 -> -3', 'round half away from zero'],
          commonTrap: 'Cho rằng -2.5 làm tròn thành -2 giống phép làm tròn lên (ceil) hoặc banker\'s rounding.',
        },
        {
          id: 'c-kdl-de35-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 35 · Hình hộp chữ nhật (Lệnh 1): Khai báo và nhập 3 kích thước dài, rộng, cao kiểu float.',
          modelAnswerOutline: [
            'Khai báo float dai, rong, cao;.',
            'Nhập bằng scanf("%f %f %f", ...) và in kiểm tra %.2f.',
          ],
          mandatoryKeywords: ['float dai, rong, cao', '%f', '%.2f'],
          commonTrap: 'Thiếu dấu & trước một trong 3 biến ở scanf.',
        },
        {
          id: 'c-kdl-de35-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 35 · Hình hộp chữ nhật (Lệnh 2): Tính diện tích toàn phần và thể tích hình hộp chữ nhật.',
          modelAnswerOutline: [
            'dienTich = 2 * (dai * rong + dai * cao + rong * cao);.',
            'theTich = dai * rong * cao; và in %.2f.',
          ],
          mandatoryKeywords: ['2 * (dai*rong + dai*cao + rong*cao)', 'dai * rong * cao'],
          commonTrap: 'Quên nhân 2 trong công thức diện tích toàn phần.',
        },
        {
          id: 'c-kdl-de35-l3',
          difficulty: 'Phản biện',
          question: 'Đề 35 · Hình hộp chữ nhật (Lệnh 3): Kiểm tra 3 kích thước > 0 và bắt nhập lại nếu sai; giải thích chọn || hay &&.',
          modelAnswerOutline: [
            'Dùng do { ... } while (dai <= 0 || rong <= 0 || cao <= 0);.',
            'Dùng toán tử || (HOẶC) vì chỉ cần có ít nhất 1 kích thước <= 0 là hình hộp không hợp lệ và phải nhập lại.',
          ],
          mandatoryKeywords: ['do...while', 'dai <= 0 || rong <= 0 || cao <= 0', 'toán tử ||'],
          commonTrap: 'Dùng && thay vì || khiến kích thước âm vẫn lọt qua nếu còn cạnh dương.',
        },
        {
          id: 'c-kdl-de36-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 36 · Quy đổi nhiệt độ C-F-K (Lệnh 1): Nhập nhiệt độ Kelvin (double) và kiểm tra điều kiện >= 0.',
          modelAnswerOutline: [
            'Khai báo double doK; nhập %lf.',
            'Nếu doK < 0 thì báo lỗi không tồn tại nhiệt độ âm tuyệt đối theo Kelvin và kết thúc.',
          ],
          mandatoryKeywords: ['double doK', 'doK < 0', 'không độ tuyệt đối'],
          commonTrap: 'Cho phép nhập nhiệt độ Kelvin âm như độ C.',
        },
        {
          id: 'c-kdl-de36-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 36 · Quy đổi nhiệt độ C-F-K (Lệnh 2): Đổi từ Kelvin sang độ C và độ F; lưu ý phép chia 9.0 / 5.0.',
          modelAnswerOutline: [
            'doC = doK - 273.15;.',
            'doF = doC * 9.0 / 5.0 + 32.0; (viết 9.0 / 5.0 để thực hiện chia thực thay vì chia nguyên 9 / 5 = 1).',
          ],
          mandatoryKeywords: ['doK - 273.15', '9.0 / 5.0', 'tránh chia nguyên'],
          commonTrap: 'Viết 9 / 5 khiến hệ số nhân bị cắt thành 1.',
        },
        {
          id: 'c-kdl-de36-l3',
          difficulty: 'Phản biện',
          question: 'Đề 36 · Quy đổi nhiệt độ C-F-K (Lệnh 3): Cho nhập nhiệt độ kèm đơn vị (C, F hoặc K) và quy đổi sang cả 2 thang còn lại.',
          modelAnswerOutline: [
            'Đọc giaTri (%lf) và donVi (" %c").',
            'Rẽ nhánh C/F/K tính đủ 3 giá trị (với F: doC = (doF - 32.0) * 5.0 / 9.0; doK = doC + 273.15), đồng thời kiểm tra đơn vị lạ và ngưỡng doK < 0.',
          ],
          mandatoryKeywords: ['scanf(" %c"', '5.0 / 9.0', 'C / F / K', 'kiểm tra doK < 0'],
          commonTrap: 'Quên kiểm tra ngưỡng dưới 0 K khi người dùng nhập theo thang độ C (ví dụ -300°C) hoặc độ F.',
        },
        {
          id: 'c-kdl-de38-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 38 · Tiền thưởng kinh doanh (Lệnh 1): Khai báo doanh số kiểu unsigned long và nhập/xuất đúng đặc tả.',
          modelAnswerOutline: [
            'Khai báo unsigned long doanhSo; (vì doanh số không âm và có thể rất lớn).',
            'Dùng %lu cho cả scanf và printf.',
          ],
          mandatoryKeywords: ['unsigned long doanhSo', '%lu'],
          commonTrap: 'Dùng %d thay vì %lu để nhập/in unsigned long.',
        },
        {
          id: 'c-kdl-de38-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 38 · Tiền thưởng kinh doanh (Lệnh 2): Tính tiền thưởng 0% (< 50tr), 2% (50–100tr), 3% (> 100tr) bằng kiểu double.',
          modelAnswerOutline: [
            'Dùng if...else if...else so sánh doanhSo với 50000000UL và 100000000UL.',
            'Tính double tienThuong = doanhSo * 0.02 (hoặc 0.03) và in %.0f.',
          ],
          mandatoryKeywords: ['0% / 2% / 3%', 'double tienThuong', '%.0f'],
          commonTrap: 'Lưu tiền thưởng vào int hoặc quên phần chia tỷ lệ 0.02 / 0.03.',
        },
        {
          id: 'c-kdl-de38-l3',
          difficulty: 'Phản biện',
          question: 'Đề 38 · Tiền thưởng kinh doanh (Lệnh 3): Giải thích vì sao doanh số 3 tỷ đồng gây lỗi nếu dùng int và lý do kết hợp unsigned long + double.',
          modelAnswerOutline: [
            'INT_MAX của kiểu int 32-bit chỉ khoảng 2,14 tỷ (2.147.483.647), nên doanh số 3 tỷ sẽ bị tràn thành số âm.',
            'Dùng unsigned long chứa được doanh số hàng tỷ và dùng double khi nhân % thưởng để vừa chống tràn vừa giữ độ chính xác.',
          ],
          mandatoryKeywords: ['INT_MAX (~2,14 tỷ)', '3 tỷ tràn số âm', 'unsigned long + double'],
          commonTrap: 'Chỉ nói "cho rộng hơn" mà không nêu được mốc giới hạn INT_MAX ~2,14 tỷ.',
        },
        {
          id: 'c-kdl-de39-l1',
          difficulty: 'Cơ bản',
          question: 'Đề 39 · Float vs Double (Lệnh 1): Tính 1/3 cho float và double rồi in %.10f để so sánh độ chính xác.',
          modelAnswerOutline: [
            'Khai báo float soFloat = 1.0f / 3; và double soDouble = 1.0 / 3;.',
            'In bằng %.10f: float chỉ đúng ~6–7 chữ số đầu, còn double đúng cả 10 chữ số.',
          ],
          mandatoryKeywords: ['1.0f / 3 vs 1.0 / 3', '%.10f', '6–7 vs 15–16 chữ số'],
          commonTrap: 'Viết 1 / 3 (chia nguyên ra 0) thay vì 1.0f / 3 và 1.0 / 3.',
        },
        {
          id: 'c-kdl-de39-l2',
          difficulty: 'Vận dụng',
          question: 'Đề 39 · Float vs Double (Lệnh 2): Cộng dồn 10 lần 0.1 vào float và double để quan sát sai số tích lũy.',
          modelAnswerOutline: [
            'Chạy vòng for 10 lần cộng 0.1f vào tongFloat và 0.1 vào tongDouble.',
            'In %.10f đối chiếu với 1.0000000000 để thấy sai số tích lũy của float lớn hơn hẳn double.',
          ],
          mandatoryKeywords: ['cộng 10 lần 0.1', 'sai số tích lũy', '%.10f'],
          commonTrap: 'Không in đủ chữ số thập phân (%.2f) nên tưởng kết quả bằng đúng 1.00.',
        },
        {
          id: 'c-kdl-de39-l3',
          difficulty: 'Phản biện',
          question: 'Đề 39 · Float vs Double (Lệnh 3): Giải thích nguyên nhân 0.1 có sai số trong hệ nhị phân và cách so sánh chuẩn bằng epsilon.',
          modelAnswerOutline: [
            'Số 0.1 (= 1/10) không biểu diễn hữu hạn chính xác được trong hệ nhị phân (giống 1/3 trong hệ thập phân), nên tongDouble == 1.0 có thể Sai.',
            'Cách chuẩn là kiểm tra độ lệch tuyệt đối nhỏ hơn ngưỡng sai số nhỏ epsilon: fabs(tongDouble - 1.0) < 1e-9.',
          ],
          mandatoryKeywords: ['sai số biểu diễn nhị phân', 'tránh ==', 'fabs(x - 1.0) < 1e-9'],
          commonTrap: 'Vẫn dùng phép so sánh == trực tiếp cho biến float hoặc double.',
        },
      ],
      trapWarnings: [
        {
          mistake: 'Quên khoảng trắng trước %c trong scanf(" %c", &c) (Đề 29, 31, 36)',
          howToAvoid:
            'Luôn viết scanf(" %c", ...) khi đọc ký tự sau lúc nhập số hoặc trong vòng lặp để bỏ qua ký tự Enter (\\n) còn nằm trong bộ đệm.',
        },
        {
          mistake: 'Viết chung công thức làm tròn (int)(x + 0.5) cho cả số âm (Đề 34)',
          howToAvoid:
            'Nhớ rẽ nhánh theo dấu: x >= 0 thì (int)(x + 0.5), còn x < 0 phải trừ 0.5: (int)(x - 0.5).',
        },
        {
          mistake: 'Khai báo doanh số bằng int hoặc thiếu kiểm tra lặp vô tận khi lãi suất <= 0 (Đề 30, 38)',
          howToAvoid:
            'Doanh số hàng tỷ vượt INT_MAX (~2,14 tỷ) phải dùng unsigned long (%lu); vòng while tìm số năm lãi kép luôn chặn soTienGoc <= 0 || laiSuat <= 0.',
        },
        {
          mistake: 'Dùng toán tử == để so sánh kết quả cộng dồn số thực 0.1 (Đề 39)',
          howToAvoid:
            'Kiểm tra sai số epsilon: fabs(tongDouble - 1.0) < 1e-9 vì 0.1 là số vô hạn tuần hoàn trong hệ nhị phân.',
        },
      ],
      deliveryTips: [
        'Biên dịch thử đủ cả 10 đề Phần 3 (nhớ cờ -lm trên Linux cho Đề 34 và 39 vì dùng <math.h>) để nắm chắc cảnh báo và kết quả chạy thực tế.',
        'Luyện trả lời trôi chảy 5 điểm lý thuyết đắt giá ở Lệnh 3: i² = -1, bộ đệm " %c", bù 2 của -1, round half away from zero và epsilon 1e-9.',
        'Ôn tập nối tiếp đủ 3 phần (Phần 1 + Phần 2 + Phần 3) để làm chủ hoàn toàn 30/30 Đề Kiểu dữ liệu — chiếm trọng tâm điểm Câu 2 (8/10 điểm).',
        'Khi đối đáp trước hội đồng, luôn giải thích "tại sao chọn kiểu dữ liệu này / tại sao lại sai số" trước rồi mới đọc dòng code minh họa.',
      ],
    },
  }),
];
