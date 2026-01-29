import PolicyLayout from '@/components/PolicyLayout';

export default function RefundPolicy() {
  return (
    <PolicyLayout title="Refund Policy" lastUpdated="January 29, 2026">
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Refund Policy Overview</h2>
          <p>
            Thank you for choosing SDETBlueprint. We are committed to providing high-quality educational content and services. We understand that circumstances may arise where you need to request a refund, and we have established this policy to address such situations.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Eligibility for Refunds</h2>
          <p className="mb-4">Refund requests are evaluated on a case-by-case basis and are subject to the following conditions:</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">7-Day Money-Back Guarantee</h2>
          <p className="mb-4">
            For our self-paced digital courses, we offer a 7-day money-back guarantee from the date of purchase. If you are not satisfied with the course content within the first 7 days of enrollment, you may request a full refund by contacting our support team at refunds@sdetblueprint.com.
          </p>
          <p className="mb-4">To be eligible for a refund under our 7-day guarantee, the following conditions must be met:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>You have completed no more than 20% of the course content.</li>
            <li>You have not downloaded course materials beyond the first module.</li>
            <li>You provide specific feedback about why the course did not meet your expectations.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Live Training Programs</h2>
          <p className="mb-4">For our live training programs and cohort-based courses:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Full refunds are available up to 14 days before the program start date.</li>
            <li>50% refunds are available between 14 days and 7 days before the program start date.</li>
            <li>No refunds are issued within 7 days of the program start date or after the program has begun.</li>
            <li>In exceptional circumstances (e.g., medical emergencies), refund requests may be considered on a case-by-case basis.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Non-Refundable Items</h2>
          <p className="mb-4">The following purchases are non-refundable:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Individual coaching sessions that have already been conducted</li>
            <li>One-time consulting services</li>
            <li>Special event tickets (unless the event is canceled by SDETBlueprint)</li>
            <li>Custom-designed training programs</li>
            <li>Downloadable resources and materials once they have been accessed or downloaded</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">How to Request a Refund</h2>
          <p className="mb-4">To request a refund, please follow these steps:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Send an email to refunds@sdetblueprint.com with the subject line "Refund Request - [Your Full Name]"</li>
            <li>Include your order number, the name of the course or service purchased, the date of purchase, and the reason for requesting a refund</li>
            <li>Our support team will respond within 2-3 business days with a decision or a request for additional information</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Refund Processing</h2>
          <p className="mb-4">Once a refund is approved:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Refunds will be processed using the original payment method when possible</li>
            <li>Refunds typically take 5-10 business days to process, depending on your financial institution</li>
            <li>You will receive an email confirmation when your refund has been processed</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Changes to This Policy</h2>
          <p>
            SDETBlueprint reserves the right to modify this refund policy at any time. Changes will be effective immediately upon posting to our website. It is your responsibility to review our refund policy periodically.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Contact Us</h2>
          <p className="mb-4">If you have any questions about our refund policy, please contact us at:</p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p><strong>Email:</strong> refunds@sdetblueprint.com</p>
            <p><strong>Address:</strong></p>
            <p>SDETBlueprint</p>
            <p>Bangalore, India</p>
          </div>
        </section>
      </div>
    </PolicyLayout>
  );
}
