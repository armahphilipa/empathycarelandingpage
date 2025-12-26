import React, { useState, useEffect } from 'react';
import { Calendar, Star, MapPin } from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  photo: string;
  rating: number;
  experience: string;
  location: string;
}

const Doctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  // Default doctors data (fallback if Firebase is not configured)
  const defaultDoctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialization: 'Cardiologist',
      photo: 'https://images.pexels.com/photos/19963165/pexels-photo-19963165.jpeg',
      rating: 4.9,
      experience: '15+ years',
      location: 'Cardiology Wing'
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      specialization: 'Pediatrician',
      photo: 'https://images.pexels.com/photos/6129652/pexels-photo-6129652.jpeg',
      rating: 4.8,
      experience: '12+ years',
      location: 'Pediatric Department'
    },
    {
      id: '3',
      name: 'Dr. Emily Rodriguez',
      specialization: 'Orthopedist',
      photo: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      rating: 4.9,
      experience: '18+ years',
      location: 'Orthopedic Center'
    },
    {
      id: '4',
      name: 'Dr. Lisa Wang',
      specialization: 'Neurologist',
      photo: 'https://images.pexels.com/photos/5452267/pexels-photo-5452267.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      rating: 4.7,
      experience: '20+ years',
      location: 'Neurology Department'
    },
    {
      id: '5',
      name: 'Dr. David Thompson',
      specialization: 'Radiologist',
      photo: 'https://images.pexels.com/photos/5452290/pexels-photo-5452290.jpeg',
      rating: 4.8,
      experience: '14+ years',
      location: 'Radiology Unit'
    },
    {
      id: '6',
      name: 'Dr. James Wilson',
      specialization: 'Emergency Medicine',
      photo: 'https://images.pexels.com/photos/4989132/pexels-photo-4989132.jpeg',
      rating: 4.9,
      experience: '16+ years',
      location: 'Emergency Department'
    }
  ];

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'doctors'));
        const doctorsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Doctor[];
        
        if (doctorsData.length > 0) {
          setDoctors(doctorsData);
        } else {
          setDoctors(defaultDoctors);
        }
      } catch (error) {
        console.log('Using default doctors data');
        setDoctors(defaultDoctors);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const scrollToAppointment = () => {
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-300 rounded w-96 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
            Meet Our Team
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Expert Medical Professionals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our dedicated team of experienced doctors and specialists are committed 
            to providing you with the highest quality healthcare.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor) => (
            <div 
              key={doctor.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={doctor.photo} 
                  alt={doctor.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center shadow-md">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" />
                  <span className="text-sm font-semibold text-gray-900">{doctor.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {doctor.name}
                </h3>
                
                <p className="text-blue-600 font-semibold mb-3">
                  {doctor.specialization}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm">{doctor.experience}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm">{doctor.location}</span>
                  </div>
                </div>
                
                <button 
                  onClick={scrollToAppointment}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 group-hover:shadow-lg"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;