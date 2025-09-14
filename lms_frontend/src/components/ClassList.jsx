import React, { useState, useEffect } from 'react';
import './ClassList.css';
import Swal from 'sweetalert2';

const ClassList = ({ refreshTrigger }) => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingClass, setEditingClass] = useState(null);
  const [editForm, setEditForm] = useState({
    className: '',
    description: '',
    subject: '',
    grade: '',
    maxStudents: '',
    schedule: '',
    location: '',
    startDate: '',
    endDate: ''
  });

  const fetchClasses = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8080/api/classes', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const classData = await response.json();
        setClasses(classData);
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

  const openEditModal = (cls) => {
    setEditingClass(cls);
    setEditForm({
      className: cls.className || '',
      description: cls.description || '',
      subject: cls.subject || '',
      grade: cls.grade || '',
      maxStudents: cls.maxStudents || '',
      schedule: cls.schedule || '',
      location: cls.location || '',
      startDate: cls.startDate ? new Date(cls.startDate).toISOString().slice(0,10) : '',
      endDate: cls.endDate ? new Date(cls.endDate).toISOString().slice(0,10) : ''
    });
  };

  const closeEditModal = () => {
    setEditingClass(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const saveEdit = async () => {
    try {
      const token = localStorage.getItem('token');
      const payload = {
        id: editingClass.id,
        className: editForm.className,
        description: editForm.description,
        subject: editForm.subject,
        grade: editForm.grade,
        maxStudents: editForm.maxStudents ? parseInt(editForm.maxStudents) : null,
        schedule: editForm.schedule,
        location: editForm.location,
        startDate: editForm.startDate || null,
        endDate: editForm.endDate || null,
        tenantId: editingClass.tenantId || editingClass.tenant?.id,
        instructorId: editingClass.instructorId || editingClass.instructor?.id,
        isActive: editingClass.isActive
      };

      const res = await fetch(`http://localhost:8080/api/classes/${editingClass.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || 'Update failed');
      }

      await Swal.fire({ icon: 'success', title: 'Class updated', timer: 1200, showConfirmButton: false });
      // Refresh list
      fetchClasses();
      closeEditModal();
    } catch (err) {
      console.error('Update error', err);
      Swal.fire('Error', 'Failed to update class.', 'error');
    }
  };

  useEffect(() => {
    fetchClasses();
  }, [refreshTrigger]);

  const handleDeleteClass = async (classId) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This class will be permanently deleted!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });
    if (!result.isConfirmed) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/classes/${classId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setClasses(classes.filter(cls => cls.id !== classId));
        Swal.fire('Deleted!', 'Class has been deleted.', 'success');
      } else {
        setError('Failed to delete class');
        Swal.fire('Error', 'Failed to delete class.', 'error');
      }
    } catch (error) {
      console.error('Error deleting class:', error);
      setError('Network error. Please try again.');
      Swal.fire('Error', 'Network error. Please try again.', 'error');
    }
  };

  if (loading) {
    return <div className="loading">Loading classes...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="class-list">
      <div className="class-list-header">
        <h3>All Classes</h3>
        <span className="class-count">{classes.length} classes</span>
      </div>

      {classes.length === 0 ? (
        <div className="no-classes">
          <p>No classes created yet.</p>
          <p>Click "Create Class" to add your first class.</p>
        </div>
      ) : (
        <div className="classes-grid">
          {classes.map(cls => (
            <div key={cls.id} className="class-card">
              <div className="class-card-header">
                <h4 className="class-name">{cls.className}</h4>
                <div className="class-actions">
                  <button 
                    className="delete-btn"
                    onClick={() => handleDeleteClass(cls.id)}
                    title="Delete Class"
                  >
                    🗑️
                  </button>
                  <button 
                    className="edit-btn"
                    onClick={() => openEditModal(cls)}
                    title="Edit Class"
                    style={{ marginLeft: 8 }}
                  >
                    ✏️
                  </button>
                </div>
              </div>

              <div className="class-details">
                {cls.subject && (
                  <div className="detail-item">
                    <span className="detail-label">Subject:</span>
                    <span className="detail-value">{cls.subject}</span>
                  </div>
                )}

                {cls.grade && (
                  <div className="detail-item">
                    <span className="detail-label">Grade:</span>
                    <span className="detail-value">{cls.grade}</span>
                  </div>
                )}

                {cls.schedule && (
                  <div className="detail-item">
                    <span className="detail-label">Schedule:</span>
                    <span className="detail-value">{cls.schedule}</span>
                  </div>
                )}

                {cls.location && (
                  <div className="detail-item">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{cls.location}</span>
                  </div>
                )}

                {cls.maxStudents && (
                  <div className="detail-item">
                    <span className="detail-label">Capacity:</span>
                    <span className="detail-value">
                      {cls.students ? cls.students.length : 0} / {cls.maxStudents}
                    </span>
                  </div>
                )}

                {cls.description && (
                  <div className="class-description">
                    <p>{cls.description}</p>
                  </div>
                )}
              </div>

              <div className="class-footer">
                <div className="class-status">
                  <span className={`status-badge ${cls.isActive ? 'active' : 'inactive'}`}>
                    {cls.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                
                <div className="class-dates">
                  {cls.createdAt && (
                    <span className="created-date">
                      Created: {new Date(cls.createdAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingClass && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit Class</h3>
              <button onClick={closeEditModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <input name="className" value={editForm.className} onChange={handleEditChange} placeholder="Class Name" />
                <input name="subject" value={editForm.subject} onChange={handleEditChange} placeholder="Subject" />
              </div>
              <div className="form-row">
                <input name="grade" value={editForm.grade} onChange={handleEditChange} placeholder="Grade" />
                <input name="maxStudents" type="number" value={editForm.maxStudents} onChange={handleEditChange} placeholder="Max Students" />
              </div>
              <div className="form-row">
                <input name="schedule" value={editForm.schedule} onChange={handleEditChange} placeholder="Schedule" />
                <input name="location" value={editForm.location} onChange={handleEditChange} placeholder="Location" />
              </div>
              <div className="form-row">
                <input name="startDate" type="date" value={editForm.startDate} onChange={handleEditChange} />
                <input name="endDate" type="date" value={editForm.endDate} onChange={handleEditChange} />
              </div>
              <textarea name="description" value={editForm.description} onChange={handleEditChange} placeholder="Description" />
            </div>
            <div className="modal-footer">
              <button onClick={closeEditModal}>Cancel</button>
              <button onClick={saveEdit}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassList;
