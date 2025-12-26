import React from 'react';
import { Heart, Baby, Bone, Zap, Stethoscope, Brain, Eye, Pill } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: 'Cardiology',
      description: 'Comprehensive heart care with advanced diagnostic and treatment options.',
      color: 'red'
    },
    {
      icon: Baby,
      title: 'Pediatrics',
      description: 'Specialized healthcare for infants, children, and adolescents.',
      color: 'pink'
    },
    {
      icon: Bone,
      title: 'Orthopedics',
      description: 'Expert treatment for bone, joint, and muscle conditions.',
      color: 'blue'
    },
    {
      icon: Zap,
      title: 'Radiology',
      description: 'Advanced imaging services including MRI, CT, and X-ray.',
      color: 'yellow'
    },
    {
      icon: Stethoscope,
      title: 'Emergency',
      description: '24/7 emergency care with rapid response medical team.',
      color: 'red'
    },
    {
      icon: Brain,
      title: 'Neurology',
      description: 'Specialized care for neurological disorders and conditions.',
      color: 'purple'
    },
    {
      icon: Eye,
      title: 'Ophthalmology',
      description: 'Comprehensive eye care and vision correction services.',
      color: 'green'
    },
    {
      icon: Pill,
      title: 'Pharmacy',
      description: 'Full-service pharmacy with prescription and wellness products.',
      color: 'indigo'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; border: string } } = {
      red: { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-200' },
      pink: { bg: 'bg-pink-100', text: 'text-pink-600', border: 'border-pink-200' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-200' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200' },
      green: { bg: 'bg-green-100', text: 'text-green-600', border: 'border-green-200' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600', border: 'border-indigo-200' }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
            Our Specialties
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Medical Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive healthcare services delivered by our team of expert medical professionals 
            using state-of-the-art technology and equipment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            const IconComponent = service.icon;
            
            return (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-2"
              >
                <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-8 h-8 ${colors.text}`} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-4">
                  {service.description}
                </p>
                
                <button className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300 group-hover:underline">
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;