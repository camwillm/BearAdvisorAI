import { useEffect, useRef } from 'react';
import { fetchCourseSuggestions } from '../api/ai';
import { useAdvising } from '../context/AdvisingContext';

export function useAISuggestions() {
  const { state, dispatch } = useAdvising();
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (state.courses.length === 0) return;

    dispatch({ type: 'SET_AI_LOADING', payload: true });

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(async () => {
      try {
        const result = await fetchCourseSuggestions(state.courses, state.transcriptId);
        dispatch({ type: 'SET_AI_SUGGESTIONS', payload: result.suggestions || [] });
      } catch {
        dispatch({ type: 'SET_AI_LOADING', payload: false });
      }
    }, 600);

    return () => clearTimeout(timeoutRef.current);
  }, [state.courses, state.transcriptId]);

  return {
    suggestions: state.aiSuggestions,
    loading: state.aiLoading,
  };
}
