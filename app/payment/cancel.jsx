export default function PaymentCancel() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 dark:bg-red-900">
      <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8 flex flex-col items-center">
        <svg
          className="h-16 w-16 text-red-500 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
        <h1 className="text-3xl font-bold mb-2 text-red-700 dark:text-red-300">
          Payment Cancelled
        </h1>
        <p className="text-lg text-neutral-700 dark:text-neutral-200 mb-4">
          Your payment was not completed. You can try again or contact support
          if you need help.
        </p>
        <a
          href="/"
          className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}
