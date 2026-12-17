import type { UploadedSlideInput } from '../types/lecture';

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const idx = result.indexOf(',');
      resolve(idx !== -1 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Không thể đọc tệp dữ liệu.'));
    reader.readAsDataURL(blob);
  });
}

async function compressImageIfLarge(file: File): Promise<{ base64: string; mimeType: string; previewUrl: string }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Không thể đọc ảnh slide.'));
    reader.readAsDataURL(file);
  });

  // Only compress large images (> 900KB) while keeping high resolution for readable slide text
  if (file.size <= 900 * 1024) {
    const idx = dataUrl.indexOf(',');
    return {
      base64: idx !== -1 ? dataUrl.slice(idx + 1) : dataUrl,
      mimeType: file.type || 'image/png',
      previewUrl: dataUrl,
    };
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxWidth = 1600;
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        const idx = dataUrl.indexOf(',');
        resolve({
          base64: idx !== -1 ? dataUrl.slice(idx + 1) : dataUrl,
          mimeType: file.type || 'image/jpeg',
          previewUrl: dataUrl,
        });
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressed = canvas.toDataURL('image/jpeg', 0.86);
      const idx = compressed.indexOf(',');
      resolve({
        base64: compressed.slice(idx + 1),
        mimeType: 'image/jpeg',
        previewUrl: compressed,
      });
    };
    img.onerror = () => {
      const idx = dataUrl.indexOf(',');
      resolve({
        base64: idx !== -1 ? dataUrl.slice(idx + 1) : dataUrl,
        mimeType: file.type || 'image/jpeg',
        previewUrl: dataUrl,
      });
    };
    img.src = dataUrl;
  });
}

const MAX_VIDEO_BYTES = 28 * 1024 * 1024;

export interface ProcessedFilesResult {
  items: UploadedSlideInput[];
  oversizedVideos: string[];
  unsupportedNames: string[];
}

export async function processLectureMediaFiles(files: FileList | File[]): Promise<ProcessedFilesResult> {
  const list = Array.from(files);
  const items: UploadedSlideInput[] = [];
  const oversizedVideos: string[] = [];
  const unsupportedNames: string[] = [];

  for (const file of list) {
    const mime = (file.type || '').toLowerCase();
    const lowerName = file.name.toLowerCase();
    const isPdf = mime === 'application/pdf' || lowerName.endsWith('.pdf');
    const isImg = mime.startsWith('image/');
    const isVideo =
      mime.startsWith('video/') ||
      lowerName.endsWith('.mp4') ||
      lowerName.endsWith('.webm') ||
      lowerName.endsWith('.mov') ||
      lowerName.endsWith('.m4v');

    if (!isPdf && !isImg && !isVideo) {
      unsupportedNames.push(file.name);
      continue;
    }

    if (isVideo) {
      if (file.size > MAX_VIDEO_BYTES) {
        oversizedVideos.push(file.name);
        continue;
      }
      const base64 = await blobToBase64(file);
      const videoMime = mime && mime.startsWith('video/') ? mime : 'video/mp4';
      items.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        mimeType: videoMime,
        base64,
        sizeBytes: file.size,
      });
    } else if (isPdf) {
      const base64 = await blobToBase64(file);
      items.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        mimeType: 'application/pdf',
        base64,
        sizeBytes: file.size,
      });
    } else {
      const processed = await compressImageIfLarge(file);
      items.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        mimeType: processed.mimeType,
        base64: processed.base64,
        previewUrl: processed.previewUrl,
        sizeBytes: file.size,
      });
    }
  }

  return { items, oversizedVideos, unsupportedNames };
}

export async function processSlideFiles(files: FileList | File[]): Promise<UploadedSlideInput[]> {
  const { items } = await processLectureMediaFiles(files);
  return items;
}
