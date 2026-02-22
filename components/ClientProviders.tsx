'use client'

import dynamic from 'next/dynamic'
import React from 'react'

const ErrorBoundary = dynamic(() => import('@/components/ErrorBoundary'), { ssr: false })
const AgentInterceptorProvider = dynamic(
  () => import('@/components/AgentInterceptorProvider').then((mod) => mod.default || mod),
  { ssr: false }
)

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <AgentInterceptorProvider>
        {children}
      </AgentInterceptorProvider>
    </ErrorBoundary>
  )
}
