import { uploadMediaToSupabase } from './supabaseClient';

const compressImageToDataUrl = (file, maxWidth = 1200, quality = 0.82) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(event.target.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const mimeType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(mimeType, quality));
      };
      img.onerror = () => resolve(event.target.result);
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.readAsDataURL(file);
  });
};

export const handleImageUpload = async (file, folder = 'general') => {
  if (!file) return { success: false, error: 'No file selected.' };

  // Try Supabase Storage first if configured
  const cloudRes = await uploadMediaToSupabase(file, folder);
  if (cloudRes.success && cloudRes.url) {
    return { success: true, url: cloudRes.url, storage: 'supabase' };
  }

  // Fallback to compressed local data URL
  try {
    const dataUrl = await compressImageToDataUrl(file);
    return { success: true, url: dataUrl, storage: 'local', cloudNote: cloudRes.error };
  } catch (err) {
    return { success: false, error: err.message || 'Failed to process image.' };
  }
};

/**
 * Upload a document file (e.g. PDF resume or certificate) to Supabase Storage,
 * falling back to a local Data URL when within browser storage size limits.
 */
export const handleDocumentUpload = async (file, folder = 'documents', maxLocalSizeMB = 2.5) => {
  if (!file) return { success: false, error: 'No file selected.' };

  const cloudRes = await uploadMediaToSupabase(file, folder);
  if (cloudRes.success && cloudRes.url) {
    return { success: true, url: cloudRes.url, storage: 'supabase', fileName: file.name };
  }

  const maxBytes = maxLocalSizeMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      success: false,
      error: `File exceeds ${maxLocalSizeMB} MB local limit. Connect Supabase Storage for larger files.`
    };
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      resolve({
        success: true,
        url: event.target.result,
        storage: 'local',
        fileName: file.name,
        cloudNote: cloudRes.error
      });
    };
    reader.onerror = () => {
      resolve({ success: false, error: 'Could not read selected document file.' });
    };
    reader.readAsDataURL(file);
  });
};

/**
 * Returns anchor attributes so https:// resume links open in a new tab while
 * locally stored data: PDFs trigger a direct download without browser blocks.
 */
export const getSafeResumeAnchorProps = (url) => {
  if (typeof url === 'string' && url.startsWith('data:')) {
    return {
      href: url,
      download: 'Sathasivam_B_Resume.pdf'
    };
  }
  return {
    href: url,
    target: '_blank',
    rel: 'noopener noreferrer'
  };
};
