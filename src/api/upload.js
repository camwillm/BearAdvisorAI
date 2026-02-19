import { API_BASE, ENDPOINTS } from '../utils/constants';

export async function uploadTranscript(file, onProgress) {
  const formData = new FormData();
  formData.append('transcript', file);

  const res = await fetch(`${API_BASE}${ENDPOINTS.uploadTranscript}`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error(`Upload failed: ${res.status}`);
  return res.json();
}
