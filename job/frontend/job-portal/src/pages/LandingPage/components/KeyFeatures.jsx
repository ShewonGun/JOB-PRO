import React from 'react'
import { FileText, Brain, ArrowRight, Sparkles, Target, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

const KeyFeatures = () => {
  return (
    <section className='py-20 bg-white relative overflow-hidden'>
      <div className='container mx-auto px-4 relative z-10'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-bold text-gray-900 mb-6'>
            Powerful Tools for 
            <span className=' bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
              {" "}Your Success
            </span>
          </h2>
          <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
            Leverage our cutting-edge resume builder and AI-powered interview preparation to land your dream job
          </p>
        </div>

        <div className='grid md:grid-cols-2 gap-12 lg:gap-16'>
          {/* Resume Builder Feature */}
          <div className='group relative'>
            <div className='bg-gradient-to-br from-white to-green-50/30 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full'>
              <div className='flex items-center mb-6'>
                <div className='w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg'>
                  <FileText className='w-8 h-8 text-white' />
                </div>
                <div>
                  <h3 className='text-2xl font-bold text-gray-900'>Resume Builder</h3>
                  <p className='text-green-600 font-medium'>Professional Templates</p>
                </div>
              </div>

              <p className='text-gray-600 mb-6 leading-relaxed'>
                Create stunning, ATS-friendly resumes with our intuitive drag-and-drop builder. 
                Choose from professionally designed templates that get you noticed by employers.
              </p>

              <div className='space-y-3 mb-8'>
                <div className='flex items-center text-gray-700'>
                  <Sparkles className='w-5 h-5 text-green-500 mr-3' />
                  <span>Professional templates designed by experts</span>
                </div>
                <div className='flex items-center text-gray-700'>
                  <Target className='w-5 h-5 text-green-500 mr-3' />
                  <span>ATS-optimized for better visibility</span>
                </div>
                <div className='flex items-center text-gray-700'>
                  <Award className='w-5 h-5 text-green-500 mr-3' />
                  <span>Real-time preview and editing</span>
                </div>
              </div>

              <Link 
                to='/resume/resume-dashboard'
                className='inline-flex items-center justify-center w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300 group-hover:scale-105'
              >
                Start Building Resume
                <ArrowRight className='w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform' />
              </Link>
            </div>
          </div>

          {/* AI Interview Feature */}
          <div className='group relative'>
            <div className='bg-gradient-to-br from-white to-purple-50/30 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 h-full'>
              <div className='flex items-center mb-6'>
                <div className='w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg'>
                  <Brain className='w-8 h-8 text-white' />
                </div>
                <div>
                  <h3 className='text-2xl font-bold text-gray-900'>AI Interview Prep</h3>
                  <p className='text-purple-600 font-medium'>Smart Practice Sessions</p>
                </div>
              </div>

              <p className='text-gray-600 mb-6 leading-relaxed'>
                Practice with our AI-powered interview simulator. Get personalized questions 
                based on your role and experience level, with real-time feedback to improve your performance.
              </p>

              <div className='space-y-3 mb-8'>
                <div className='flex items-center text-gray-700'>
                  <Brain className='w-5 h-5 text-purple-500 mr-3' />
                  <span>AI-generated role-specific questions</span>
                </div>
                <div className='flex items-center text-gray-700'>
                  <Target className='w-5 h-5 text-purple-500 mr-3' />
                  <span>Personalized feedback and tips</span>
                </div>
                <div className='flex items-center text-gray-700'>
                  <Award className='w-5 h-5 text-purple-500 mr-3' />
                  <span>Study and timed practice modes</span>
                </div>
              </div>

              <Link 
                to='/ai-dashboard'
                className='inline-flex items-center justify-center w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-purple-700 transition-all duration-300 group-hover:scale-105'
              >
                Start Interview Prep
                <ArrowRight className='w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform' />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className='text-center mt-16'>
          <div className='bg-gradient-to-br from-blue-600 via-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl'>
            <h3 className='text-2xl font-bold mb-4'>Ready to Land Your Dream Job?</h3>
            <p className='text-blue-100 mb-6 max-w-2xl mx-auto'>
              Combine our powerful resume builder with AI interview preparation to maximize your chances of success
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link 
                to='/signup'
                className='bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors'
              >
                Get Started Free
              </Link>
              <Link 
                to='/find-jobs'
                className='border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors'
              >
                Browse Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className='absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-3xl'></div>
      <div className='absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-green-200/20 to-blue-200/20 rounded-full blur-3xl'></div>
    </section>
  )
}

export default KeyFeatures
