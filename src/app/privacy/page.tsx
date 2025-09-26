export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="font-headline text-4xl font-bold text-foreground mb-6">Privacy Policy</h1>
        
        <div className="prose prose-invert prose-lg text-foreground/80 mx-auto">
          <p><strong>Last Updated: {new Date().toLocaleDateString()}</strong></p>
          
          <h2 className="font-headline">1. Introduction</h2>
          <p>
            Welcome to Her Private World. We are committed to protecting your privacy and ensuring that your personal data is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, and protect your information.
          </p>

          <h2 className="font-headline">2. Data We Collect</h2>
          <p>
            We only collect the data necessary to provide our service. This includes:
          </p>
          <ul>
            <li><strong>Account Information:</strong> Your email address and a secure password for account creation and login.</li>
            <li><strong>Subscription Status:</strong> Information about your current subscription plan and its status.</li>
            <li><strong>Payment Information:</strong> We use Stripe for payment processing. We do not store your full credit card details. Stripe provides us with a secure token to manage your subscription.</li>
          </ul>

          <h2 className="font-headline">3. How We Use Your Data</h2>
          <p>
            Your data is used for the following purposes:
          </p>
          <ul>
            <li>To provide, maintain, and improve our services.</li>
            <li>To process your subscription payments securely.</li>
            <li>To communicate with you about your account or our services.</li>
          </ul>

          <h2 className="font-headline">4. Data Sharing and Selling</h2>
          <p>
            We never sell your personal data to third parties. We do not share your viewing history or any personal information with anyone, except as required by law.
          </p>

          <h2 className="font-headline">5. Your Rights</h2>
          <p>
            Under GDPR and UK data protection laws, you have the right to access, rectify, or request deletion of your personal data. You can request data deletion at any time by contacting us at support@yourdomain.com.
          </p>

          <h2 className="font-headline">6. Age Requirement</h2>
          <p>
            All users must be 18 years of age or older. By subscribing, you confirm that you meet this requirement.
          </p>

          <h2 className="font-headline">7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
          </p>

          <p>
            By using our service, you agree to our Terms of Service and this Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
