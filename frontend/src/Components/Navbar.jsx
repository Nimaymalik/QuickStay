import React, { useState } from 'react'
import { assets, menuLinks } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Navbar = () => {

    const {setShowLogin,user,logout,isOwner,axios,setIsOwner} = useAppContext()

    const location = useLocation();
    const [open,setOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/properties?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    const changeRole = async() =>{
        try {
            const {data} = await axios.post('/api/owner/change-role');
            if (data.success) {
                setIsOwner(true);
                toast.success(data.message)
            }else{
                toast.error(error.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <div className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-700 border-b border-gray-200 relative bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300
        ${location.pathname === "/" && "bg-white/80" } `}>
            <Link to='/' className="hover:opacity-80 transition-opacity">
                <img src={assets.Logo} alt="" className='h-10' />
              
            </Link>

                <div className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-gray-200 right-0 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${location.pathname === "/" ? "bg-white/95 backdrop-blur-md" :"bg-white"} ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}>

                    {menuLinks.map((link,index)=>(
                        <Link 
                            key={index} 
                            to={link.path}
                            className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
                        >
                            {link.name}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                        </Link>

                    ))}

                    {/* Desktop Search */}
                    <form onSubmit={handleSearch} className='hidden lg:flex items-center text-sm gap-2 border border-gray-300 hover:border-blue-500 px-4 py-2 rounded-full max-w-64 bg-gray-50 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md focus-within:border-blue-500 focus-within:bg-white focus-within:shadow-md'>
                        <input 
                            type="text"     
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className='py-1 w-full bg-transparent outline-none placeholder-gray-400 text-gray-700' 
                            placeholder='Search property'
                        />
                        <button type="submit" className="cursor-pointer hover:opacity-70 transition-opacity">
                            <img src={assets.search_icon} alt="search" className="w-4 h-4" />
                        </button>
                    </form>

                    {/* Mobile Search */}
                    <form onSubmit={handleSearch} className='lg:hidden flex items-center text-sm gap-2 border border-gray-300 px-4 py-2 rounded-full w-full bg-gray-50'>
                        <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className='py-1 w-full bg-transparent outline-none placeholder-gray-400 text-gray-700' 
                            placeholder='search properties'
                        />
                        <button type="submit" className="cursor-pointer">
                            <img src={assets.search_icon} alt="search" className="w-4 h-4" />
                        </button>
                    </form>

                    <div className='flex max-sm:flex-col items-start sm:items-center gap-4'>
                        <button 
                            onClick={()=>isOwner ? navigate('/owner') : changeRole()} 
                            className='cursor-pointer text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-4 py-2 rounded-lg hover:bg-gray-50'
                        >
                            {isOwner ? 'Dashboard' : 'List Properties'}
                        </button>

                         <button 
                            onClick={()=>  {user ? logout() : setShowLogin(true)}} 
                            className='cursor-pointer px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-all text-white rounded-lg font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                        >
                            {user ? 'Logout' : 'Login'}
                        </button>

                    </div>
                       

                </div>

                <button 
                    className='sm:hidden cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors' 
                    aria-label='Menu' 
                    onClick={() => setOpen(!open)}
                >
                    <img src={open ? assets.close_icon : assets.menu_icon } alt="menu" className="w-6 h-6" />
                </button>

        </div>
    )
}

export default Navbar