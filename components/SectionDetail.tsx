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
import { isValidUrl } from '@/lib/storage';
import {
  RiArrowLeftLine,
  RiSendPlaneLine,
  RiEditLine,
  RiCheckLine,
  RiCheckDoubleLine,
  RiAlertLine,
  RiLinkM,
} from 'react-icons/ri';

interface SectionDetailProps {
  sectionId: number;
  progress: UserProgress;
  onBack: () => void;
  onSubmit: (sectionId: number, text: string, link: string) => void;
  onEdit: (sectionId: number, text: string, link: string) => void;
  onMarkCompleted: (sectionId: number) => void;
}

export function SectionDetail({
  sectionId,
  progress,
  onBack,
  onSubmit,
  onEdit,
  onMarkCompleted,
}: SectionDetailProps) {
  const section = SECTIONS.find((s) => s.id === sectionId);
  const status = progress.sectionStatuses[sectionId];
  const submission = progress.submissions[sectionId];

  const [text, setText] = useState('');
  const [link, setLink] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [linkError, setLinkError] = useState('');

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
  }, [sectionId, submission]);

  if (!section) return null;

  const isSubmitted = status === 'submitted';
  const isCompleted = status === 'completed';
  const hasSubmission = !!submission;
  const canEdit = isSubmitted && !isEditing;
  const showForm = !isSubmitted && !isCompleted || isEditing;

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

  const handleLinkChange = (val: string) => {
    setLink(val);
    if (val && !isValidUrl(val)) {
      setLinkError('Please enter a valid URL (e.g., https://example.com)');
    } else {
      setLinkError('');
    }
  };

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

      {/* Section Header */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground uppercase tracking-wider">
          {section.subtitle}
        </p>
        <h1 className="text-xl font-semibold tracking-tight">{section.title}</h1>
        <Badge
          variant={isCompleted ? 'default' : isSubmitted ? 'secondary' : 'outline'}
          className={`text-xs gap-1 ${
            isSubmitted
              ? 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800'
              : ''
          }`}
        >
          {isCompleted ? (
            <>
              <RiCheckDoubleLine className="h-3 w-3" />
              Completed
            </>
          ) : isSubmitted ? (
            <>
              <RiSendPlaneLine className="h-3 w-3" />
              Submitted
            </>
          ) : (
            'A-Level Prompt'
          )}
        </Badge>
      </div>

      {/* Prompt Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-muted-foreground">Prompt</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm leading-relaxed whitespace-pre-line">{section.prompt}</div>
        </CardContent>
      </Card>

      <Separator />

      {/* Submission Form or View */}
      {showForm && (
        <div className="space-y-4">
          <h2 className="text-base font-medium">
            {isEditing ? 'Edit Your Submission' : 'Your Submission'}
          </h2>

          <div className="space-y-2">
            <Label htmlFor="submission-text" className="text-sm">
              Response
            </Label>
            <Textarea
              id="submission-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your response to the prompt..."
              className="min-h-[180px] text-sm leading-relaxed"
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

          <div className="flex gap-2">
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
        </div>
      )}

      {/* Submitted/Completed View */}
      {(isSubmitted || isCompleted) && !isEditing && hasSubmission && (
        <div className="space-y-4">
          <h2 className="text-base font-medium">Your Submission</h2>

          <Card className="bg-muted/30">
            <CardContent className="pt-4">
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

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Submitted {new Date(submission.submittedAt).toLocaleDateString()}
              {submission.editedAt && (
                <> (edited {new Date(submission.editedAt).toLocaleDateString()})</>
              )}
            </span>
          </div>

          <div className="flex gap-2">
            {canEdit && (
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="gap-1.5">
                <RiEditLine className="h-3.5 w-3.5" />
                Edit Submission
              </Button>
            )}

            {/* Admin complete button */}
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
              Awaiting review. Enable Admin mode in Profile to mark as completed.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
