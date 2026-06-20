import { Briefcase, FileText } from 'lucide-react'

export default function CareersPage() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-forest to-forest-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Briefcase className="h-16 w-16 text-gold mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Careers
          </h1>
          <p className="text-xl text-cream-light max-w-3xl mx-auto">
            Join our team and help empower flower farm workers across Kenya
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-cream rounded-lg p-12 shadow-md">
            <FileText className="h-16 w-16 text-muted mx-auto mb-4" />
            <h2 className="text-2xl font-heading font-bold text-forest mb-4">
              No Current Openings
            </h2>
            <p className="text-muted text-lg mb-6">
              We don't have any open positions at the moment, but we're always looking for talented individuals to join our team.
            </p>
            <p className="text-muted">
              Check back soon or send your CV to{' '}
              <a href="mailto:hyperflorasacco@gmail.com" className="text-bloom hover:underline">
                hyperflorasacco@gmail.com
              </a>
              {' '}for future opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-forest mb-8 text-center">
            Why Work With Us?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                Make an Impact
              </h3>
              <p className="text-muted">
                Help empower flower farm workers and their families through financial inclusion.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                Growth Opportunities
              </h3>
              <p className="text-muted">
                Develop your skills in a growing SACCO with training and career advancement.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                Community Focus
              </h3>
              <p className="text-muted">
                Be part of a mission-driven organization that puts members first.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                Competitive Benefits
              </h3>
              <p className="text-muted">
                Enjoy competitive compensation and benefits as a valued team member.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
