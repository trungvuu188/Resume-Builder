import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { loadTemplates } from '@store/slices/templatesSlice';

export const useTemplates = () => {
  const dispatch = useAppDispatch();
  const { templates, loading, error, selectedTemplate } = useAppSelector(
    state => state.templates
  );

  useEffect(() => {
    if (templates.length === 0 && !loading) {
      dispatch(loadTemplates());
    }
  }, [dispatch, templates.length, loading]);

  return {
    templates,
    loading,
    error,
    selectedTemplate,
    loadTemplates: () => dispatch(loadTemplates())
  };
};