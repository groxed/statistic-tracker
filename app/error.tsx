
'use client'

import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string }
  retry: () => void
}) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle className="size-8" />
        </div>

        <h2 className="text-2xl font-semibold tracking-tight">
          Something went wrong
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          An unexpected error occurred. Please try again.
        </p>

        {process.env.NODE_ENV === 'development' && (
          <pre className="min-w-[70vw] mt-6 w-full overflow-x-auto rounded-lg border bg-muted/50 p-4 text-left text-xs text-muted-foreground">
            {error.message}
          </pre>
        )}

        <Button onClick={retry} className="mt-8 gap-2">
          <RefreshCw className="size-4" />
          Try again
        </Button>
      </div>
    </div>
  )
}
