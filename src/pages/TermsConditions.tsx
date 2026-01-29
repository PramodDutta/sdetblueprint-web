import PolicyLayout from '@/components/PolicyLayout';

export default function TermsConditions() {
  return (
    <PolicyLayout title="Terms and Conditions" lastUpdated="January 29, 2026">
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">1. Agreement to Terms</h2>
          <p className="mb-4">
            These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and SDETBlueprint ("we," "us" or "our"), concerning your access to and use of the sdetblueprint.com website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").
          </p>
          <p>
            You agree that by accessing the Site, you have read, understood, and agreed to be bound by all of these Terms and Conditions. If you do not agree with all of these Terms and Conditions, then you are expressly prohibited from using the Site and you must discontinue use immediately.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">2. Intellectual Property Rights</h2>
          <p className="mb-4">
            Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws and various other intellectual property rights.
          </p>
          <p>
            The Content and the Marks are provided on the Site "AS IS" for your information and personal use only. Except as expressly provided in these Terms and Conditions, no part of the Site and no Content or Marks may be copied, reproduced, aggregated, republished, uploaded, posted, publicly displayed, encoded, translated, transmitted, distributed, sold, licensed, or otherwise exploited for any commercial purpose whatsoever, without our express prior written permission.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">3. User Representations</h2>
          <p className="mb-4">By using the Site, you represent and warrant that:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>All registration information you submit will be true, accurate, current, and complete</li>
            <li>You will maintain the accuracy of such information and promptly update such registration information as necessary</li>
            <li>You have the legal capacity and you agree to comply with these Terms and Conditions</li>
            <li>You are not a minor in the jurisdiction in which you reside</li>
            <li>You will not access the Site through automated or non-human means, whether through a bot, script, or otherwise</li>
            <li>You will not use the Site for any illegal or unauthorized purpose</li>
            <li>Your use of the Site will not violate any applicable law or regulation</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">4. Course Enrollment and Access</h2>
          <p className="mb-4">
            By enrolling in our courses, you agree to pay the specified fees and provide accurate billing information. Course access will be granted upon receipt of payment. You acknowledge that you are solely responsible for completing the course materials at your own pace. Course access may be limited to a specified duration as described in the specific course details.
          </p>
          <p>
            SDETBlueprint reserves the right to cancel, modify, or update course content or availability at any time. In such events, we will make reasonable efforts to notify enrolled students.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">5. Payment and Refund Policy</h2>
          <p className="mb-4">
            All purchases are subject to our Refund Policy, which can be found on our website. We use trusted third-party payment processing services, and we do not store your complete payment information. By providing your payment details, you agree to the terms and privacy policy of these third-party providers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">6. Limitation of Liability</h2>
          <p>
            In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site, even if we have been advised of the possibility of such damages.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">7. Contact Us</h2>
          <p className="mb-4">If you have any questions about these Terms and Conditions, please contact us at:</p>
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
