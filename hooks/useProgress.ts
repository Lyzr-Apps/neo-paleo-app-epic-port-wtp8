'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserProgress } from '@/lib/types';
import {
  loadProgress,
  saveProgress,
  saveDraft,
  submitSection,
  editSubmission,
  markCompleted,
  getCompletedCount,
  getNextRecommendedSection,
  getCertificationLabel,
} from '@/lib/storage';

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const update = useCallback((next: UserProgress) => {
    setProgress(next);
    saveProgress(next);
  }, []);

  const handleSaveDraft = useCallback(
    (sectionId: number, text: string, link: string) => {
      if (!progress) return;
      update(saveDraft(progress, sectionId, text, link));
    },
    [progress, update]
  );

  const handleSubmit = useCallback(
    (sectionId: number, text: string, link: string) => {
      if (!progress) return;
      update(submitSection(progress, sectionId, text, link));
    },
    [progress, update]
  );

  const handleEdit = useCallback(
    (sectionId: number, text: string, link: string) => {
      if (!progress) return;
      update(editSubmission(progress, sectionId, text, link));
    },
    [progress, update]
  );

  const handleMarkCompleted = useCallback(
    (sectionId: number) => {
      if (!progress) return;
      update(markCompleted(progress, sectionId));
    },
    [progress, update]
  );

  const toggleAdminMode = useCallback(() => {
    if (!progress) return;
    update({ ...progress, adminMode: !progress.adminMode });
  }, [progress, update]);

  const toggleNaturepunksInterest = useCallback(() => {
    if (!progress) return;
    update({ ...progress, naturepunksInterest: !progress.naturepunksInterest });
  }, [progress, update]);

  const completedCount = progress ? getCompletedCount(progress) : 0;
  const nextRecommended = progress ? getNextRecommendedSection(progress) : null;
  const certLabel = progress ? getCertificationLabel(progress) : 'Practitioner in progress';

  return {
    progress,
    completedCount,
    nextRecommended,
    certLabel,
    handleSaveDraft,
    handleSubmit,
    handleEdit,
    handleMarkCompleted,
    toggleAdminMode,
    toggleNaturepunksInterest,
  };
}
