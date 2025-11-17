import React from 'react';
import { ArrowRight, Users, TrendingUp, Shield, Clock } from 'lucide-react';
import b2b from './b2b.png';
const HeroSection = () => {
  // Color palette
  const colors = {
    wisteria: '#C8B1E4',
    amethyst: '#9B72CF', 
    tekhelet: '#532B88',
    russianViolet: '#2F184B',
    magnolia: '#F4EFFA'
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-100 via-gray-100 to-[#9B72CF] overflow-hidden">
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large floating circles */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-[#9B72CF] to-[#532B88] rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-[#C8B1E4] to-[#9B72CF] rounded-full opacity-30 animate-bounce" style={{animationDelay: '1s', animationDuration: '3s'}}></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-gradient-to-r from-[#532B88] to-[#2F184B] rounded-full opacity-25 animate-pulse" style={{animationDelay: '2s'}}></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-60 right-40 w-16 h-16 bg-[#9B72CF] opacity-20 transform rotate-45 animate-spin" style={{animationDuration: '20s'}}></div>
        <div className="absolute bottom-60 right-10 w-12 h-12 bg-[#C8B1E4] opacity-30 transform rotate-12 animate-pulse"></div>
        
        {/* Small floating dots */}
        <div className="absolute top-32 right-60 w-3 h-3 bg-[#532B88] rounded-full opacity-40 animate-bounce" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-80 left-40 w-2 h-2 bg-[#9B72CF] rounded-full opacity-50 animate-pulse" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-32 left-60 w-4 h-4 bg-[#2F184B] rounded-full opacity-30 animate-bounce" style={{animationDelay: '2.5s'}}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          {/* <div className="w-10 h-10 bg-gradient-to-r from-[#532B88] to-[#9B72CF] rounded-lg flex items-center justify-center">
            <Users className="w-6 h-6 text-white" />
          </div> */}
          <span className="text-2xl font-bold text-[#2F184B]">EABIL</span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-[#532B88] hover:text-[#2F184B] transition-colors font-medium">Solutions</a>
          <a href="#" className="text-[#532B88] hover:text-[#2F184B] transition-colors font-medium">Features</a>
          <a href="#" className="text-[#532B88] hover:text-[#2F184B] transition-colors font-medium">Pricing</a>
          <a href="#" className="text-[#532B88] hover:text-[#2F184B] transition-colors font-medium">Resources</a>
          <button className="bg-gradient-to-r from-[#532B88] to-[#9B72CF] text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-medium">
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#C8B1E4]">
                <div className="w-2 h-2 bg-[#532B88] rounded-full animate-pulse"></div>
                <span className="text-[#2F184B] text-sm font-medium">Trusted by 10,000+ companies</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-[#2F184B] leading-tight">
                Transform Your
                <span className="block bg-gradient-to-r from-[#532B88] to-[#9B72CF] bg-clip-text text-transparent">
                  Org Operations
                </span>
              </h1>
              
              <p className="text-xl text-[#532B88] leading-relaxed max-w-xl">
                Streamline employee management, boost productivity, and create exceptional workplace experiences with our comprehensive HR platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-[#532B88] to-[#9B72CF] text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold flex items-center justify-center space-x-2 group">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-[#532B88] text-[#2F184B] px-8 py-4 rounded-xl hover:bg-[#2F184B] hover:text-white transition-all duration-300 font-semibold">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#532B88]">99.9%</div>
                <div className="text-sm text-[#532B88]">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#9B72CF]">50k+</div>
                <div className="text-sm text-[#532B88]">Employees Managed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#C8B1E4]">24/7</div>
                <div className="text-sm text-[#532B88]">Support</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
           <div className="flex justify-center">
  <img src={b2b} alt="imgb2b" className="w-lg" />
</div>

            {/* <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-[#C8B1E4] overflow-hidden">
            
              <div className="bg-gradient-to-r from-[#532B88] to-[#9B72CF] p-6">
                <div className="flex items-center justify-between">
                  <div className="text-white font-semibold text-lg">HR Dashboard</div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                  </div>
                </div>
              </div>

              
              <div className="p-6 space-y-6">
               
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-[#F4EFFA] to-[#C8B1E4] p-4 rounded-xl border border-[#C8B1E4]">
                    <TrendingUp className="w-8 h-8 text-[#532B88] mb-2" />
                    <div className="text-sm font-semibold text-[#2F184B]">Performance</div>
                    <div className="text-xs text-[#532B88]">Track & Analyze</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-[#C8B1E4] to-[#9B72CF] p-4 rounded-xl border border-[#9B72CF]">
                    <Shield className="w-8 h-8 text-[#2F184B] mb-2" />
                    <div className="text-sm font-semibold text-[#2F184B]">Compliance</div>
                    <div className="text-xs text-[#532B88]">Stay Secure</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-[#9B72CF] to-[#532B88] p-4 rounded-xl border border-[#532B88]">
                    <Users className="w-8 h-8 text-white mb-2" />
                    <div className="text-sm font-semibold text-white">Team Management</div>
                    <div className="text-xs text-white/80">Organize Teams</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-[#F4EFFA] to-[#C8B1E4] p-4 rounded-xl border border-[#C8B1E4]">
                    <Clock className="w-8 h-8 text-[#2F184B] mb-2" />
                    <div className="text-sm font-semibold text-[#2F184B]">Time Tracking</div>
                    <div className="text-xs text-[#532B88]">Monitor Hours</div>
                  </div>
                </div>

               
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-[#532B88] mb-1">
                      <span>Employee Satisfaction</span>
                      <span>94%</span>
                    </div>
                    <div className="w-full bg-[#C8B1E4] rounded-full h-2">
                      <div className="bg-gradient-to-r from-[#532B88] to-[#9B72CF] h-2 rounded-full w-[94%]"></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs text-[#532B88] mb-1">
                      <span>Project Completion</span>
                      <span>87%</span>
                    </div>
                    <div className="w-full bg-[#C8B1E4] rounded-full h-2">
                      <div className="bg-gradient-to-r from-[#9B72CF] to-[#C8B1E4] h-2 rounded-full w-[87%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}

            {/* Floating Elements around Dashboard */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-[#9B72CF] to-[#532B88] rounded-full opacity-60 animate-bounce" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-gradient-to-r from-[#C8B1E4] to-[#9B72CF] rounded-full opacity-40 animate-pulse"></div>
            <div className="absolute top-1/2 -right-4 w-8 h-8 bg-[#532B88] rounded-full opacity-50 animate-bounce" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L50 105C100 90 200 60 300 45C400 30 500 30 600 37.5C700 45 800 60 900 67.5C1000 75 1100 75 1150 75L1200 75V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" fill="white" fillOpacity="0.8"/>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;