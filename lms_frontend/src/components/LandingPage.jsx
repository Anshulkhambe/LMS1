import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, Calendar, Shield, Zap, Globe } from 'lucide-react';

const LandingPage = () => {
  const [selectedTenantType, setSelectedTenantType] = useState('SCHOOL');
  const navigate = useNavigate();

  const tenantTypes = [
    {
      type: 'SCHOOL',
      title: 'School Management',
      description: 'Comprehensive K-12 school management system',
      features: ['Student Management', 'Parent Portal', 'Grade Tracking', 'Attendance']
    },
    {
      type: 'COLLEGE',
      title: 'College Platform',
      description: 'Advanced higher education management',
      features: ['Course Management', 'Faculty Portal', 'Research Tools', 'Alumni Network']
    },
    {
      type: 'COACHING',
      title: 'Coaching Institute',
      description: 'Specialized coaching and training platform',
      features: ['Batch Management', 'Test Series', 'Performance Analytics', 'Mock Exams']
    }
  ];

  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Unified User Management',
      description: 'Role-based access control with adaptive profiles for students, teachers, parents, and admins.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure Parent-Child Linking',
      description: 'Safe and verified system for parents to monitor their children\'s academic progress.'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Class & Batch Management',
      description: 'Efficient tools for creating, managing, and organizing classes with enrollment controls.'
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Centralized Calendar',
      description: 'Unified scheduling system for classes, exams, assignments, and institutional events.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Multi-Tenant Architecture',
      description: 'Customizable platform that adapts to different educational institution types.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Real-time Updates',
      description: 'Instant notifications and live updates across all user roles and activities.'
    }
  ];

  const handleGetStarted = () => {
    // Store selected tenant type and navigate to dashboard
    localStorage.setItem('selectedTenantType', selectedTenantType);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BookOpen className="w-8 h-8 text-primary-600 mr-3" />
              <span className="text-2xl font-bold text-gray-900">EduVerse</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 hover:text-primary-600">Features</a>
              <a href="#solutions" className="text-gray-600 hover:text-primary-600">Solutions</a>
              <a href="#contact" className="text-gray-600 hover:text-primary-600">Contact</a>
            </nav>
            <button 
              onClick={handleGetStarted}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="eduverse-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Transform Education with <span className="text-yellow-300">EduVerse</span>
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            A comprehensive learning management system that adapts to your institution's needs - 
            whether you're running a school, college, or coaching institute.
          </p>
          <button 
            onClick={handleGetStarted}
            className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Start Your Journey
          </button>
        </div>
      </section>

      {/* Tenant Type Selection */}
      <section id="solutions" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Institution Type</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              EduVerse adapts to your specific needs with customized features and terminology
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {tenantTypes.map((tenant) => (
              <div
                key={tenant.type}
                className={`p-6 rounded-lg border-2 cursor-pointer card-hover ${
                  selectedTenantType === tenant.type
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 bg-white'
                }`}
                onClick={() => setSelectedTenantType(tenant.type)}
              >
                <h3 className="text-xl font-semibold mb-3">{tenant.title}</h3>
                <p className="text-gray-600 mb-4">{tenant.description}</p>
                <ul className="space-y-2">
                  {tenant.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage your educational institution efficiently
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-6 bg-white rounded-lg shadow-sm border card-hover">
                <div className="text-primary-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>






             {/* Contact */}

      <section id="contact" className="py-20 bg-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Ready to Transform Your <span className="text-yellow-300">Educational Experience?</span></h2>
        <p className="text-lg mb-10">
          Get in touch with our team to learn how EduVerse can benefit your institution.
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <div className="bg-white text-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
            <h3 className="text-2xl font-bold mb-4">Send Us a Message</h3>
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <textarea
                  placeholder="Tell us about your needs..."
                  rows="5"
                  className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition duration-300 ease-in-out"
              >
                Send Message
              </button>
            </form>
          </div>
          <div className="bg-white text-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
            <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
            <p className="mb-4">
              <strong>Email:</strong> <a href="mailto:info@eduverse.com" className="text-blue-600 hover:underline">info@eduverse.com</a>
            </p>
            <p className="mb-4">
              <strong>Phone:</strong> <a href="tel:+1234567890" className="text-blue-600 hover:underline">+91 12345 67890</a>
            </p>
            <p className="mb-4">
              <strong>Address:</strong> EduVerse Headquarters, Pune, Maharashtra, India.
            </p>
            <div className="flex justify-center space-x-4 mt-6">
              {/* Add actual social media links and icons */}
              <a href="#" className="text-blue-600 hover:text-blue-800 text-3xl"><i className="fab fa-facebook-square"></i></a>
              <a href="#" className="text-blue-600 hover:text-blue-800 text-3xl"><i className="fab fa-twitter-square"></i></a>
              <a href="#" className="text-blue-600 hover:text-blue-800 text-3xl"><i className="fab fa-linkedin"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>














      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">

          {/* Column 1: Brand Info & Tagline */}
          <div className="col-span-1">
            <h3 className="text-2xl font-extrabold text-blue-400 mb-2">EduVerse</h3>
            <p className="text-gray-400 text-sm mb-4">
              Intelligent Education. Simplified.
              <br />
              Empowering Minds, Enhancing Futures.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              {/* Social Media Icons (replace # with actual links) */}
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                <i className="fab fa-facebook-f text-lg"></i> {/* Consider Font Awesome for icons */}
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                <i className="fab fa-twitter text-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                <i className="fab fa-linkedin-in text-lg"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                <i className="fab fa-instagram text-lg"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">Home</a></li>
              <li><a href="#features" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">Features</a></li>
              <li><a href="#testimonials" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">Testimonials</a></li>
              <li><a href="#solutions" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">Solutions</a></li>
            </ul>
          </div>

          {/* Column 3: Resources & Support */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold text-white mb-4">Resources & Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">FAQs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">Careers</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-span-1">
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:info@eduverse.com" className="text-gray-300 hover:text-white transition-colors duration-300">Email: info@eduverse.com</a></li>
              <li><a href="tel:+911234567890" className="text-gray-300 hover:text-white transition-colors duration-300">Phone: +91 12345 67890</a></li>
              <li>
                <p>Address: EduVerse Headquarters,</p>
                <p>Pune, Maharashtra, India.</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Separator Line */}
        <hr className="my-8 border-gray-700" />

        {/* Bottom Bar: Legal & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} EduVerse. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
</div>
  );
};

export default LandingPage;
