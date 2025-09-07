import { Skeleton } from "@/components/ui/skeleton"
import { RentifySpinner } from "@/components/ui/loading-spinner"

export function CarDetailsLoading() {
  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-[400px] w-full rounded-xl" />
          <div className="grid grid-cols-4 gap-4">
            <Skeleton className="h-20 w-full rounded-lg" />
            <Skeleton className="h-20 w-full rounded-lg" />
            <Skeleton className="h-20 w-full rounded-lg" />
            <Skeleton className="h-20 w-full rounded-lg" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Skeleton className="h-24 w-full rounded-lg" />
            <Skeleton className="h-24 w-full rounded-lg" />
            <Skeleton className="h-24 w-full rounded-lg" />
            <Skeleton className="h-24 w-full rounded-lg" />
          </div>
        </div>
        <div>
          <Skeleton className="h-[500px] w-full rounded-xl" />
        </div>
      </div>
    </div>
  )
}

export function CarsGridLoading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array(6)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
            <Skeleton className="h-48 w-full" />
            <div className="p-4 space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <div className="flex justify-between">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/4" />
              </div>
              <div className="flex justify-between pt-4">
                <Skeleton className="h-5 w-1/4" />
                <Skeleton className="h-10 w-1/3 rounded-md" />
              </div>
            </div>
          </div>
        ))}
    </div>
  )
}

export function BookingsLoading() {
  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <Skeleton className="h-10 w-40 rounded-md" />
      </div>

      <Skeleton className="h-12 w-full mb-8 rounded-md" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array(3)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
              <Skeleton className="h-48 w-full" />
              <div className="p-4 space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <div className="flex items-start gap-2">
                  <Skeleton className="h-4 w-4 rounded-full" />
                  <div className="space-y-1 flex-1">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="h-4 w-4 rounded-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <div className="pt-2 border-t border-neutral-200 dark:border-neutral-700">
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                </div>
              </div>
              <div className="p-4 pt-0">
                <Skeleton className="h-10 w-full rounded-md" />
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}

export function FullPageLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-neutral-950">
      <div className="text-center">
        <RentifySpinner size="xl" className="text-primary" />
        <h2 className="mt-4 text-xl font-semibold text-neutral-900 dark:text-neutral-100">Loading...</h2>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">Please wait while we prepare your experience.</p>
      </div>
    </div>
  )
}

export function CarSearchLoading() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <RentifySpinner size="lg" className="text-primary mb-4" />
      <h2 className="text-lg font-medium text-neutral-800 dark:text-neutral-100">Searching for cars...</h2>
      <p className="text-neutral-500 dark:text-neutral-400">Please wait while we fetch the latest results.</p>
    </div>
  );
}

export function SearchLoadingState() {
  return (
    <div className="flex items-center justify-center py-8">
      <RentifySpinner size="md" className="text-primary mr-2" />
      <span className="text-neutral-700 dark:text-neutral-200">Loading search results...</span>
    </div>
  );
}