'use client'

import { motion } from 'framer-motion'
import { Users, Award } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const boardMembers = [
  { name: 'Andrew Fernandes', role: 'Chairman of the Board', initials: 'AF' },
  { name: 'Peterson Thuita', role: 'Vice Chairman', initials: 'PT' },
  { name: 'Zilper Otieno', role: 'Treasurer', initials: 'ZO' },
  { name: 'Peter Kayai', role: 'Secretary', initials: 'PK' },
  { name: 'Geoffrey Ayili', role: 'Board Member', initials: 'GA' },
  { name: 'Joseph Wahome', role: 'Board Member', initials: 'JW' },
]

const creditCommittee = [
  { name: 'Dennis Rotich', role: 'Credit Chairperson', initials: 'DR' },
  { name: 'Kevin Otieno', role: 'Credit Member', initials: 'KO' },
  { name: 'Jane Nkatha', role: 'Credit Secretary', initials: 'JN' },
]

const management = [
  { name: 'Peninah Kithinji', role: 'SACCO Administrator', initials: 'PK' },
  { name: 'Moses Gichohi', role: 'SACCO Clerk', initials: 'MG' },
]

const supervisory = [
  { name: 'Samuel Kamau', role: 'Chair', initials: 'SK' },
  { name: 'Mary Kaane', role: 'Secretary & Flower Source Delegate', initials: 'MK' },
  { name: 'Stanley Rotich', role: 'Member', initials: 'SR' },
]

const delegates = {
  'Kariki Molo': ['Mary Jeptoo', 'Evans Makendo', 'Hilda Rotich'],
  'Kariki Thika': ['Lewis Komen', 'Risper Miroro', 'Joash Nyayiemi'],
  'Kariki Naivasha': ['Deborah Osuku', 'Newton Muyokha Amulavu', 'Geoffrey Ayili'],
  'Carzan KS': ['Patrick Oluoch', 'Stephen Wanjala', 'Paul Nyamweya', 'Eglen Mutimba', 'Mercy Nyambura'],
  'Carzan ST': ['Moses Menge', 'Hannah Kariuki'],
  'Carzan MR': ['Peter Mutua', 'Maureen Cherop', 'Stephen Nderitu'],
}

function LeaderCard({ name, role, initials }: { name: string; role: string; initials: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -10,
        scale: 1.05,
        rotateZ: 2,
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      viewport={{ once: true }}
      className="bg-white rounded-lg p-6 shadow-md hover:shadow-2xl transition-all text-center cursor-pointer relative overflow-hidden group"
    >
      {/* Highlight effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-bloom/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Animated border glow */}
      <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-bloom/30 transition-all duration-300" />
      
      <motion.div 
        className="w-20 h-20 rounded-full bg-forest text-bloom font-bold text-2xl flex items-center justify-center mx-auto mb-4 relative z-10"
        whileHover={{ 
          scale: 1.1,
          rotate: 360,
          backgroundColor: "#7B2D8B",
          color: "#ffffff",
          transition: { duration: 0.6, type: "spring" }
        }}
      >
        {initials}
      </motion.div>
      
      <motion.h3 
        className="font-sub font-semibold text-forest text-lg mb-1 relative z-10"
        whileHover={{ scale: 1.05, color: "#7B2D8B" }}
      >
        {name}
      </motion.h3>
      <p className="text-muted text-sm relative z-10">{role}</p>
      
      {/* Sparkle effect on hover */}
      <motion.div
        className="absolute top-2 right-2 w-3 h-3 bg-bloom rounded-full opacity-0 group-hover:opacity-100"
        initial={{ scale: 0 }}
        whileHover={{ scale: [0, 1, 0], transition: { repeat: Infinity, duration: 1.5 } }}
      />
      <motion.div
        className="absolute bottom-2 left-2 w-2 h-2 bg-bloom rounded-full opacity-0 group-hover:opacity-100"
        initial={{ scale: 0 }}
        whileHover={{ scale: [0, 1, 0], transition: { repeat: Infinity, duration: 1.5, delay: 0.3 } }}
      />
    </motion.div>
  )
}

export default function LeadershipPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-forest to-forest-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Users className="h-16 w-16 text-gold mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Our Leadership
            </h1>
            <p className="text-xl text-cream-light max-w-3xl mx-auto">
              Meet the dedicated team guiding Hyperflora SACCO towards financial excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Board of Directors
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Providing strategic direction and governance oversight
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boardMembers.map((member, index) => (
              <LeaderCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Credit Committee */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Credit Committee
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Reviewing and approving loan applications
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {creditCommittee.map((member, index) => (
              <LeaderCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Management */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Management Team
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Day-to-day operations and member services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {management.map((member, index) => (
              <LeaderCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Supervisory Committee */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Supervisory Committee
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Ensuring compliance and accountability
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {supervisory.map((member, index) => (
              <LeaderCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Farm Delegates */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Farm Delegates
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Representatives from our partner farms
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {Object.entries(delegates).map(([farm, members]) => (
              <motion.div
                key={farm}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  rotateZ: 0.5,
                  transition: { type: "spring", stiffness: 400, damping: 20 }
                }}
              >
                <AccordionItem 
                  value={farm}
                  className="bg-cream rounded-lg px-6 border-0 relative overflow-hidden group hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Hover gradient effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-bloom/5 via-transparent to-bloom/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Sparkle effects */}
                  <motion.div
                    className="absolute top-3 right-3 w-2 h-2 bg-bloom rounded-full opacity-0 group-hover:opacity-100"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: [0, 1, 0], transition: { repeat: Infinity, duration: 1.5 } }}
                  />
                  
                  <AccordionTrigger className="text-left text-lg font-sub font-semibold text-forest hover:text-bloom transition-colors relative z-10">
                    {farm} ({members.length} {members.length === 1 ? 'Delegate' : 'Delegates'})
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="grid md:grid-cols-2 gap-2 mt-2">
                      {members.map((member, index) => (
                        <motion.li 
                          key={index} 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center text-muted hover:text-bloom transition-colors cursor-default"
                        >
                          <Award className="h-4 w-4 text-bloom mr-2 flex-shrink-0" />
                          {member}
                        </motion.li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  )
}
