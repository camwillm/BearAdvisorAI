import { useAdvising } from '../../context/AdvisingContext';
import { useAISuggestions } from '../../hooks/useAISuggestions';

export default function AISuggestions() {
  const { dispatch } = useAdvising();
  const { suggestions, loading } = useAISuggestions();

  if (suggestions.length === 0 && !loading) return null;

  return (
    <div className="ai-panel">
      <div className="ai-header">
        <span className="ai-badge">Degree Analysis</span>
        <span className="ai-title">Required for your degree path</span>
        {loading && <div className="ai-spinner" />}
      </div>
      <div className="suggestion-list">
        {suggestions.map(s => (
          <div className="suggestion-item" key={s.code}>
            <div>
              <div className="sug-code">{s.code}</div>
              <div className="sug-text">{s.name}</div>
              <div className="sug-reason">{s.reason}</div>
            </div>
            <button
              className="sug-add"
              onClick={() => dispatch({ type: 'ADD_COURSE', payload: s.code })}
            >
              + Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
