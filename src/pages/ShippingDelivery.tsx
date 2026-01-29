import PolicyLayout from '@/components/PolicyLayout';

export default function ShippingDelivery() {
  return (
    <PolicyLayout title="Shipping & Delivery Policy" lastUpdated="January 29, 2026">
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Digital Product Delivery</h2>
          <p>
            At SDETBlueprint, we deliver all our course content digitally. Our delivery methods are designed to provide you with immediate access to your purchased courses and materials.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Immediate Access</h2>
          <p>
            Upon successful payment and enrollment, you will receive immediate access to your course through our online learning platform. There is no physical shipping involved as all our products are digital.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Delivery Methods</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Online Learning Platform:</strong> Most course content is accessible directly through our secure learning platform after login.
            </li>
            <li>
              <strong>Google Drive:</strong> Supplementary materials, templates, and project files are often delivered via shared Google Drive folders. Access links will be provided in your course dashboard.
            </li>
            <li>
              <strong>Email:</strong> Important course updates, access information, and additional resources may be sent to the email address associated with your account.
            </li>
            <li>
              <strong>Direct Download:</strong> Certain course materials may be available as direct downloads from our secure servers.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Delivery Timeframe</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Instant Access:</strong> Access to the main course content is provided immediately after successful payment processing.
            </li>
            <li>
              <strong>Supplementary Materials:</strong> Additional resources like Google Drive folders are typically shared within 24 hours of purchase.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Access Duration</h2>
          <p>
            Unless otherwise specified, you will have lifetime access to your purchased course content, allowing you to learn at your own pace and revisit materials whenever needed.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Technical Requirements</h2>
          <p className="mb-4">To access our courses, you'll need:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>A stable internet connection</li>
            <li>A modern web browser (Chrome, Firefox, Safari, or Edge)</li>
            <li>A Google account for accessing Google Drive materials</li>
            <li>PDF reader for downloadable resources</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Delivery Issues</h2>
          <p>
            If you encounter any difficulties accessing your course or materials after purchase, please contact our support team at support@sdetblueprint.com. We aim to resolve all access issues within 24 hours.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Physical Products</h2>
          <p>
            From time to time, we may offer physical products such as merchandise or printed course materials. For these items, shipping times and costs will be clearly communicated at the time of purchase. Delivery typically takes 5-10 business days within India and 10-20 business days for international orders.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">Contact Us</h2>
          <p className="mb-4">If you have any questions about our shipping and delivery policy, please contact us at:</p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p><strong>Email:</strong> support@sdetblueprint.com</p>
            <p><strong>Address:</strong></p>
            <p>SDETBlueprint</p>
            <p>Bangalore, India</p>
          </div>
        </section>
      </div>
    </PolicyLayout>
  );
}
