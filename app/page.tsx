'use client';

import dynamic from 'next/dynamic';

const NeoPaleoismApp = dynamic(() => import('@/components/NeoPaleoismApp'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-2">
        <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  ),
});

export default function Page() {
  return <NeoPaleoismApp />;
}
