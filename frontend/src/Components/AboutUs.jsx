import React from "react";
import { Carousel } from "antd";
import { assets } from "../assets/assets";
import Title from "./Title";

const carouselData = [
  {
    image: assets.aboutus,
    title: "About Us",
    subtitle: "Your Premier Property Rental Partner",
    description: "We are dedicated to providing exceptional rental property experiences. With years of expertise in the real estate market, we understand what makes a property truly special. Our commitment is to connect you with properties that not only meet your needs but exceed your expectations."
  },
  {
    image: assets.aboutvision,
    title: "Our Vision",
    subtitle: "Transforming Property Rentals",
    description: "We are committed to redefining the real estate experience. Our vision is to be the most trusted and innovative property partner, empowering our clients with the knowledge and resources to make informed decisions. We strive to build lasting relationships and contribute to the communities we serve by connecting people with the places they can truly call home."
  },
  {
    image: assets.aboutteam,
    title: "Our Team",
    subtitle: "Your Premier Property Rental Partner",
    description: "Our team is composed of passionate and experienced real estate professionals. Each member brings a unique skill set and a shared commitment to client success. We believe in collaboration and continuous learning, ensuring we are always equipped with the latest market knowledge and tools to serve you better. We're more than just agents—we're your trusted partners in real estate."
  },
  {
    image: assets.aboutcontact,
    title: "Contact Us",
    subtitle: "Your Premier Property Rental Partner",
    description: "Ready to start your real estate journey? We're here to help. Reach out to us today to speak with one of our experts and discover how we can help you achieve your property goals. Whether you're looking to rent, buy, or invest, our team is ready to guide you every step of the way."
  }
];

const AboutUs = () => {
  return (
    <div className="flex items-center justify-center py-16 px-6 md:px-16 lg:px-24 xl:px-32 bg-gradient-to-b from-white to-gray-50">
      <div className="w-full max-w-[95%] lg:max-w-[90%] xl:max-w-7xl bg-white shadow-2xl rounded-3xl overflow-hidden">
        {/* Header Section */}
        <div className="px-8 md:px-12 pt-10 pb-6 bg-gradient-to-b from-gray-50 to-white">
          <Title 
            title="About our company and team" 
            subtitle="We dream and vision to give you the best properties for your comfort"
          />
        </div>

        {/* Carousel Section */}
        <div className="relative">
          <Carousel 
            className="about-carousel" 
            arrows 
            infinite={true} 
            autoplay 
            autoplaySpeed={5000}
            dotPosition="bottom"
          >
            {carouselData.map((slide, index) => (
              <div key={index}>
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
                  {/* Text Section - Left */}
                  <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 md:p-12 lg:p-16 flex flex-col justify-center text-white relative overflow-hidden order-2 lg:order-1">
                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10">
                      <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent leading-tight">
                        {slide.title.split(' ').map((word, i) => (
                          <span key={i} className="block">{word}</span>
                        ))}
                      </h2>
                      <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold text-blue-400 mb-6">
                        {slide.subtitle}
                      </h3>
                      <p className="text-gray-300 leading-relaxed text-base md:text-lg lg:text-xl">
                        {slide.description}
                      </p>
                    </div>
                  </div>

                  {/* Image Section - Right */}
                  <div className="relative overflow-hidden bg-gray-200 order-1 lg:order-2">
                    <img
                      className="w-full h-full min-h-[400px] object-cover transition-transform duration-700 hover:scale-110"
                      src={slide.image}
                      alt={slide.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-gray-900/20"></div>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
