import React, { useState, useEffect } from 'react';
import './StudentClassEnrollment.css';

const StudentClassEnrollment = ({ studentId }) => {
  const [availableClasses, setAvailableClasses] = useState([]);
  const [enrolledClasses, setEnrolledClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrolling, setEnrolling] = useState({});

  useEffect(() => {
    fetchClasses();
  }, [studentId]);

  const fetchClasses = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch available classes for student
      const availableResponse = await fetch(`http://localhost:8080/api/classes/available/${studentId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      // Fetch enrolled classes for student
      const enrolledResponse = await fetch(`http://localhost:8080/api/classes/student/${studentId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (availableResponse.ok && enrolledResponse.ok) {
        const availableData = await availableResponse.json();
        const enrolledData = await enrolledResponse.json();
        
        setAvailableClasses(availableData);
        setEnrolledClasses(enrolledData);
      } else {
        setError('Failed to fetch classes');
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (classId) => {
    setEnrolling(prev => ({ ...prev, [classId]: true }));
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/classes/${classId}/enroll/${studentId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Refresh the class lists
        await fetchClasses();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to enroll in class');
      }
    } catch (error) {
      console.error('Error enrolling in class:', error);
      setError('Network error. Please try again.');
    } finally {
      setEnrolling(prev => ({ ...prev, [classId]: false }));
    }
  };

  const handleUnenroll = async (classId) => {
    if (!window.confirm('Are you sure you want to unenroll from this class?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/classes/${classId}/unenroll/${studentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Refresh the class lists
        await fetchClasses();
      } else {
        setError('Failed to unenroll from class');
      }
    } catch (error) {
      console.error('Error unenrolling from class:', error);
      setError('Network error. Please try again.');
    }
  };

  if (loading) {
    return <div className="loading">Loading classes...</div>;
  }

  return (
    <div className="student-enrollment">
      {error && <div className="error-message">{error}</div>}
      
      <div className="enrollment-sections">
        {/* Enrolled Classes Section */}
        <div className="enrolled-section">
          <h3>My Classes ({enrolledClasses.length})</h3>
          
          {enrolledClasses.length === 0 ? (
            <div className="no-classes">
              <p>You are not enrolled in any classes yet.</p>
            </div>
          ) : (
            <div className="classes-grid">
              {enrolledClasses.map(cls => (
                <div key={cls.id} className="class-card enrolled">
                  <div className="class-header">
                    <h4>{cls.className}</h4>
                    <span className="enrolled-badge">Enrolled</span>
                  </div>
                  
                  <div className="class-details">
                    {cls.subject && <p><strong>Subject:</strong> {cls.subject}</p>}
                    {cls.grade && <p><strong>Grade:</strong> {cls.grade}</p>}
                    {cls.schedule && <p><strong>Schedule:</strong> {cls.schedule}</p>}
                    {cls.location && <p><strong>Location:</strong> {cls.location}</p>}
                    {cls.description && <p><strong>Description:</strong> {cls.description}</p>}
                  </div>
                  
                  <button 
                    className="unenroll-btn"
                    onClick={() => handleUnenroll(cls.id)}
                  >
                    Unenroll
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Available Classes Section */}
        <div className="available-section">
          <h3>Available Classes ({availableClasses.length})</h3>
          
          {availableClasses.length === 0 ? (
            <div className="no-classes">
              <p>No classes available for enrollment.</p>
            </div>
          ) : (
            <div className="classes-grid">
              {availableClasses.map(cls => (
                <div key={cls.id} className="class-card available">
                  <div className="class-header">
                    <h4>{cls.className}</h4>
                    <span className="available-badge">Available</span>
                  </div>
                  
                  <div className="class-details">
                    {cls.subject && <p><strong>Subject:</strong> {cls.subject}</p>}
                    {cls.grade && <p><strong>Grade:</strong> {cls.grade}</p>}
                    {cls.schedule && <p><strong>Schedule:</strong> {cls.schedule}</p>}
                    {cls.location && <p><strong>Location:</strong> {cls.location}</p>}
                    {cls.maxStudents && (
                      <p><strong>Capacity:</strong> {cls.students ? cls.students.length : 0} / {cls.maxStudents}</p>
                    )}
                    {cls.description && <p><strong>Description:</strong> {cls.description}</p>}
                  </div>
                  
                  <button 
                    className="enroll-btn"
                    onClick={() => handleEnroll(cls.id)}
                    disabled={enrolling[cls.id]}
                  >
                    {enrolling[cls.id] ? 'Enrolling...' : 'Enroll'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentClassEnrollment;
