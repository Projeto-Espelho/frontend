import { useContext } from 'react';
import { AssessmentContext } from '../context/contextStore';

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment precisa estar dentro de AssessmentProvider');
  }
  return context;
}
