import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { assets } from '../assets/assets';
import Title from '../Components/Title';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const { axios, user } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  const fetchMyBookings = async () => {
    try {
      const { data } = await axios.get('/api/bookings/user');
      console.log("data in booking -- ", data);

      if (data.success) {
        setBookings(data.bookings);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    user && fetchMyBookings();
  }, [user]);

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 max-w-7xl mx-auto text-sm text-gray-800 min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20'>
      <Title
        title='My Bookings'
        subTitle='View and manage all your property bookings'
        align='left'
      />

      <div className='mt-10 space-y-6'>
        {bookings.length > 0 ? (
          bookings.map((booking, index) => {
            // Normalize data
            const property = booking.property || booking.car || {};
            const start = booking.pickupDate || booking.startDate;
            const end = booking.returnDate;
            const status = booking.status || "pending";

            return (
              <div
                key={booking._id || index}
                onClick={() => {
                  if (property._id) {
                    navigate(`/property-details/${property._id}`);
                    window.scrollTo(0, 0);
                  } else {
                    toast.error("Property details not available");
                  }
                }}
                className='grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-gray-200 rounded-2xl shadow-md bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer'
              >
                {/* Property Image */}
                <div className='md:col-span-1'>
                  <img
                    src={property.image}
                    alt={property.type || "Property"}
                    className='w-full aspect-video object-cover rounded-lg'
                  />
                </div>

                {/* Property Info */}
                <div className='md:col-span-2 flex flex-col justify-between'>
                  <div>
                    <h2 className='text-xl font-semibold'>
                      {property.type || "Property"}
                    </h2>
                    <p className='text-gray-500 mt-1'>
                      {property.year} • {property.description} • {property.location}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-start gap-4 mt-6 text-xs sm:text-sm">
                    {/* Booking Number */}
                    <span className='bg-gray-100 text-gray-600 px-3 py-1 rounded-full'>
                      Booking #{index + 1}
                    </span>

                    {/* Booking Status */}
                    <span
                      className={`px-4 py-1.5 rounded-full font-semibold text-xs ${
                        status === 'confirmed'
                          ? 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-200'
                          : status === 'pending'
                          ? 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-700 border border-yellow-200'
                          : 'bg-gradient-to-r from-red-100 to-rose-100 text-red-700 border border-red-200'
                      }`}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>

                    {/* Rental Dates */}
                    <div className='flex items-start gap-2'>
                      <img src={assets.calendar_icon_colored} alt="calendar" className='w-4 h-4 mt-1' />
                      <div>
                        <p className='text-gray-500'>Rental Period</p>
                        <p>
                          {start?.split('T')[0]} to {end?.split('T')[0]}
                        </p>
                      </div>
                    </div>

                    {/* Location */}
                    <div className='flex items-start gap-2'>
                      <img src={assets.location_icon_colored} alt="location" className='w-4 h-4 mt-1' />
                      <div>
                        <p className='text-gray-500'>Location</p>
                        <p>{property.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price Info */}
                <div className='md:col-span-1 flex flex-col justify-between gap-6 text-right md:text-left'>
                  <div>
                    <p className='text-gray-500'>Total Price</p>
                    <h1 className='text-2xl font-semibold text-blue-600'>${booking.price}</h1>
                    <p className='text-sm text-gray-400 mt-2'>
                      Booked on {booking.createdAt.split('T')[0]}
                    </p>
                  </div>
                  
                  {/* Contact Now Button */}
                  <button
                    onClick={async (e) => {
                      e.stopPropagation(); // Prevent card click when button is clicked
                      // Try multiple ways to get owner email
                      let ownerEmail = 
                        booking.owner?.email || 
                        property.owner?.email ||
                        (booking.owner && typeof booking.owner === 'object' ? booking.owner.email : null) ||
                        (property.owner && typeof property.owner === 'object' ? property.owner.email : null);
                      
                      // If still no email and owner is an ID, try to fetch property details
                      if (!ownerEmail && property._id) {
                        try {
                          const { data: propData } = await axios.get(`/api/user/properties`);
                          if (propData?.success) {
                            const fullProperty = propData.property?.find(p => p._id === property._id);
                            if (fullProperty?.owner?.email) {
                              ownerEmail = fullProperty.owner.email;
                            }
                          }
                        } catch (err) {
                          console.log("Could not fetch property details:", err);
                        }
                      }
                      
                      if (!ownerEmail) {
                        toast.error("Owner email is not available. Please contact support for assistance.");
                        console.log("Booking data structure:", {
                          bookingOwner: booking.owner,
                          propertyOwner: property.owner,
                          fullBooking: booking,
                          fullProperty: property
                        });
                        return;
                      }
                      
                      const propertyName = property.type || "Property";
                      const subject = encodeURIComponent(`Inquiry about booking for ${propertyName}`);
                      const body = encodeURIComponent(
                        `Hello,\n\nI have a booking for ${propertyName} and would like to get in touch with you regarding this booking.\n\nBooking Details:\n- Property: ${propertyName}\n- Rental Period: ${start?.split('T')[0]} to ${end?.split('T')[0]}\n- Total Price: $${booking.price}\n\nPlease let me know if you need any additional information.\n\nThank you!`
                      );
                      window.location.href = `mailto:${ownerEmail}?subject=${subject}&body=${body}`;
                    }}
                    className='bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 w-full md:w-auto mt-4 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                  > 
                    Contact Now
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className='text-center py-20'>
            <div className='inline-block p-6 bg-gray-100 rounded-full mb-4'>
              <img src={assets.calendar_icon_colored} alt="calendar" className="w-12 h-12 opacity-50" />
            </div>
            <h3 className='text-xl font-semibold text-gray-900 mb-2'>No bookings found</h3>
            <p className='text-gray-500'>You haven't made any bookings yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
