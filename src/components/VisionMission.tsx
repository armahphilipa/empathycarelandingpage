import React from 'react';
import { Eye, Target, Heart, Shield } from 'lucide-react';

const VisionMission = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Commitment to Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Driven by our vision and mission to provide exceptional healthcare services 
            that make a difference in people's lives.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              To provide world-class healthcare that is accessible and affordable for everyone. 
              We envision a healthier tomorrow where quality medical care knows no boundaries.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <Heart className="w-5 h-5 text-red-500 mr-3" />
                <span className="text-gray-700">Compassionate Care</span>
              </div>
              <div className="flex items-center">
                <Shield className="w-5 h-5 text-green-500 mr-3" />
                <span className="text-gray-700">Patient Safety First</span>
              </div>
            </div>
          </div>

          {/* Mission Card */}
          <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              To improve patient outcomes through technology-driven solutions and expert care. 
              We are committed to advancing medical excellence through innovation and dedication.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">99%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">24/7</div>
                <div className="text-sm text-gray-600">Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;