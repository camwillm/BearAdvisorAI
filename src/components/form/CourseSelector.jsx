import { useState } from 'react';
import { useAdvising } from '../../context/AdvisingContext';
import { formatCourseCode } from '../../utils/formatters';
import AISuggestions from '../ai/AISuggestions';

export default function CourseSelector() {
  const { state, dispatch } = useAdvising();
  const [courseInput, setCourseInput] = useState('');

  const addCourse = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && courseInput.trim()) {
      e.preventDefault();
      dispatch({ type: 'ADD_COURSE', payload: formatCourseCode(courseInput) });
      setCourseInput('');
    }
  };

  const removeCourse = (c) => dispatch({ type: 'REMOVE_COURSE', payload: c });

  return (
    <div>
      <div className="step-header">
        <div className="step-tag">Step 3 of 5</div>
        <h1 className="step-title">Add courses or let the AI decide</h1>
        <p className="step-subtitle">Request specific courses below, or leave it empty — the AI already knows every requirement for your major and will fill in what you need to stay on track to graduate.</p>
      </div>

      <div className="field">
        <label>Requested courses (optional — AI will fill the rest)</label>
        <div className="course-input-wrap">
          {state.courses.map(c => (
            <span className="course-tag" key={c}>
              {c}
              <button className="tag-remove" onClick={() => removeCourse(c)}>×</button>
            </span>
          ))}
          <input
            className="course-input-inner"
            placeholder="e.g. CS 4820"
            value={courseInput}
            onChange={e => setCourseInput(e.target.value)}
            onKeyDown={addCourse}
          />
        </div>
      </div>

      <AISuggestions />
    </div>
  );
}
