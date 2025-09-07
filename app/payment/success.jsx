export default function PaymentSuccess() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 dark:bg-green-900">
      <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8 flex flex-col items-center">
        <svg
          className="h-16 w-16 text-green-500 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
        <h1 className="text-3xl font-bold mb-2 text-green-700 dark:text-green-300">
          Payment Successful!
        </h1>
        <p className="text-lg text-neutral-700 dark:text-neutral-200 mb-4">
          Thank you for your booking. Your payment was received successfully.
        </p>
        <a
          href="/"
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}
