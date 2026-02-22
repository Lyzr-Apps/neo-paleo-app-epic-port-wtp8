'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { SECTIONS, getPrerequisiteMessage } from '@/lib/courseData';
import { UserProgress, SectionStatus } from '@/lib/types';
import { getCompletedCount } from '@/lib/storage';
import {
  RiLockLine,
  RiCheckLine,
  RiEditLine,
  RiSendPlaneLine,
  RiBookOpenLine,
  RiArrowRightLine,
  RiLock2Line,
  RiInformationLine,
} from 'react-icons/ri';

interface LearnTabProps {
  progress: UserProgress;
  onSelectSection: (sectionId: number) => void;
}

function getStatusConfig(status: SectionStatus) {
  switch (status) {
    case 'locked':
      return {
        label: 'Locked',
        variant: 'outline' as const,
        icon: RiLockLine,
        className: 'opacity-50',
        badgeClass: 'text-muted-foreground border-muted',
      };
    case 'available':
      return {
        label: 'Available',
        variant: 'secondary' as const,
        icon: RiBookOpenLine,
        className: '',
        badgeClass: '',
      };
    case 'in_progress':
      return {
        label: 'In Progress',
        variant: 'secondary' as const,
        icon: RiEditLine,
        className: '',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
      };
    case 'submitted':
      return {
        label: 'Submitted',
        variant: 'secondary' as const,
        icon: RiSendPlaneLine,
        className: '',
        badgeClass: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
      };
    case 'completed':
      return {
        label: 'Completed',
        variant: 'default' as const,
        icon: RiCheckLine,
        className: '',
        badgeClass: '',
      };
  }
}

export function LearnTab({ progress, onSelectSection }: LearnTabProps) {
  const completedCount = getCompletedCount(progress);
  const progressPercent = (completedCount / 10) * 100;
  const section4Completed = progress.sectionStatuses[4] === 'completed';

  return (
    <div className="space-y-6">
      {/* Practitioner Progress Header */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Practitioner Track</h1>
          <p className="text-sm text-muted-foreground">
            A-level coursework -- 10 sections of self-directed prompts
          </p>
        </div>

        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Practitioner Progress</span>
                <span className="text-muted-foreground">{completedCount}/10 completed</span>
              </div>
              <Progress value={progressPercent} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Prerequisite info */}
      <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2.5">
        <RiInformationLine className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
        <span>
          Sections 1 through 4 are completed in order. After finishing Section 4, sections 5 through 10 unlock and you can complete them in any order.
        </span>
      </div>

      {/* Unlock celebration message */}
      {section4Completed && completedCount < 10 && (
        <div className="bg-accent/50 border border-primary/20 rounded-lg px-3 py-2.5 text-sm text-accent-foreground">
          All remaining sections unlocked -- choose your path.
        </div>
      )}

      {/* Sections 1-4 (sequential) */}
      <div className="space-y-2">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground px-1">
          Foundation (sequential)
        </h2>
        <div className="space-y-2.5">
          {SECTIONS.slice(0, 4).map((section) => {
            const status = progress.sectionStatuses[section.id];
            return (
              <SectionCard
                key={section.id}
                section={section}
                status={status}
                onSelect={onSelectSection}
              />
            );
          })}
        </div>
      </div>

      {/* Sections 5-10 (choose your path) */}
      <div className="space-y-2">
        <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground px-1">
          Exploration (any order)
        </h2>
        <div className="space-y-2.5">
          {SECTIONS.slice(4).map((section) => {
            const status = progress.sectionStatuses[section.id];
            return (
              <SectionCard
                key={section.id}
                section={section}
                status={status}
                onSelect={onSelectSection}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SectionCard({
  section,
  status,
  onSelect,
}: {
  section: (typeof SECTIONS)[number];
  status: SectionStatus;
  onSelect: (id: number) => void;
}) {
  const config = getStatusConfig(status);
  const StatusIcon = config.icon;
  const isLocked = status === 'locked';
  const prerequisiteMsg = isLocked ? getPrerequisiteMessage(section.id) : '';

  return (
    <Card
      className={`transition-all ${config.className} ${
        isLocked
          ? 'cursor-not-allowed'
          : 'cursor-pointer hover:shadow-md hover:border-primary/30 active:scale-[0.99]'
      }`}
      onClick={() => {
        if (!isLocked) onSelect(section.id);
      }}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          {/* Section number indicator */}
          <div
            className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium ${
              status === 'completed'
                ? 'bg-primary text-primary-foreground'
                : status === 'locked'
                ? 'bg-muted text-muted-foreground'
                : 'bg-accent text-accent-foreground'
            }`}
          >
            {status === 'completed' ? (
              <RiCheckLine className="h-4 w-4" />
            ) : status === 'locked' ? (
              <RiLock2Line className="h-3.5 w-3.5" />
            ) : (
              section.id
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  {section.subtitle}
                </p>
                <p className="font-medium text-sm mt-0.5 leading-snug">{section.title}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-1">
                  {section.description}
                </p>
              </div>
              <Badge
                variant={config.variant}
                className={`text-[10px] flex-shrink-0 gap-1 ${config.badgeClass}`}
              >
                <StatusIcon className="h-3 w-3" />
                {config.label}
              </Badge>
            </div>

            {isLocked && prerequisiteMsg && (
              <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                <RiLockLine className="h-3 w-3" />
                {prerequisiteMsg}
              </p>
            )}

            {!isLocked && (
              <div className="flex items-center gap-1 mt-1.5 text-xs text-primary">
                <span>
                  {status === 'submitted'
                    ? 'Review submission'
                    : status === 'completed'
                    ? 'View completed'
                    : status === 'in_progress'
                    ? 'Continue working'
                    : 'Start section'}
                </span>
                <RiArrowRightLine className="h-3 w-3" />
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
