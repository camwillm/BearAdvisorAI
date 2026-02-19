import { useState } from 'react';
import { isValidPDF } from '../utils/validators';
import { uploadTranscript } from '../api/upload';
import { useAdvising } from '../context/AdvisingContext';

export function useFileUpload() {
  const { dispatch } = useAdvising();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async (file) => {
    const validation = isValidPDF(file);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setError(null);
    dispatch({ type: 'SET_FILE', payload: file });

    try {
      setUploading(true);
      const result = await uploadTranscript(file);
      dispatch({
        type: 'SET_TRANSCRIPT',
        payload: { id: result.transcript_id, parsed: result.parsed_courses },
      });
    } catch (err) {
      setError('Upload failed — please try again');
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return { handleUpload, uploading, error };
}
