'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SECTIONS, getPrerequisiteMessage } from '@/lib/courseData';
import { UserProgress, SectionStatus } from '@/lib/types';
import {
  RiLockLine,
  RiCheckLine,
  RiEditLine,
  RiSendPlaneLine,
  RiBookOpenLine,
  RiArrowRightLine,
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
        className: 'opacity-60',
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
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Sections</h1>
        <p className="text-sm text-muted-foreground">
          Complete sections 1-4 in order, then 5-10 in any order
        </p>
      </div>

      {/* Sequential sections notice */}
      <div className="text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
        Sections 1-4 are sequential prerequisites. Sections 5-10 unlock after completing Section 4.
      </div>

      <div className="space-y-3">
        {SECTIONS.map((section) => {
          const status = progress.sectionStatuses[section.id];
          const config = getStatusConfig(status);
          const StatusIcon = config.icon;
          const isLocked = status === 'locked';
          const prerequisiteMsg = isLocked ? getPrerequisiteMessage(section.id) : '';

          return (
            <Card
              key={section.id}
              className={`transition-all ${config.className} ${
                isLocked
                  ? 'cursor-not-allowed'
                  : 'cursor-pointer hover:shadow-md hover:border-primary/30'
              }`}
              onClick={() => {
                if (!isLocked) onSelectSection(section.id);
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
                    ) : (
                      section.id
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {section.subtitle}
                        </p>
                        <p className="font-medium text-sm mt-0.5">{section.title}</p>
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
                            : 'Open section'}
                        </span>
                        <RiArrowRightLine className="h-3 w-3" />
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
