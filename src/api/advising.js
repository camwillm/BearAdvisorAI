import { API_BASE, ENDPOINTS } from '../utils/constants';

export async function submitAdvisingForm(formData) {
  const res = await fetch(`${API_BASE}${ENDPOINTS.submit}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  if (!res.ok) throw new Error(`Submit failed: ${res.status}`);
  return res.json();
}
