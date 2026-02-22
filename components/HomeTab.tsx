'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SECTIONS } from '@/lib/courseData';
import { UserProgress } from '@/lib/types';
import { RiLeafLine, RiArrowRightLine, RiBookOpenLine } from 'react-icons/ri';

interface HomeTabProps {
  progress: UserProgress;
  completedCount: number;
  nextRecommended: number | null;
  certLabel: string;
  onNavigateToSection: (sectionId: number) => void;
  onNavigateToLearn: () => void;
}

export function HomeTab({
  progress,
  completedCount,
  nextRecommended,
  certLabel,
  onNavigateToSection,
  onNavigateToLearn,
}: HomeTabProps) {
  const nextSection = nextRecommended ? SECTIONS.find((s) => s.id === nextRecommended) : null;
  const progressPercent = (completedCount / 10) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <RiLeafLine className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight">NeoPaleoism Learning</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Self-directed coursework for the Practitioner track
        </p>
      </div>

      {/* Progress Card */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium">Practitioner Progress</CardTitle>
            <Badge
              variant={completedCount === 10 ? 'default' : 'secondary'}
              className="text-xs"
            >
              {certLabel}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Progress value={progressPercent} className="h-2" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{completedCount} of 10 sections completed</span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Recommended Section */}
      {nextSection ? (
        <Card className="border-primary/30 bg-accent/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">Continue Learning</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                  {nextSection.subtitle}
                </p>
                <p className="font-medium mt-0.5">{nextSection.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{nextSection.description}</p>
              </div>
              <Button
                onClick={() => onNavigateToSection(nextSection.id)}
                className="w-full gap-2"
              >
                {progress.sectionStatuses[nextSection.id] === 'submitted'
                  ? 'Review Submission'
                  : progress.sectionStatuses[nextSection.id] === 'in_progress'
                  ? 'Continue Section'
                  : 'Start Section'}
                <RiArrowRightLine className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : completedCount === 10 ? (
        <Card className="border-primary/30 bg-accent/30">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <RiLeafLine className="h-8 w-8 text-primary mx-auto" />
              <p className="font-semibold">All sections complete</p>
              <p className="text-sm text-muted-foreground">
                You have completed the Practitioner track.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {/* Quick Link to All Sections */}
      <Button
        variant="outline"
        onClick={onNavigateToLearn}
        className="w-full gap-2"
      >
        <RiBookOpenLine className="h-4 w-4" />
        View All Sections
      </Button>

      {/* Track Info */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Learning Tracks</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Practitioner (A-level)</span>
                <Badge variant={completedCount === 10 ? 'default' : 'outline'} className="text-xs">
                  {completedCount === 10 ? 'Complete' : 'Active'}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Mentor / Guide</span>
                <span className="text-xs">Coming later</span>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Elder</span>
                <span className="text-xs">Coming later</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
