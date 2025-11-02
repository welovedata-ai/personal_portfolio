import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Banner */}
      <div className="relative w-full h-80 md:h-96 overflow-hidden">
        <Image
          src="/Images/banner.png"
          alt="Banner"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/95 dark:to-slate-900/95" />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 sticky top-8">
              {/* Profile Picture */}
              <div className="relative w-40 h-40 mx-auto mb-6">
                <Image
                  src="/Images/profile_picture.png"
                  alt="Victoria Emerson"
                  fill
                  className="rounded-full object-cover ring-4 ring-indigo-100 dark:ring-indigo-900"
                />
              </div>

              {/* Name and Title */}
              <div className="text-centre mb-6">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Victoria Emerson
                </h1>
                <p className="text-slate-600 dark:text-slate-300 text-xs mb-1 leading-relaxed">
                  PGCE, BA (Hons), RITTech, MCIPD, Dip. RSA, Sac. Dip, MInstILM, FCMI
                </p>
                <p className="text-indigo-600 dark:text-indigo-400 font-medium mt-2">
                  Chief Operating Officer | Data Analyst | AI Specialist
                </p>
              </div>

              {/* Contact Button */}
              <a
                href="mailto:victoria@welovedata.ai"
                className="block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-centre mb-6"
              >
                Contact Me
              </a>

              {/* Contact Info */}
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex items-centre gap-2 text-slate-600 dark:text-slate-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="break-all">victoria@welovedata.ai</span>
                </div>
                <div className="flex items-centre gap-2 text-slate-600 dark:text-slate-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>07904 762 103</span>
                </div>
                <div className="flex items-centre gap-2 text-slate-600 dark:text-slate-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Coalville, Leicestershire</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">Connect</p>
                <div className="flex gap-3">
                  <a
                    href="https://www.linkedin.com/in/vicky-emerson/"
            target="_blank"
            rel="noopener noreferrer"
                    className="flex items-centre justify-centre w-10 h-10 bg-indigo-100 dark:bg-indigo-900/50 hover:bg-indigo-200 dark:hover:bg-indigo-800 rounded-lg transition-colours duration-200"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5 text-indigo-600 dark:text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
          </a>
          <a
                    href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
                    className="flex items-centre justify-centre w-10 h-10 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colours duration-200"
                    aria-label="GitHub"
                  >
                    <svg className="w-5 h-5 text-slate-700 dark:text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About Section */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 flex items-centre gap-2">
                <span className="text-indigo-600 dark:text-indigo-400">About</span>
              </h2>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                Dynamic Chief Operating Officer with <strong>20 years of experience</strong> in learning and development, technology, and quality assurance, specialising in digital commercial education and government-funded programmes. Renowned for surpassing Ofsted and other accreditation standards, I bring a wealth of knowledge in developing and delivering both in-person and online training courses.
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                My significant achievements in e-learning and automation underscore my commitment to innovation. As a seasoned Lead IQA and End-Point Assessor, I uphold rigorous quality assurance standards, driving innovative solutions in technology development, including <strong>AI, Machine Learning, Data Analytics, and Data Science</strong>. My expertise lies in distilling complex data into understandable and engaging formats, bridging the gap between technical data analysis and accessible communication.
              </p>
            </section>

            {/* Products Built Section */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                <span className="text-indigo-600 dark:text-indigo-400">Products Built</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">We Love Data and AI</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">E-Learning platform specialising in Data Analytics, Data Science, and Applied AI courses</p>
                </div>
                <div className="p-5 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-100 dark:border-purple-800">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">APMG Approved Courses</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Internationally recognised training programs in Data Analytics and AI</p>
                </div>
                <div className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-100 dark:border-green-800">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">ML Forecasting Models</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Linear regression and time series models for predictive analytics</p>
                </div>
                <div className="p-5 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl border border-orange-100 dark:border-orange-800">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Dynamic AI Agents</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Deployed AI systems to support business operations and automation</p>
                </div>
              </div>
            </section>

            {/* Professional Background Section */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                <span className="text-indigo-600 dark:text-indigo-400">Professional Background</span>
              </h2>
              <div className="space-y-6">
                {/* Current Role */}
                <div className="border-l-4 border-indigo-600 pl-6">
                  <div className="flex flex-col md:flex-row md:items-centre md:justify-between mb-2">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Freelance Learning and Development Consultant</h3>
                    <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">April 2024 - Present</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-3">Academy 4PM, Pearson, Accelerate People, SIAS</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-1">•</span>
                      <span>End Point Assessment specialist in Data Analytics, Data Engineering, Machine Learning, and AI</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-1">•</span>
                      <span>External Quality Assurer and Subject Matter Expert for AI qualifications</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-1">•</span>
                      <span>Global AI Academy Tutor for Pfizer</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-1">•</span>
                      <span>Founder of We Love Data and AI e-Learning platform</span>
                    </li>
                  </ul>
                </div>

                {/* COO Role */}
                <div className="border-l-4 border-blue-600 pl-6">
                  <div className="flex flex-col md:flex-row md:items-centre md:justify-between mb-2">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Chief Operating Officer (COO)</h3>
                    <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">June 2020 - April 2024</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-3">Projecting Success</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                      <span>Led to Ofsted Grade 2 (Good) in 2023 as Ofsted Nominee</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                      <span>Managed £3.6M portfolio of training programmes</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                      <span>Improved success rates from 49% to 93% through curriculum excellence</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                      <span>Developed ML models for predictive analytics and deployed AI Agents</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                      <span>Spearheaded Data and AI Hackathons with ~300 guests</span>
                    </li>
                  </ul>
                </div>

                {/* Previous Roles Summary */}
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-5">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Previous Experience Highlights</h4>
                  <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <p><strong>ICON Training</strong> (2018-2020) - Curriculum and Quality Manager</p>
                    <p><strong>Middleton Murray</strong> (2015-2018) - Internal Quality Assurance Manager</p>
                    <p><strong>RME Consultancy</strong> (2009-2015) - Achieved £1.8M in funding through successful bids</p>
                    <p><strong>New College Nottingham</strong> (2005-2009) - Teacher/Coach in Business, IT, English and Maths</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Education Section */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                <span className="text-indigo-600 dark:text-indigo-400">Education</span>
              </h2>
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-lg border-l-4 border-indigo-600">
                  <h3 className="font-bold text-slate-900 dark:text-white">MSc Artificial Intelligence</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">University of Hull (In Progress)</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <h3 className="font-bold text-slate-900 dark:text-white">Data Analyst Level 4 - Distinction</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Projecting Success, 2023</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <h3 className="font-bold text-slate-900 dark:text-white">ILM Level 5 Diploma in Strategic Leadership and Management</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Impellus, 2024</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <h3 className="font-bold text-slate-900 dark:text-white">Diploma in Leadership and AI</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Institute of Leadership and AI, 2023</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <h3 className="font-bold text-slate-900 dark:text-white">PGCE & BA (Hons) in Education</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Nottingham Trent University</p>
                </div>
                <details className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg cursor-pointer">
                  <summary className="font-semibold text-slate-900 dark:text-white">View All Certifications</summary>
                  <ul className="mt-3 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                    <li>• Lead Internal Quality Assurer (TAQA) Level 4</li>
                    <li>• End Point Assessment (RQF)</li>
                    <li>• Designated Safeguarding Lead (DSL) Level 3</li>
                    <li>• Certificate in Personal Training</li>
                    <li>• And many more professional qualifications</li>
                  </ul>
                </details>
              </div>
            </section>

            {/* Tech Stack Section */}
            <section className="bg-gradient-to-br from-slate-900 to-indigo-900 dark:from-slate-950 dark:to-indigo-950 rounded-2xl shadow-xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-6 text-centre">
                <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">Technical Skills</span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[
                  "Python", "SQL", "Power BI", "Machine Learning", "Data Visualisation",
                  "Cloud Computing", "Automation", "Microsoft 365", "Copilot",
                  "Data Mining", "Statistics", "LLM Development", "AI Development",
                  "Leadership", "Quality Assurance", "Curriculum Design"
                ].map((skill, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-centre hover:bg-white/20 transition-colours duration-200">
                    <span className="text-sm font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Memberships Section */}
            <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                <span className="text-indigo-600 dark:text-indigo-400">Professional Memberships</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-centre gap-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Chartered Institute for IT</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Member (RITTech)</p>
                  </div>
                </div>
                <div className="flex items-centre gap-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">CIPD</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Member (MCIPD)</p>
                  </div>
                </div>
                <div className="flex items-centre gap-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Chartered Management Institute</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Fellow (FCMI)</p>
                  </div>
                </div>
                <div className="flex items-centre gap-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">Institute of Leadership</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Member (MInstILM)</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 bg-slate-900 dark:bg-slate-950 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-centre">
          <p className="text-slate-400">&copy; {new Date().getFullYear()} Victoria Emerson. All rights reserved.</p>
          <p className="text-slate-500 text-sm mt-2">Chief Operating Officer | Data Analyst | AI Specialist</p>
        </div>
      </footer>
    </div>
  );
}
