import { useState, useEffect } from 'react';
import { UserPlus, Users, Check, X, Clock, AlertCircle } from 'lucide-react';
import Navbar from './Navbar';

const ParentChildLink = ({ currentUser }) => {
  const [childLinks, setChildLinks] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [searchEmail, setSearchEmail] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchChildLinks();
    fetchPendingRequests();
  }, [currentUser]);

  const fetchChildLinks = async () => {
    try {
      // Mock data for demonstration
      const mockLinks = [
        {
          id: 1,
          child: {
            id: 2,
            firstName: 'Emma',
            lastName: 'Johnson',
            email: 'emma.johnson@student.edu',
            username: 'emma.j'
          },
          isActive: true,
          createdAt: '2024-01-15T10:00:00Z',
          approvedAt: '2024-01-15T10:30:00Z'
        },
        {
          id: 2,
          child: {
            id: 3,
            firstName: 'Michael',
            lastName: 'Johnson',
            email: 'michael.johnson@student.edu',
            username: 'michael.j'
          },
          isActive: true,
          createdAt: '2024-01-20T14:00:00Z',
          approvedAt: '2024-01-20T14:15:00Z'
        }
      ];
      setChildLinks(mockLinks);
    } catch (error) {
      console.error('Error fetching child links:', error);
    }
  };

  const fetchPendingRequests = async () => {
    try {
      // Mock pending requests
      const mockPending = [
        {
          id: 3,
          child: {
            id: 4,
            firstName: 'Sarah',
            lastName: 'Johnson',
            email: 'sarah.johnson@student.edu',
            username: 'sarah.j'
          },
          isActive: false,
          createdAt: '2024-12-24T09:00:00Z',
          approvedAt: null
        }
      ];
      setPendingRequests(mockPending);
    } catch (error) {
      console.error('Error fetching pending requests:', error);
    }
  };

  const searchStudents = async () => {
    if (!searchEmail.trim()) return;
    
    setLoading(true);
    try {
      // Mock search results
      const mockResults = [
        {
          id: 5,
          firstName: 'Alex',
          lastName: 'Smith',
          email: 'alex.smith@student.edu',
          username: 'alex.s'
        },
        {
          id: 6,
          firstName: 'Jordan',
          lastName: 'Davis',
          email: 'jordan.davis@student.edu',
          username: 'jordan.d'
        }
      ].filter(student => 
        student.email.toLowerCase().includes(searchEmail.toLowerCase()) ||
        student.firstName.toLowerCase().includes(searchEmail.toLowerCase()) ||
        student.lastName.toLowerCase().includes(searchEmail.toLowerCase())
      );
      
      setSearchResults(mockResults);
    } catch (error) {
      console.error('Error searching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendLinkRequest = async (studentId) => {
    try {
      setLoading(true);
      
      // Mock sending link request
      const student = searchResults.find(s => s.id === studentId);
      const newRequest = {
        id: Date.now(),
        child: student,
        isActive: false,
        createdAt: new Date().toISOString(),
        approvedAt: null
      };
      
      setPendingRequests([...pendingRequests, newRequest]);
      setShowLinkModal(false);
      setSearchEmail('');
      setSearchResults([]);
    } catch (error) {
      console.error('Error sending link request:', error);
    } finally {
      setLoading(false);
    }
  };

  const approveLinkRequest = async (requestId) => {
    try {
      const request = pendingRequests.find(r => r.id === requestId);
      if (!request) return;

      // Move from pending to approved
      const approvedLink = {
        ...request,
        isActive: true,
        approvedAt: new Date().toISOString()
      };

      setChildLinks([...childLinks, approvedLink]);
      setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
    } catch (error) {
      console.error('Error approving link request:', error);
    }
  };

  const rejectLinkRequest = async (requestId) => {
    try {
      setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
    } catch (error) {
      console.error('Error rejecting link request:', error);
    }
  };

  const removeLinkRequest = async (linkId) => {
    try {
      setChildLinks(childLinks.filter(l => l.id !== linkId));
    } catch (error) {
      console.error('Error removing link:', error);
    }
  };

  const isParentRole = currentUser?.roles?.some(role => role.name === 'PARENT');
  const isStudentRole = currentUser?.roles?.some(role => role.name === 'STUDENT');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentUser={currentUser} />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Parent-Child Links</h1>
            <p className="text-gray-600 mt-2">
              Manage parent-child account connections for monitoring academic progress
            </p>
          </div>
          {isParentRole && (
            <button
              onClick={() => setShowLinkModal(true)}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Link Child Account
            </button>
          )}
        </div>

        {/* Role-based content */}
        {!isParentRole && !isStudentRole && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
              <p className="text-yellow-800">
                Parent-child linking is only available for users with Parent or Student roles.
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Active Links */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center">
                <Users className="w-6 h-6 text-green-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">
                  {isParentRole ? 'My Children' : 'Linked Parents'} ({childLinks.length})
                </h2>
              </div>
            </div>
            
            <div className="p-6">
              {childLinks.length > 0 ? (
                <div className="space-y-4">
                  {childLinks.map((link) => (
                    <div key={link.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                          <span className="text-green-600 font-medium">
                            {link.child.firstName[0]}{link.child.lastName[0]}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {link.child.firstName} {link.child.lastName}
                          </h3>
                          <p className="text-sm text-gray-600">{link.child.email}</p>
                          <p className="text-xs text-gray-500">
                            Linked on {new Date(link.approvedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center text-green-600">
                          <Check className="w-4 h-4 mr-1" />
                          <span className="text-sm">Active</span>
                        </div>
                        <button
                          onClick={() => removeLinkRequest(link.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {isParentRole ? 'No Children Linked' : 'No Parents Linked'}
                  </h3>
                  <p className="text-gray-600">
                    {isParentRole 
                      ? 'Start by linking your child\'s account to monitor their progress.'
                      : 'No parent accounts are currently linked to your profile.'
                    }
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Pending Requests */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center">
                <Clock className="w-6 h-6 text-orange-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Pending Requests ({pendingRequests.length})
                </h2>
              </div>
            </div>
            
            <div className="p-6">
              {pendingRequests.length > 0 ? (
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                            <span className="text-orange-600 font-medium">
                              {request.child.firstName[0]}{request.child.lastName[0]}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {request.child.firstName} {request.child.lastName}
                            </h3>
                            <p className="text-sm text-gray-600">{request.child.email}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center text-orange-600">
                          <Clock className="w-4 h-4 mr-1" />
                          <span className="text-sm">Pending</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500">
                          Requested on {new Date(request.createdAt).toLocaleDateString()}
                        </p>
                        
                        {isStudentRole && (
                          <div className="flex space-x-2">
                            <button
                              onClick={() => approveLinkRequest(request.id)}
                              className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => rejectLinkRequest(request.id)}
                              className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                            >
                              Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Pending Requests</h3>
                  <p className="text-gray-600">
                    All link requests have been processed.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* How it Works */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">How Parent-Child Linking Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Parent Sends Request</h3>
              <p className="text-sm text-gray-600">
                Parent searches for their child's account using email or name and sends a link request.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-orange-600 font-bold">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Student Approves</h3>
              <p className="text-sm text-gray-600">
                Student receives the request and can approve or reject the parent-child link.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Access Granted</h3>
              <p className="text-sm text-gray-600">
                Once approved, parents can view their child's academic progress and receive updates.
              </p>
            </div>
          </div>
        </div>

        {/* Link Child Modal */}
        {showLinkModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">Link Child Account</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search by Email or Name
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={searchEmail}
                      onChange={(e) => setSearchEmail(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Enter student email or name"
                    />
                    <button
                      onClick={searchStudents}
                      disabled={loading}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
                    >
                      Search
                    </button>
                  </div>
                </div>

                {/* Search Results */}
                {searchResults.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="font-medium text-gray-900">Search Results</h3>
                    {searchResults.map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{student.firstName} {student.lastName}</h4>
                          <p className="text-sm text-gray-600">{student.email}</p>
                        </div>
                        <button
                          onClick={() => sendLinkRequest(student.id)}
                          disabled={loading}
                          className="px-3 py-1 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 disabled:opacity-50"
                        >
                          Send Request
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {searchEmail && searchResults.length === 0 && !loading && (
                  <p className="text-gray-500 text-center py-4">
                    No students found. Please check the email or name and try again.
                  </p>
                )}
              </div>

              <div className="flex justify-end space-x-4 mt-6">
                <button
                  onClick={() => {
                    setShowLinkModal(false);
                    setSearchEmail('');
                    setSearchResults([]);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ParentChildLink;
