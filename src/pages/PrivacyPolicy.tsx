import PolicyLayout from '@/components/PolicyLayout';

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="January 29, 2026">
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">1. Introduction</h2>
          <p className="mb-4">
            Welcome to SDETBlueprint ("we," "our," or "us"). We are committed to protecting your privacy and your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website sdetblueprint.com, including any other media form, media channel, mobile website, or mobile application related or connected thereto (collectively, the "Site").
          </p>
          <p>
            Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy, please do not access the Site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">2. Information We Collect</h2>
          <p className="mb-4">We may collect information about you in various ways, including:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Personal Data:</strong> Personally identifiable information such as your name, email address, telephone number, and other details when you register on our Site, place an order, or participate in any form submission.
            </li>
            <li>
              <strong>Financial Information:</strong> Payment and billing information when you enroll in our courses. All payment information is stored by our payment processor, and you are encouraged to review their privacy policy.
            </li>
            <li>
              <strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, browser type, operating system, access times, and the pages you have viewed.
            </li>
            <li>
              <strong>Data From Social Networks:</strong> Information from social networking sites, such as name, your profile picture, gender, age range, and email address, if you connect your account to such social networks.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">3. How We Use Your Information</h2>
          <p className="mb-4">We may use the information we collect about you to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, operate, and maintain our website and services</li>
            <li>Process and complete transactions, and send related information including transaction confirmations and invoices</li>
            <li>Send administrative information to you, such as changes to our terms, conditions, and policies</li>
            <li>Respond to your comments or inquiries</li>
            <li>Send you marketing and promotional communications</li>
            <li>Conduct research and analysis to improve our courses and services</li>
            <li>Monitor and analyze usage and trends to improve your experience with the Site</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">4. Sharing of Your Information</h2>
          <p className="mb-4">We may share your information in the following situations:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>With service providers who perform services for us</li>
            <li>To comply with legal obligations</li>
            <li>To protect and defend our rights and property</li>
            <li>With your consent or at your direction</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">5. Cookies and Web Beacons</h2>
          <p>
            We may use cookies, web beacons, tracking pixels, and other tracking technologies on the Site to help customize the Site and improve your experience. Most browsers are set to accept cookies by default. You can remove or reject cookies, but be aware that such action could affect the availability and functionality of the Site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">6. Security of Your Information</h2>
          <p>
            We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-[#0a1628] mb-4">7. Contact Us</h2>
          <p className="mb-4">If you have questions or concerns about this Privacy Policy, please contact us at:</p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p><strong>Email:</strong> privacy@sdetblueprint.com</p>
            <p><strong>Address:</strong></p>
            <p>SDETBlueprint</p>
            <p>Bangalore, India</p>
          </div>
        </section>
      </div>
    </PolicyLayout>
  );
}
