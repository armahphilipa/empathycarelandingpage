
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VisionMission from './components/VisionMission';
import Services from './components/Services';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import AppointmentForm from './components/AppointmentForm';
import Blog from './components/Blog';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <VisionMission />
      <Services />
      <Doctors />
      <Testimonials />
      <AppointmentForm />
      <Blog />
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;