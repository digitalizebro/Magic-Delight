import { useState } from 'react';
import { Phone, MapPin, Clock, Wifi, Coffee, UtensilsCrossed, Heart, Star, Users, CalendarCheck, X } from 'lucide-react';

function App() {
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    people: '2',
    date: '',
    time: '',
    phone: ''
  });
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Hello! I'd like to make a reservation at Magic Delight.

Name: ${formData.name}
Number of People: ${formData.people}
Date: ${formData.date}
Time: ${formData.time}
Phone: ${formData.phone}`;

    const whatsappUrl = `https://wa.me/918920496123?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowReservationModal(false);
      setShowSuccessMessage(false);
      setFormData({ name: '', people: '2', date: '', time: '', phone: '' });
    }, 2000);
  };

  const features = [
    { icon: UtensilsCrossed, title: 'Multiple Cuisines', description: 'Halal, Vegan & Vegetarian options' },
    { icon: Coffee, title: 'Great Coffee', description: 'Specialty coffee & desserts' },
    { icon: Users, title: 'Family Friendly', description: 'Perfect for groups & celebrations' },
    { icon: Wifi, title: 'Free Wi-Fi', description: 'Stay connected while you dine' },
  ];

  const offerings = [
    'All You Can Eat',
    'Halal Food',
    'Vegan Options',
    'Vegetarian Options',
    'Great Desserts',
    'Late-night Food',
    'Quick Bite',
    'Organic Dishes'
  ];

  const services = [
    'Dine-in',
    'Takeaway',
    'Delivery',
    'Outdoor Seating',
    'Drive-through',
    'Catering',
    'Kerbside Pickup'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="text-orange-500" size={32} fill="currentColor" />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-800">Magic Delight</h1>
              <p className="text-xs text-orange-600">Taste Of Happiness</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <a
              href="tel:8920496123"
              className="bg-orange-500 hover:bg-orange-600 text-white p-2 md:p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
              aria-label="Call us"
            >
              <Phone size={20} />
            </a>
            <a
              href="https://wa.me/918920496123"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white p-2 md:p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
              aria-label="WhatsApp us"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-100 to-amber-100 py-16 md:py-24 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center space-x-1 mb-4">
            <Star className="text-yellow-500" size={24} fill="currentColor" />
            <Star className="text-yellow-500" size={24} fill="currentColor" />
            <Star className="text-yellow-500" size={24} fill="currentColor" />
            <Star className="text-yellow-500" size={24} fill="currentColor" />
            <Star className="text-yellow-500" size={24} fill="currentColor" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            Magic Delight
          </h2>
          <p className="text-2xl md:text-3xl text-orange-600 mb-6 font-semibold">
            Taste Of Happiness
          </p>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Experience culinary excellence in a cozy, romantic atmosphere. Perfect for family gatherings, celebrations, and creating memorable moments.
          </p>
          <button
            onClick={() => setShowReservationModal(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            <CalendarCheck className="inline mr-2" size={24} />
            Reserve a Table
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse delay-1000"></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose Us
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <feature.icon className="text-orange-500 mb-4" size={40} />
                <h4 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section className="py-16 bg-gradient-to-b from-orange-50 to-amber-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            Our Offerings
          </h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            From breakfast to late-night dining, we offer a wide variety of options to satisfy every craving
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {offerings.map((offering, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-center"
              >
                <p className="text-gray-700 font-medium">{offering}</p>
              </div>
            ))}
          </div>

          <h4 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
            Service Options
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-center border-2 border-orange-200"
              >
                <p className="text-gray-700 font-medium text-sm">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere & Amenities */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Atmosphere</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Casual & Cozy</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Romantic Setting</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Trendy & Upmarket</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Fireplace</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Perfect For</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Families & Groups</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Kids Birthday Parties</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Solo Dining</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>LGBTQ+ Friendly</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-4">Amenities</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Free Wi-Fi</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Wheelchair Accessible</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>Ample Parking</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>All Payment Options</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 bg-gradient-to-b from-orange-50 to-amber-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
            Visit Us
          </h3>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-start space-x-4 mb-6">
                <MapPin className="text-orange-500 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Location</h4>
                  <p className="text-gray-700">
                    G - 55/58, Aggarwal Metro Heights,<br />
                    Netaji Subhash Place, Pitampura,<br />
                    New Delhi, Delhi 110034
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 mb-6">
                <Clock className="text-orange-500 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Hours</h4>
                  <p className="text-gray-700">
                    Breakfast, Lunch & Dinner<br />
                    Late-night dining available
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="text-orange-500 flex-shrink-0 mt-1" size={28} />
                <div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Contact</h4>
                  <a href="tel:8920496123" className="text-orange-600 hover:text-orange-700 font-medium text-lg">
                    +91 8920496123
                  </a>
                </div>
              </div>

              <button
                onClick={() => setShowReservationModal(true)}
                className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Make a Reservation
              </button>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d111996.29238450399!2d77.14909879999999!3d28.6931123!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0394bb7169bb%3A0xdf77790c8f6d20af!2sMagic%20Delight-Taste%20Of%20Happiness!5e0!3m2!1sen!2sin!4v1768656400583!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '1rem' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Magic Delight Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="text-orange-500" size={32} fill="currentColor" />
            <div>
              <h5 className="text-xl font-bold">Magic Delight</h5>
              <p className="text-sm text-orange-400">Taste Of Happiness</p>
            </div>
          </div>
          <p className="text-gray-400 mb-4">
            Creating magical dining experiences since day one
          </p>
          <div className="flex justify-center space-x-4 mb-4">
            <a href="tel:8920496123" className="text-orange-400 hover:text-orange-300 transition-colors">
              Call Us
            </a>
            <span className="text-gray-600">|</span>
            <a href="https://wa.me/918920496123" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300 transition-colors">
              WhatsApp
            </a>
            <span className="text-gray-600">|</span>
            <button onClick={() => setShowReservationModal(true)} className="text-orange-400 hover:text-orange-300 transition-colors">
              Reserve
            </button>
          </div>
          <p className="text-sm text-gray-500">
            © 2024 Magic Delight. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Reservation Modal */}
      {showReservationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Reserve a Table</h3>
                <button
                  onClick={() => {
                    setShowReservationModal(false);
                    setShowSuccessMessage(false);
                  }}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {!showSuccessMessage ? (
                <form onSubmit={handleReservation} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Number of People *
                    </label>
                    <select
                      required
                      value={formData.people}
                      onChange={(e) => setFormData({ ...formData, people: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                      ))}
                      <option value="10+">10+ People</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Time *
                    </label>
                    <input
                      type="time"
                      required
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-lg text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Send Reservation Request
                  </button>

                  <p className="text-sm text-gray-600 text-center">
                    You'll be redirected to WhatsApp to confirm your reservation
                  </p>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Request Sent!</h4>
                  <p className="text-gray-600">We'll get back to you soon to confirm your reservation.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
