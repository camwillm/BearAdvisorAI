import { API_BASE, ENDPOINTS } from '../utils/constants';

export async function fetchCourseSuggestions(courses, transcriptId) {
  const res = await fetch(`${API_BASE}${ENDPOINTS.suggestCourses}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ courses, transcript_id: transcriptId }),
  });
  if (!res.ok) throw new Error(`AI suggestions failed: ${res.status}`);
  return res.json();
}

export async function searchCourses(query) {
  const res = await fetch(
    `${API_BASE}${ENDPOINTS.searchCourses}?q=${encodeURIComponent(query)}`
  );
  if (!res.ok) throw new Error(`Course search failed: ${res.status}`);
  return res.json();
}
