export default function TermsOfService() {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      <p className="mb-4">
        By booking a car with Rentify, you agree to the following terms and
        conditions. Please read them carefully before proceeding with your
        booking.
      </p>
      <h2 className="text-xl font-semibold mt-8 mb-2">1. Booking Agreement</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>
          All bookings are subject to availability and approval by the car owner
          or platform admin.
        </li>
        <li>
          You must provide accurate personal and payment information during the
          booking process.
        </li>
        <li>
          Bookings are not confirmed until payment is successfully processed and
          you receive a confirmation notification.
        </li>
      </ul>
      <h2 className="text-xl font-semibold mt-8 mb-2">
        2. User Responsibilities
      </h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>
          You are responsible for returning the car in the same condition as
          received, on time, and with the agreed fuel level.
        </li>
        <li>
          Any damage, late returns, or violations of traffic laws may result in
          additional charges or penalties.
        </li>
        <li>
          It is your responsibility to review the car details, insurance
          coverage, and cancellation policy before booking.
        </li>
      </ul>
      <h2 className="text-xl font-semibold mt-8 mb-2">
        3. Payment & Cancellations
      </h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>
          All payments are processed securely via Paystack. Your card details
          are never stored on our servers.
        </li>
        <li>
          Cancellations may be subject to fees as outlined in the booking
          policy. Refunds, if applicable, will be processed promptly.
        </li>
      </ul>
      <h2 className="text-xl font-semibold mt-8 mb-2">4. Platform Rights</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>
          Rentify reserves the right to cancel bookings, suspend accounts, or
          refuse service in cases of fraud, abuse, or policy violations.
        </li>
        <li>
          We may update these terms at any time. Continued use of the platform
          constitutes acceptance of the latest terms.
        </li>
      </ul>
      <h2 className="text-xl font-semibold mt-8 mb-2">5. Contact & Support</h2>
      <p className="mb-4">
        For questions or support, please contact our team via the support page
        or email provided in the app footer.
      </p>
      <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-400 text-blue-900 rounded">
        <strong>Important:</strong> Booking a car with Rentify means you accept
        responsibility for the vehicle during your rental period. Please drive
        safely, respect the owner’s property, and adhere to all local laws.
      </div>
    </div>
  );
}
