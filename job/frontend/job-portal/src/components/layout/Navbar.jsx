import {useState, useEffect} from 'react';
import {
    Briefcase,
    Bookmark,
    FileText,
    Brain
} from "lucide-react";
import {Link, useNavigate, useLocation} from "react-router-dom";
import {useAuth} from "../../context/AuthContext";
import ProfileDropdown from "./ProfileDropdown";


const Navbar = () => {
    const {user, logout, isAuthenticated} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

    // Check if user is on resume pages
    const isOnResumePage = location.pathname.startsWith('/resume');
    
    // Check if user is on AI interview pages
    const isOnInterviewPage = location.pathname.startsWith('/ai-') || location.pathname.includes('/interview');

    //Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = () => {
            if (profileDropdownOpen) {
                setProfileDropdownOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, [profileDropdownOpen]);

  return <header className='fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100'>
    <div className='container mx-auto px-4'>
        <div className='flex items-center justify-between h-16'>
            {/* Logo */}
            <Link to='/find-jobs' className='flex items-center space-x-3'>
            <div className='w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center '>
                <Briefcase className='w-5 h-5 text-white'/>
            </div>
            <span className='text-lg font-bold text-gray-900'>Job Portal</span>
            </Link>

            {/* Auth Buttons */}
            <div className='flex items-center space-x-3'>
                {/* Conditional Button - Create Resume, Jobs, or both for interview pages */}
                {isOnInterviewPage ? (
                    <>
                        <Link
                            to='/find-jobs'
                            className='flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-sm hover:shadow-md'
                        >
                            <Briefcase className='h-4 w-4' />
                            <span>Jobs</span>
                        </Link>
                        <Link
                            to={isAuthenticated ? '/resume/resume-dashboard' : '/login?redirect=/resume/resume-dashboard'}
                            className='flex items-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-sm hover:shadow-md'
                        >
                            <FileText className='h-4 w-4' />
                            <span>Resume</span>
                        </Link>
                    </>
                ) : isOnResumePage ? (
                    <Link
                        to='/find-jobs'
                        className='flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-sm hover:shadow-md'
                    >
                        <Briefcase className='h-4 w-4' />
                        <span>Jobs</span>
                    </Link>
                ) : (
                    <Link
                        to={isAuthenticated ? '/resume/resume-dashboard' : '/login?redirect=/resume/resume-dashboard'}
                        className='flex items-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-sm hover:shadow-md'
                    >
                        <FileText className='h-4 w-4' />
                        <span>Create Resume</span>
                    </Link>
                )}

                {/* AI Interview Button - Hide on interview pages */}
                {isAuthenticated && !isOnInterviewPage && (
                    <Link
                        to='/ai-dashboard'
                        className='flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-purple-700 transition-all duration-300 shadow-sm hover:shadow-md'
                    >
                        <Brain className='h-4 w-4' />
                        <span>AI Interview</span>
                    </Link>
                )}

                {user && !isOnResumePage && !isOnInterviewPage && (
                    <button
                        className='p-2 rounded-xl hover:bg-gray-100 transition-colors duration-200 relative'
                        onClick={() => {
                            navigate('/saved-jobs');
                        }}
                    >
                        <Bookmark className='h-5 w-5 text-gray-500' />
                    </button>
                )}

                {isAuthenticated ? (
                    <ProfileDropdown
                        isOpen={profileDropdownOpen}
                        onToggle={(e) => {
                            e.stopPropagation();
                            setProfileDropdownOpen(!profileDropdownOpen);
                        }}
                        avatar={user?.avatar || ''}
                        companyName={user?.name || ''}
                        email={user?.email || ''}
                        userRole={user?.role || ''}
                        onLogout={logout}
                    />
                ) : (
                    <>
                    <a href='/login' className='text-gray-600 hover:text-gray-900 transition-colors font-medium px-4 py-2 rounded-lg hover:bg-gray-50'>Login</a>
                    <a href='/signup' className='bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-sm hover:shadow'>Sign Up</a>
                    </>
                )}
                    
                
            </div>
        </div>
    </div>
  </header>
}

export default Navbar