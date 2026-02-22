'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { UserProgress } from '@/lib/types';
import {
  RiUserLine,
  RiShieldLine,
  RiLeafLine,
  RiLockLine,
  RiCheckDoubleLine,
  RiSettings3Line,
} from 'react-icons/ri';

interface ProfileTabProps {
  progress: UserProgress;
  completedCount: number;
  certLabel: string;
  onToggleAdminMode: () => void;
  onToggleNaturepunksInterest: () => void;
}

export function ProfileTab({
  progress,
  completedCount,
  certLabel,
  onToggleAdminMode,
  onToggleNaturepunksInterest,
}: ProfileTabProps) {
  const progressPercent = (completedCount / 10) * 100;
  const isCertified = completedCount === 10;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <RiUserLine className="h-5 w-5 text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Your progress and settings
        </p>
      </div>

      {/* Certification Status */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium">Practitioner Track</CardTitle>
          <CardDescription className="text-xs">A-Level Coursework</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Status badge */}
            <div className="flex items-center gap-2">
              {isCertified ? (
                <RiCheckDoubleLine className="h-5 w-5 text-primary" />
              ) : (
                <RiLeafLine className="h-5 w-5 text-muted-foreground" />
              )}
              <span className={`text-sm font-medium ${isCertified ? 'text-primary' : ''}`}>
                {certLabel}
              </span>
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <Progress value={progressPercent} className="h-2" />
              <p className="text-xs text-muted-foreground">
                {completedCount} of 10 sections completed
              </p>
            </div>

            {/* Section status summary */}
            <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
              {Array.from({ length: 10 }, (_, i) => {
                const id = i + 1;
                const status = progress.sectionStatuses[id];
                return (
                  <div
                    key={id}
                    className={`h-8 rounded-md flex items-center justify-center text-xs font-medium ${
                      status === 'completed'
                        ? 'bg-primary text-primary-foreground'
                        : status === 'submitted'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                        : status === 'available' || status === 'in_progress'
                        ? 'bg-secondary text-secondary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                    title={`Section ${id}: ${status}`}
                  >
                    {id}
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Future Tracks */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Other Tracks</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-between">
                <span>Mentor / Guide</span>
                <Badge variant="outline" className="text-[10px]">
                  Coming later
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Elder</span>
                <Badge variant="outline" className="text-[10px]">
                  Coming later
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Settings */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <RiSettings3Line className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-base font-medium">Settings</h2>
        </div>
      </div>

      {/* Admin Mode */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <RiShieldLine className="h-4 w-4 text-muted-foreground" />
                <Label htmlFor="admin-mode" className="text-sm font-medium cursor-pointer">
                  Admin Mode (local)
                </Label>
              </div>
              <p className="text-xs text-muted-foreground">
                Enables marking submitted sections as Completed, simulating instructor grading.
              </p>
            </div>
            <Switch
              id="admin-mode"
              checked={progress.adminMode}
              onCheckedChange={onToggleAdminMode}
            />
          </div>
        </CardContent>
      </Card>

      {/* Naturepunks Section Placeholder */}
      <Card className="border-dashed">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <RiLockLine className="h-4 w-4" />
              <span className="text-sm font-medium">
                Naturepunks Section
              </span>
              <Badge variant="outline" className="text-[10px]">
                Locked
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              An invitation-only section is planned for the Naturepunks ecosystem.
              This area will unlock in a future update.
            </p>

            <Separator />

            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <Label
                  htmlFor="naturepunks-interest"
                  className="text-sm font-medium cursor-pointer"
                >
                  I&apos;m interested in Naturepunks eligibility
                </Label>
                <p className="text-xs text-muted-foreground">
                  Express your interest. No action will be taken yet -- this is a placeholder for future invite logic.
                </p>
              </div>
              <Switch
                id="naturepunks-interest"
                checked={progress.naturepunksInterest}
                onCheckedChange={onToggleNaturepunksInterest}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
