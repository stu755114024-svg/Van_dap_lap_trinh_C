import type { LectureSession } from '../types/lecture';

export function sessionToMarkdown(session: LectureSession): string {
  const lines: string[] = [];

  lines.push(`# ${session.sessionTitle}`);
  lines.push(`**Môn học:** ${session.courseName}`);
  if (session.lecturerName) {
    lines.push(`**Giảng viên:** ${session.lecturerName}`);
  }
  lines.push(
    `**Ngày lưu:** ${new Date(session.createdAt).toLocaleDateString('vi-VN')} · **Số slide:** ${session.slideCount}`
  );
  lines.push('');
  lines.push(`> ${session.summary}`);
  lines.push('');

  lines.push('---');
  lines.push('## I. LƯU Ý TRỌNG TÂM KHI THI VẤN ĐÁP');
  lines.push('');

  if (session.oralExamTips.emphasizedPoints.length > 0) {
    lines.push('### 1. Điểm giảng viên nhấn mạnh');
    session.oralExamTips.emphasizedPoints.forEach((pt, idx) => {
      lines.push(`${idx + 1}. **${pt.topic}**`);
      lines.push(`   - *Lời nhắc:* ${pt.whatLecturerSaid}`);
      lines.push(`   - *Lý do hay hỏi thi:* ${pt.whyItMatters}`);
    });
    lines.push('');
  }

  if (session.oralExamTips.predictedQuestions.length > 0) {
    lines.push('### 2. Bộ câu hỏi vấn đáp dự kiến & Dàn ý trả lời');
    session.oralExamTips.predictedQuestions.forEach((q, idx) => {
      lines.push(`#### Câu ${idx + 1} (${q.difficulty}): ${q.question}`);
      lines.push(`- **Dàn ý trả lời 30–60s:**`);
      q.modelAnswerOutline.forEach((step) => lines.push(`  - ${step}`));
      lines.push(`- **Từ khóa bắt buộc:** ${q.mandatoryKeywords.join(', ')}`);
      lines.push(`- **Bẫy cần tránh:** ${q.commonTrap}`);
      if (q.codeExample) {
        lines.push('- **Code C tham khảo:**');
        lines.push('```c');
        lines.push(q.codeExample);
        lines.push('```');
      }
      lines.push('');
    });
  }

  if (session.oralExamTips.trapWarnings.length > 0) {
    lines.push('### 3. Bẫy thường gặp & Cách tránh mất điểm');
    session.oralExamTips.trapWarnings.forEach((t) => {
      lines.push(`- **Lỗi hay mắc:** ${t.mistake}`);
      lines.push(`  - *Cách khắc phục:* ${t.howToAvoid}`);
    });
    lines.push('');
  }

  if (session.oralExamTips.deliveryTips.length > 0) {
    lines.push('### 4. Mẹo trình bày khi đối đáp');
    session.oralExamTips.deliveryTips.forEach((tip) => lines.push(`- ${tip}`));
    lines.push('');
  }

  lines.push('---');
  lines.push('## II. NỘI DUNG ĐÃ CHÉP TỪ SLIDE');
  lines.push('');
  session.slideNotes.forEach((slide) => {
    lines.push(`### ${slide.slideNumber}: ${slide.title}`);
    slide.keyPoints.forEach((kp) => lines.push(`- ${kp}`));
    if (slide.formulasOrTerms.length > 0) {
      lines.push(`- **Thuật ngữ / Công thức:** ${slide.formulasOrTerms.join(' · ')}`);
    }
    if (slide.codeExample) {
      lines.push('');
      lines.push('```c');
      lines.push(slide.codeExample);
      lines.push('```');
    }
    if (slide.lecturerAddition) {
      lines.push(`- **Giảng viên mở rộng ngoài slide:** ${slide.lecturerAddition}`);
    }
    lines.push('');
  });

  lines.push('---');
  lines.push('## III. LỜI GIẢNG ĐÃ BIÊN TẬP');
  lines.push('');
  session.cleanedLectureNotes.forEach((sec) => {
    lines.push(`### ${sec.sectionTitle}`);
    lines.push(sec.content);
    if (sec.emphasisNote) {
      lines.push(`> **Nhấn mạnh:** ${sec.emphasisNote}`);
    }
    lines.push('');
  });

  return lines.join('\n');
}

export function downloadMarkdownFile(session: LectureSession) {
  const md = sessionToMarkdown(session);
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = session.sessionTitle
    .toLowerCase()
    .replace(/[^a-z0-9\u00C0-\u024F\u1E00-\u1EFF]+/gi, '-')
    .replace(/^-|-$/g, '');
  a.href = url;
  a.download = `${safeName || 'bai-giang'}-van-dap.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
