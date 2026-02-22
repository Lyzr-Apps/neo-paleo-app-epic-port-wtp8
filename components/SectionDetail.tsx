'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { SECTIONS } from '@/lib/courseData';
import { UserProgress } from '@/lib/types';
import { isValidUrl, getNextRecommendedSection } from '@/lib/storage';
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiSendPlaneLine,
  RiEditLine,
  RiCheckLine,
  RiCheckDoubleLine,
  RiAlertLine,
  RiLinkM,
  RiSaveLine,
  RiTimeLine,
  RiListCheck2,
  RiLightbulbLine,
  RiFileTextLine,
  RiQuillPenLine,
} from 'react-icons/ri';

interface SectionDetailProps {
  sectionId: number;
  progress: UserProgress;
  onBack: () => void;
  onSubmit: (sectionId: number, text: string, link: string) => void;
  onSaveDraft: (sectionId: number, text: string, link: string) => void;
  onEdit: (sectionId: number, text: string, link: string) => void;
  onMarkCompleted: (sectionId: number) => void;
  onNavigateToSection: (sectionId: number) => void;
}

export function SectionDetail({
  sectionId,
  progress,
  onBack,
  onSubmit,
  onSaveDraft,
  onEdit,
  onMarkCompleted,
  onNavigateToSection,
}: SectionDetailProps) {
  const section = SECTIONS.find((s) => s.id === sectionId);
  const status = progress.sectionStatuses[sectionId];
  const submission = progress.submissions[sectionId];

  const [text, setText] = useState('');
  const [link, setLink] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [linkError, setLinkError] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);

  useEffect(() => {
    if (submission) {
      setText(submission.text);
      setLink(submission.link || '');
    } else {
      setText('');
      setLink('');
    }
    setIsEditing(false);
    setLinkError('');
    setDraftSaved(false);
  }, [sectionId, submission]);

  if (!section) return null;

  const isSubmitted = status === 'submitted';
  const isCompleted = status === 'completed';
  const hasSubmission = !!submission;
  const canEdit = isSubmitted && !isEditing;
  const showForm = (!isSubmitted && !isCompleted) || isEditing;

  // Next recommended section
  const nextRec = getNextRecommendedSection(progress);
  const nextSection = nextRec && nextRec !== sectionId ? SECTIONS.find((s) => s.id === nextRec) : null;

  const handleSubmit = () => {
    if (!text.trim()) return;
    if (link && !isValidUrl(link)) {
      setLinkError('Please enter a valid URL');
      return;
    }
    setLinkError('');

    if (isEditing) {
      onEdit(sectionId, text.trim(), link.trim());
      setIsEditing(false);
    } else {
      onSubmit(sectionId, text.trim(), link.trim());
    }
  };

  const handleDraft = () => {
    onSaveDraft(sectionId, text, link);
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2000);
  };

  const handleLinkChange = (val: string) => {
    setLink(val);
    if (val && !isValidUrl(val)) {
      setLinkError('Please enter a valid URL (e.g., https://example.com)');
    } else {
      setLinkError('');
    }
  };

  const statusLabel = isCompleted
    ? 'Completed'
    : isSubmitted
    ? 'Submitted'
    : status === 'in_progress'
    ? 'In Progress'
    : 'Available';

  const ctaLabel = isSubmitted
    ? 'Edit Submission'
    : status === 'in_progress'
    ? 'Continue'
    : 'Start';

  return (
    <div className="space-y-6">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <RiArrowLeftLine className="h-4 w-4" />
        Back to sections
      </button>

      {/* ===== ABOVE THE FOLD: Section Header ===== */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              {section.subtitle}
            </p>
            <h1 className="text-xl font-semibold tracking-tight leading-snug">
              {section.title}
            </h1>
          </div>
          <Badge
            variant={isCompleted ? 'default' : isSubmitted ? 'secondary' : 'outline'}
            className={`text-xs gap-1 flex-shrink-0 ${
              isSubmitted
                ? 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800'
                : status === 'in_progress'
                ? 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800'
                : ''
            }`}
          >
            {isCompleted ? <RiCheckDoubleLine className="h-3 w-3" /> : null}
            {statusLabel}
          </Badge>
        </div>

        {/* Time estimate */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <RiTimeLine className="h-3.5 w-3.5" />
          <span>15-60 min depending on format</span>
        </div>

        {/* CTA button (above the fold) */}
        {!showForm && !isCompleted && canEdit && (
          <Button onClick={() => setIsEditing(true)} variant="outline" className="gap-2">
            <RiEditLine className="h-4 w-4" />
            {ctaLabel}
          </Button>
        )}
      </div>

      <Separator />

      {/* ===== BLOCK 1: What you'll do ===== */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <RiFileTextLine className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-medium">What you&apos;ll do</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed pl-6">
          {section.whatYoullDo}
        </p>
      </div>

      {/* ===== BLOCK 2: Prompt ===== */}
      <Card className="border-primary/20">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <RiQuillPenLine className="h-4 w-4 text-primary" />
            <CardTitle className="text-sm font-medium">Prompt</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-sm leading-relaxed whitespace-pre-line">
            {section.prompt}
          </div>
        </CardContent>
      </Card>

      {/* ===== BLOCK 3: Minimum Requirements ===== */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <RiListCheck2 className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-medium">Minimum requirements</h2>
        </div>
        <ul className="space-y-1.5 pl-6">
          {section.minimumRequirements.map((req, i) => (
            <li key={i} className="text-sm text-foreground leading-relaxed flex items-start gap-2">
              <span className="text-primary mt-1 flex-shrink-0">
                <RiCheckLine className="h-3 w-3" />
              </span>
              {req}
            </li>
          ))}
        </ul>
      </div>

      {/* ===== BLOCK 4: Optional Stretch ===== */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <RiLightbulbLine className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-medium text-muted-foreground">Optional stretch ideas</h2>
        </div>
        <ul className="space-y-1.5 pl-6">
          {section.optionalStretch.map((idea, i) => (
            <li key={i} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 rounded-full bg-muted-foreground/40 flex-shrink-0" />
              {idea}
            </li>
          ))}
        </ul>
      </div>

      <Separator />

      {/* ===== BLOCK 5: Submission ===== */}
      {showForm && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <RiSendPlaneLine className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-medium">
              {isEditing ? 'Edit your submission' : 'Submission'}
            </h2>
          </div>

          <div className="space-y-2">
            <Label htmlFor="submission-text" className="text-sm">
              Your response
            </Label>
            <Textarea
              id="submission-text"
              value={text}
              onChange={(e) => { setText(e.target.value); setDraftSaved(false); }}
              placeholder="Write your response to the prompt above..."
              className="min-h-[200px] text-sm leading-relaxed"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="submission-link" className="text-sm flex items-center gap-1.5">
              <RiLinkM className="h-3.5 w-3.5" />
              Link (optional)
            </Label>
            <Input
              id="submission-link"
              type="url"
              value={link}
              onChange={(e) => handleLinkChange(e.target.value)}
              placeholder="https://..."
              className="text-sm"
            />
            {linkError && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <RiAlertLine className="h-3 w-3" />
                {linkError}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {!isEditing && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleDraft}
                disabled={!text.trim()}
                className="gap-1.5"
              >
                <RiSaveLine className="h-3.5 w-3.5" />
                {draftSaved ? 'Draft saved' : 'Save Draft'}
              </Button>
            )}
            <Button
              onClick={handleSubmit}
              disabled={!text.trim() || !!linkError}
              className="gap-2"
            >
              <RiSendPlaneLine className="h-4 w-4" />
              {isEditing ? 'Save Changes' : 'Submit'}
            </Button>
            {isEditing && (
              <Button
                variant="outline"
                onClick={() => {
                  setIsEditing(false);
                  if (submission) {
                    setText(submission.text);
                    setLink(submission.link || '');
                  }
                }}
              >
                Cancel
              </Button>
            )}
          </div>

          {submission?.isDraft && submission?.savedAt && !draftSaved && (
            <p className="text-xs text-muted-foreground">
              Draft saved {new Date(submission.savedAt).toLocaleString()}
            </p>
          )}
        </div>
      )}

      {/* ===== BLOCK 6: Status + Next Steps (after submit) ===== */}
      {(isSubmitted || isCompleted) && !isEditing && hasSubmission && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <RiSendPlaneLine className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-medium">Your submission</h2>
          </div>

          <Card className="bg-muted/30">
            <CardContent className="pt-4 pb-4">
              <div className="text-sm leading-relaxed whitespace-pre-line">
                {submission.text}
              </div>
              {submission.link && (
                <div className="mt-3 pt-3 border-t">
                  <a
                    href={submission.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    <RiLinkM className="h-3.5 w-3.5" />
                    {submission.link}
                  </a>
                </div>
              )}
            </CardContent>
          </Card>

          <p className="text-xs text-muted-foreground">
            Submitted {new Date(submission.submittedAt).toLocaleDateString()}
            {submission.editedAt && (
              <> (edited {new Date(submission.editedAt).toLocaleDateString()})</>
            )}
          </p>

          <div className="flex items-center gap-2 flex-wrap">
            {canEdit && (
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="gap-1.5">
                <RiEditLine className="h-3.5 w-3.5" />
                Edit Submission
              </Button>
            )}

            {isSubmitted && progress.adminMode && (
              <Button
                size="sm"
                onClick={() => onMarkCompleted(sectionId)}
                className="gap-1.5"
              >
                <RiCheckLine className="h-3.5 w-3.5" />
                Mark Completed (Admin)
              </Button>
            )}
          </div>

          {isSubmitted && !progress.adminMode && (
            <p className="text-xs text-muted-foreground italic">
              Awaiting review. Enable Admin mode in Profile to simulate grading.
            </p>
          )}
        </div>
      )}

      {/* ===== Next Step CTA ===== */}
      {(isSubmitted || isCompleted) && !isEditing && nextSection && (
        <>
          <Separator />
          <div className="space-y-3">
            <h2 className="text-sm font-medium text-muted-foreground">Next recommended section</h2>
            <Card
              className="cursor-pointer hover:shadow-md hover:border-primary/30 transition-all active:scale-[0.99]"
              onClick={() => onNavigateToSection(nextSection.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      {nextSection.subtitle}
                    </p>
                    <p className="font-medium text-sm mt-0.5">{nextSection.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{nextSection.description}</p>
                  </div>
                  <RiArrowRightLine className="h-4 w-4 text-primary flex-shrink-0" />
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
