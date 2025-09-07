export default function PaymentCancel() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-50/80 via-amber-50/60 to-white dark:from-neutral-900 dark:via-orange-950/30 dark:to-neutral-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.05),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(245,158,11,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_80%,rgba(245,158,11,0.05),transparent_50%)]"></div>

      <div className="relative z-10 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-neutral-800/50 p-12 flex flex-col items-center max-w-lg w-full mx-4">
        {/* Cancel icon */}
        <div className="relative mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
            <svg
              className="h-12 w-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-400 bg-clip-text text-transparent">
            Payment Cancelled
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-300 mb-2">
            Your payment was not completed. You can try again or contact support
            if you need help.
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            No charges were made to your account.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <a
            href="/"
            className="flex-1 px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white rounded-2xl font-semibold text-center transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Back to Home
          </a>
          <a
            href="/cars"
            className="flex-1 px-8 py-3 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-xl font-medium text-center transition-all duration-200"
          >
            Browse Cars
          </a>
        </div>

        {/* Additional help */}
        <div className="mt-6 w-full">
          <a
            href="/contact"
            className="w-full px-8 py-3 border-2 border-orange-200 dark:border-orange-800 hover:border-orange-300 dark:hover:border-orange-700 text-orange-600 dark:text-orange-400 rounded-xl font-medium text-center transition-all duration-200 block"
          >
            Need Help? Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
