import React, { useState, useEffect, useRef } from 'react';
import { assets, cityList } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const Hero = () => {
  const [location, setLocation] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState({ location: false, startDate: false, returnDate: false });
  const heroRef = useRef(null);
  const { navigate, startDate, setStartDate, returnDate, setReturnDate } = useAppContext();

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        setMousePosition({ x, y });
      }
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
      return () => hero.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(
      `/properties?location=${location}&startDate=${startDate}&returnDate=${returnDate}`
    );
  };

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 md:py-20 text-center m-4 rounded-3xl overflow-hidden shadow-2xl group"
      style={{ 
        backgroundImage: `url(${assets.heroBanner1})`,


        backgroundSize: "cover", 
        backgroundPosition: "center",
        transform: `perspective(1000px) rotateX(${mousePosition.y * 0.02}deg) rotateY(${mousePosition.x * 0.02}deg)`
      }}
    >
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 transition-opacity duration-500"></div>
      
      {/* Dynamic gradient overlay with mouse interaction */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-blue-600/30 via-transparent to-purple-600/30 transition-all duration-700"
        style={{
          backgroundPosition: `${50 + mousePosition.x * 0.1}% ${50 + mousePosition.y * 0.1}%`,
        }}
      ></div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Content on top of overlay */}
      <div className="relative z-10 flex flex-col gap-12 items-center w-full max-w-7xl mx-auto">
        <div className="space-y-4 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white drop-shadow-2xl leading-tight transform transition-transform duration-300 hover:scale-105">
            <span className="inline-block animate-slide-in-left">Luxury Properties</span>
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-slide-in-right bg-[length:200%_auto] animate-gradient">
              on Rent
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light animate-fade-in-up-delay">
            Discover premium rental properties that match your lifestyle
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="w-full max-w-5xl bg-white/98 backdrop-blur-lg shadow-2xl rounded-3xl p-6 sm:p-8 md:p-10 flex flex-col gap-6 md:flex-row md:items-end justify-between border border-white/20 transform transition-all duration-500 hover:shadow-3xl hover:scale-[1.01] animate-fade-in-up-delay-2"
        >
          {/* Pickup Location */}
          <div className="flex flex-col gap-2 w-full md:w-1/4 min-h-[90px] group/input">
            <label 
              htmlFor="pickup-location" 
              className={`text-sm font-medium text-gray-700 transition-all duration-300 ${
                isFocused.location ? 'text-blue-600 scale-105' : ''
              }`}
            >
              Location
            </label>
            <div className="relative">
              <input
                id="pickup-location"
                required
                type="text"
                placeholder="Enter City or Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onFocus={() => setIsFocused({...isFocused, location: true})}
                onBlur={() => setIsFocused({...isFocused, location: false})}
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 hover:shadow-md transform hover:scale-[1.02]"
              />
              <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ${
                isFocused.location ? 'w-full' : 'w-0'
              }`}></div>
            </div>
            <p className="text-xs text-gray-500 h-4 transition-all duration-300">
              {location ? (
                <span className="text-blue-600 font-medium animate-fade-in">✓ Selected: {location}</span>
              ) : ' '}
            </p>
          </div>

          {/* Pickup Date */}
          <div className="flex flex-col gap-2 w-full md:w-1/4 min-h-[90px]">
            <label 
              htmlFor="pickup-date" 
              className={`text-sm font-medium text-gray-700 transition-all duration-300 ${
                isFocused.startDate ? 'text-blue-600 scale-105' : ''
              }`}
            >
              Rent Start Date
            </label>
            <div className="relative">
              <input
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                type="date"
                id="pickup-date"
                min={new Date().toISOString().split('T')[0]}
                onFocus={() => setIsFocused({...isFocused, startDate: true})}
                onBlur={() => setIsFocused({...isFocused, startDate: false})}
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 pr-10 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 hover:shadow-md transform hover:scale-[1.02] cursor-pointer"
                required
              />
              <img 
                src={assets.calendar_icon_colored} 
                alt="calendar" 
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none transition-all duration-300 ${
                  isFocused.startDate ? 'opacity-100 scale-110' : 'opacity-60'
                }`}
              />
              <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ${
                isFocused.startDate ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>

          {/* Return Date */}
          <div className="flex flex-col gap-2 w-full md:w-1/4 min-h-[90px]">
            <label 
              htmlFor="return-date" 
              className={`text-sm font-medium text-gray-700 transition-all duration-300 ${
                isFocused.returnDate ? 'text-blue-600 scale-105' : ''
              }`}
            >
              Rent Return Date
            </label>
            <div className="relative">
              <input
                value={returnDate}
                onChange={e => setReturnDate(e.target.value)}
                type="date"
                id="return-date"
                onFocus={() => setIsFocused({...isFocused, returnDate: true})}
                onBlur={() => setIsFocused({...isFocused, returnDate: false})}
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 pr-10 text-sm outline-none transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 hover:shadow-md transform hover:scale-[1.02] cursor-pointer"
                required
              />
              <img 
                src={assets.calendar_icon_colored} 
                alt="calendar" 
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none transition-all duration-300 ${
                  isFocused.returnDate ? 'opacity-100 scale-110' : 'opacity-60'
                }`}
              />
              <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ${
                isFocused.returnDate ? 'w-full' : 'w-0'
              }`}></div>
            </div>
          </div>

          {/* Search Button */}
          <div className="w-full md:w-auto min-h-[90px] flex justify-center md:justify-end items-end">
            <button
              type="submit"
              className="group/btn relative flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 hover:from-blue-700 hover:via-blue-800 hover:to-purple-700 text-white text-sm font-bold rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 w-full md:w-auto overflow-hidden"
            >
              {/* Animated background effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></span>
              
              <img 
                src={assets.search_icon} 
                alt="search" 
                className="w-5 h-5 filter brightness-200 relative z-10 transform group-hover/btn:rotate-90 transition-transform duration-300" 
              />
              <span className="relative z-10">Search Properties</span>
              
              {/* Ripple effect on click */}
              <span className="absolute inset-0 rounded-full bg-white/30 scale-0 group-active/btn:scale-100 opacity-0 group-active/btn:opacity-100 transition-all duration-300"></span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Hero;
