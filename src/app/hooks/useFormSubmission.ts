import { useState, useCallback } from 'react';

// Configuration - Replace with your Google Apps Script deployment URL
const GOOGLE_APPS_SCRIPT_URL = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL || 
  'https://script.google.com/macros/s/AKfycbzlRdhGYCz8em-3-iyMBPBcyHjg3PUsLv3_mDyYjmy0mlq9lKDpnqHhuqcRHxUVsNo/exec';

interface FormSubmissionData {
  [key: string]: string;
}

interface SubmissionResult {
  success: boolean;
  message: string;
  timestamp?: string;
}

export function useFormSubmission() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const submitToGoogleSheets = useCallback(
    async (data: FormSubmissionData, formType: string = 'Contact'): Promise<SubmissionResult> => {
      setLoading(true);
      setError(null);
      setSuccess(false);

      try {
        // Validate deployment URL
        if (!GOOGLE_APPS_SCRIPT_URL || GOOGLE_APPS_SCRIPT_URL.includes('YOUR_DEPLOYMENT_ID')) {
          throw new Error(
            'Google Apps Script URL not configured. Please set VITE_GOOGLE_APPS_SCRIPT_URL environment variable.'
          );
        }

        // Prepare form data with formType
        const formData = new FormData();
        formData.append('formType', formType);
        
        // Add all data fields
        Object.entries(data).forEach(([key, value]) => {
          if (value) {
            formData.append(key, value);
          }
        });

        // Submit to Google Apps Script
        const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: 'POST',
          body: formData,
          mode: 'no-cors', // Important for cross-origin requests
        });

        // Note: With mode: 'no-cors', we can't read the response body
        // But we can assume success if no network error occurs
        setSuccess(true);
        
        return {
          success: true,
          message: 'Form submitted successfully! You will receive an email confirmation shortly.',
          timestamp: new Date().toISOString(),
        };
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to submit form';
        setError(errorMessage);
        
        return {
          success: false,
          message: errorMessage,
        };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setError(null);
    setSuccess(false);
  }, []);

  return {
    submitToGoogleSheets,
    loading,
    error,
    success,
    reset,
  };
}
