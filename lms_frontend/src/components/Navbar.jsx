import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Home, 
  BookOpen, 
  Users, 
  Calendar, 
  Settings, 
  Bell, 
  LogOut, 
  User,
  FileText,
  MapPin,
  Trophy,
  MessageSquare,
  Brain,
  BarChart3,
  HelpCircle,
  GraduationCap,
  ChevronDown,
  ClipboardCheck,
  CheckSquare,
  FolderOpen,
  TrendingUp,
  UserCheck,
  PieChart,
  FileBarChart,
  Menu,
  X
} from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout, isAdmin, isTeacher, isStudent, isParent, hasRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Role-based navigation items
  const getNavigationItems = () => {
    const baseItems = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    ];

    // Admin navigation
    if (isAdmin()) {
      return [
        ...baseItems,
        { name: 'User Management', href: '/users', icon: Users },
    { name: 'Classes', href: '/classes', icon: BookOpen },
    { name: 'Content', href: '/content', icon: FileText },
    { name: 'Learning Paths', href: '/learning-paths', icon: MapPin },
    { name: 'Question Bank', href: '/question-bank', icon: HelpCircle },
    { name: 'Assessments', href: '/assessments', icon: GraduationCap },
    { name: 'Student Progress', href: '/student-progress', icon: TrendingUp },
        { name: 'Review Sessions', href: '/review-sessions', icon: Brain },
    { name: 'Instructor Dashboard', href: '/instructor-dashboard', icon: PieChart },
    { name: 'Analytics Dashboard', href: '/analytics-dashboard', icon: BarChart3 },
    { name: 'Custom Reports', href: '/custom-reports', icon: FileBarChart },
        { name: 'Tenant Config', href: '/tenant-config', icon: Settings },
      ];
    }

    // Teacher navigation
    if (isTeacher()) {
      return [
        ...baseItems,
        { name: 'My Classes', href: '/classes', icon: BookOpen },
        { name: 'Learning Paths', href: '/learning-paths', icon: MapPin },
        { name: 'Question Bank', href: '/question-bank', icon: HelpCircle },
        { name: 'Assessments', href: '/assessments', icon: GraduationCap },
        { name: 'Student Progress', href: '/student-progress', icon: TrendingUp },
        { name: 'Review Sessions', href: '/review-sessions', icon: Brain },
        { name: 'Grading', href: '/grading', icon: ClipboardCheck },
        { name: 'Content', href: '/content', icon: FileText },
        { name: 'Instructor Dashboard', href: '/instructor-dashboard', icon: PieChart },
        { name: 'Custom Reports', href: '/custom-reports', icon: FileBarChart },
        { name: 'Forums', href: '/forums', icon: MessageSquare },
        { name: 'Calendar', href: '/calendar', icon: Calendar },
      ];
    }

    // Student navigation
    if (isStudent()) {
      return [
        ...baseItems,
        { name: 'Enroll Classes', href: '/classes', icon: BookOpen },
        { name: 'Assignments', href: '/offline-assignments', icon: FolderOpen },
        { name: 'Question Bank', href: '/question-bank', icon: HelpCircle },
        { name: 'Review Sessions', href: '/review-sessions', icon: Brain },
        { name: 'Content', href: '/content', icon: FileText },
        { name: 'Gamification', href: '/gamification', icon: Trophy },
        { name: 'Forums', href: '/forums', icon: MessageSquare },
        { name: 'Calendar', href: '/calendar', icon: Calendar },
      ];
    }

    // Parent navigation
    if (isParent()) {
      return [
        ...baseItems,
        { name: 'Children Progress', href: '/student-progress', icon: TrendingUp },
        { name: 'Parent Portal', href: '/parent-portal', icon: UserCheck },
        { name: 'Analytics Dashboard', href: '/analytics-dashboard', icon: BarChart3 },
        { name: 'Gamification', href: '/gamification', icon: Trophy },
        { name: 'Forums', href: '/forums', icon: MessageSquare },
        { name: 'Calendar', href: '/calendar', icon: Calendar },
      ];
    }

    // Default navigation for users without specific roles
    return [
      ...baseItems,
      { name: 'Classes', href: '/classes', icon: BookOpen },
      { name: 'Content', href: '/content', icon: FileText },
      { name: 'Calendar', href: '/calendar', icon: Calendar },
    ];
  };

  const navigationItems = getNavigationItems();

  const userRole = user?.roles?.[0] || 'USER';
  const userName = user ? `${user.username}` : 'User';

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center">
              <BookOpen className="w-8 h-8 text-primary-600 mr-3" />
              <div>
                <span className="text-xl font-bold text-gray-900">EduVerse</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-gray-600 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button className="p-2 text-gray-400 hover:text-gray-600 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400"></span>
            </button>

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-3 text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium">
                    {user?.username?.[0] || 'U'}
                  </span>
                </div>
                <div className="hidden md:block text-left">
                  <span className="text-sm text-gray-600">{userName}</span>
                  <span className="text-xs text-gray-500">{userRole}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {/* Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  <Link
                    to="/profile"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <User className="w-4 h-4 mr-3" />
                    Profile
                  </Link>
                  <Link
                    to="/tenant-config"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <Settings className="w-4 h-4 mr-3" />
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Sign out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-gray-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
