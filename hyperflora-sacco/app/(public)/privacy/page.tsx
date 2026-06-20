import { Shield } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-forest to-forest-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="h-16 w-16 text-gold mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Privacy Policy & Terms of Use
          </h1>
          <p className="text-xl text-cream-light max-w-3xl mx-auto">
            Our commitment to protecting your information
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-heading font-bold text-forest mb-4">
              Terms of Use
            </h2>

            <h3 className="text-2xl font-sub font-semibold text-forest mt-8 mb-3">
              1. Using This Website
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              This website is provided by Hyperflora Regulated NWDT Society Ltd (SASRA CS/NO 12760) 
              for informational purposes. By accessing this site, you agree to use it responsibly and 
              in accordance with Kenyan laws and regulations.
            </p>

            <h3 className="text-2xl font-sub font-semibold text-forest mt-8 mb-3">
              2. Not Official Advice
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              Information on this website is for general guidance only and should not be considered 
              official financial or legal advice. For specific questions about your account, loans, 
              or financial planning, please contact our office directly.
            </p>

            <h3 className="text-2xl font-sub font-semibold text-forest mt-8 mb-3">
              3. Member Login & Confidentiality
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              When accessing the member portal, you are responsible for maintaining the confidentiality 
              of your login credentials. Do not share your password with anyone. Hyperflora SACCO will 
              never ask for your password via email or phone.
            </p>

            <h3 className="text-2xl font-sub font-semibold text-forest mt-8 mb-3">
              4. Loan Applications Online
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              Submitting a loan application through this website does not guarantee automatic approval. 
              All loan applications are subject to review by the Credit Committee and must meet our 
              eligibility requirements and lending policies.
            </p>

            <h3 className="text-2xl font-sub font-semibold text-forest mt-8 mb-3">
              5. Data Protection
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              Hyperflora SACCO is committed to protecting your personal information in accordance with 
              the Kenya Data Protection Act, 2019. We collect and process your data only for purposes 
              related to your membership, savings, loans, and communication about SACCO services.
            </p>

            <h4 className="text-xl font-sub font-semibold text-forest mt-6 mb-2">
              Information We Collect:
            </h4>
            <ul className="list-disc pl-6 text-muted space-y-2 mb-4">
              <li>Personal identification (name, ID number, contact details)</li>
              <li>Employment information (employer, payslips)</li>
              <li>Financial information (savings, loans, transactions)</li>
              <li>Communication records (emails, phone calls, forms)</li>
            </ul>

            <h4 className="text-xl font-sub font-semibold text-forest mt-6 mb-2">
              How We Use Your Information:
            </h4>
            <ul className="list-disc pl-6 text-muted space-y-2 mb-4">
              <li>Processing membership applications and managing your account</li>
              <li>Evaluating and processing loan applications</li>
              <li>Communicating SACCO updates, AGM notices, and important information</li>
              <li>Complying with SASRA regulations and legal requirements</li>
              <li>Preventing fraud and ensuring account security</li>
            </ul>

            <h4 className="text-xl font-sub font-semibold text-forest mt-6 mb-2">
              Your Rights:
            </h4>
            <ul className="list-disc pl-6 text-muted space-y-2 mb-4">
              <li>Access your personal information held by the SACCO</li>
              <li>Request correction of inaccurate information</li>
              <li>Withdraw consent for non-essential communications</li>
              <li>Lodge a complaint with the Office of the Data Protection Commissioner</li>
            </ul>

            <h3 className="text-2xl font-sub font-semibold text-forest mt-8 mb-3">
              6. Cookie Policy
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              This website uses minimal cookies to ensure proper functionality and user experience. 
              We do not use tracking cookies or share your data with third-party advertisers. 
              Essential cookies include session management for the member portal and form submission tokens.
            </p>

            <h3 className="text-2xl font-sub font-semibold text-forest mt-8 mb-3">
              7. Security
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              We implement industry-standard security measures to protect your information, including 
              encryption, secure servers, and regular security audits. However, no online system is 
              100% secure. Please help us protect your account by using strong passwords and keeping 
              your login credentials confidential.
            </p>

            <h3 className="text-2xl font-sub font-semibold text-forest mt-8 mb-3">
              8. Changes to This Policy
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              Hyperflora SACCO reserves the right to update this privacy policy and terms of use. 
              Any changes will be posted on this page with an updated revision date. Continued use 
              of this website after changes constitutes acceptance of the updated terms.
            </p>

            <div className="bg-cream rounded-lg p-6 mt-8">
              <h3 className="text-xl font-sub font-semibold text-forest mb-3">
                Contact Us About Privacy
              </h3>
              <p className="text-muted mb-3">
                If you have questions about this privacy policy or how we handle your information:
              </p>
              <ul className="text-muted space-y-2">
                <li><strong>Phone:</strong> {process.env.NEXT_PUBLIC_SACCO_PHONE || '+254 757 701 852'}</li>
                <li><strong>Email:</strong> hyperflorasacco@gmail.com</li>
                <li><strong>SASRA Registration:</strong> {process.env.NEXT_PUBLIC_SASRA_REG || 'CS/NO 12760'}</li>
              </ul>
            </div>

            <p className="text-sm text-muted mt-8 italic">
              Last Updated: June 10, 2026
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
