import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus, Clock, MapPin, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { calendarAPI } from '../services/api';
import Navbar from './Navbar';

const Calendar = () => {
  const { user, isAdmin, isTeacher, isStudent } = useAuth();
  
  // Mock tenant and currentUser data - replace with actual context when available
  const tenant = user?.tenant || { tenantType: 'SCHOOL' };
  const currentUser = user;
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(false);

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    eventType: 'CLASS',
    startTime: '',
    endTime: '',
    location: '',
    isAllDay: false
  });

  useEffect(() => {
    fetchEvents();
  }, [currentDate, user]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await calendarAPI.getAllEvents();
      setEvents(response.data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
      // Fallback to mock events data
      const mockEvents = [
        {
          id: 1,
          title: 'Mathematics Class',
          description: 'Advanced calculus for grade 12',
          eventType: 'CLASS',
          startTime: new Date(2024, 11, 25, 10, 0),
          endTime: new Date(2024, 11, 25, 11, 0),
          location: 'Room 101',
          isAllDay: false,
          classBatch: { name: 'Math Grade 12' }
        },
        {
          id: 2,
          title: 'Science Fair',
          description: 'Annual science exhibition',
          eventType: 'EVENT',
          startTime: new Date(2024, 11, 28, 9, 0),
          endTime: new Date(2024, 11, 28, 17, 0),
          location: 'Main Hall',
          isAllDay: false
        },
        {
          id: 3,
          title: 'Assignment Due: Physics Lab Report',
          description: 'Submit your physics lab report',
          eventType: 'ASSIGNMENT_DUE',
          startTime: new Date(2024, 11, 30, 23, 59),
          endTime: new Date(2024, 11, 30, 23, 59),
          location: 'Online',
          isAllDay: false
        },
        {
          id: 4,
          title: 'Winter Break',
          description: 'School holiday',
          eventType: 'HOLIDAY',
          startTime: new Date(2024, 11, 22),
          endTime: new Date(2025, 0, 5),
          location: '',
          isAllDay: true
        }
      ];
      setEvents(mockEvents);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      const eventData = {
        title: newEvent.title,
        description: newEvent.description,
        eventType: newEvent.eventType,
        startTime: new Date(newEvent.startTime),
        endTime: new Date(newEvent.endTime),
        location: newEvent.location,
        isAllDay: newEvent.isAllDay
      };

      const response = await calendarAPI.createEvent(eventData);
      
      if (response?.data) {
        setEvents([...events, response.data]);
      } else {
        // Fallback to mock creation
        const createdEvent = {
          id: Date.now(),
          ...eventData,
          classBatch: null
        };
        setEvents([...events, createdEvent]);
      }
      
      setNewEvent({
        title: '',
        description: '',
        eventType: 'CLASS',
        startTime: '',
        endTime: '',
        location: '',
        isAllDay: false
      });
      setShowCreateModal(false);
    } catch (error) {
      console.error('Error creating event:', error);
    } finally {
      setLoading(false);
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'CLASS': return 'bg-blue-500';
      case 'EVENT': return 'bg-green-500';
      case 'ASSIGNMENT_DUE': return 'bg-red-500';
      case 'EXAM': return 'bg-purple-500';
      case 'MEETING': return 'bg-orange-500';
      case 'HOLIDAY': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getEventTypeLabel = (type) => {
    return type.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getEventsForDay = (day) => {
    return events.filter(event => {
      if (event.isAllDay) {
        return day >= new Date(event.startTime.getFullYear(), event.startTime.getMonth(), event.startTime.getDate()) &&
               day <= new Date(event.endTime.getFullYear(), event.endTime.getMonth(), event.endTime.getDate());
      }
      return isSameDay(event.startTime, day);
    });
  };

  const getEventsForSelectedDate = () => {
    return events.filter(event => {
      if (event.isAllDay) {
        return selectedDate >= new Date(event.startTime.getFullYear(), event.startTime.getMonth(), event.startTime.getDate()) &&
               selectedDate <= new Date(event.endTime.getFullYear(), event.endTime.getMonth(), event.endTime.getDate());
      }
      return isSameDay(event.startTime, selectedDate);
    }).sort((a, b) => a.startTime - b.startTime);
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentUser={currentUser} tenant={tenant} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
            <p className="text-gray-600 mt-2">
              Manage your schedule and upcoming events
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Event
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border">
              {/* Calendar Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-semibold text-gray-900">
                  {format(currentDate, 'MMMM yyyy')}
                </h2>
                <div className="flex space-x-2">
                  <button
                    onClick={() => navigateMonth(-1)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentDate(new Date())}
                    className="px-4 py-2 text-sm bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100"
                  >
                    Today
                  </button>
                  <button
                    onClick={() => navigateMonth(1)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="p-6">
                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map(day => {
                    const dayEvents = getEventsForDay(day);
                    const isSelected = isSameDay(day, selectedDate);
                    const isCurrentMonth = isSameMonth(day, currentDate);
                    const isTodayDate = isToday(day);

                    return (
                      <div
                        key={day.toISOString()}
                        onClick={() => setSelectedDate(day)}
                        className={`
                          min-h-[100px] p-2 border rounded-lg cursor-pointer transition-colors
                          ${isSelected ? 'bg-primary-50 border-primary-200' : 'hover:bg-gray-50'}
                          ${!isCurrentMonth ? 'text-gray-400' : ''}
                        `}
                      >
                        <div className={`
                          text-sm font-medium mb-1
                          ${isTodayDate ? 'bg-primary-600 text-white w-6 h-6 rounded-full flex items-center justify-center' : ''}
                        `}>
                          {format(day, 'd')}
                        </div>
                        
                        <div className="space-y-1">
                          {dayEvents.slice(0, 3).map(event => (
                            <div
                              key={event.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedEvent(event);
                              }}
                              className={`
                                text-xs p-1 rounded text-white truncate cursor-pointer
                                ${getEventTypeColor(event.eventType)}
                              `}
                              title={event.title}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 3 && (
                            <div className="text-xs text-gray-500">
                              +{dayEvents.length - 3} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Selected Date Events */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {format(selectedDate, 'MMMM d, yyyy')}
              </h3>
              
              <div className="space-y-3">
                {getEventsForSelectedDate().map(event => (
                  <div
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                  >
                    <div className="flex items-center mb-2">
                      <div className={`w-3 h-3 rounded-full mr-2 ${getEventTypeColor(event.eventType)}`}></div>
                      <span className="font-medium text-sm">{event.title}</span>
                    </div>
                    
                    {!event.isAllDay && (
                      <div className="flex items-center text-xs text-gray-600 mb-1">
                        <Clock className="w-3 h-3 mr-1" />
                        {format(event.startTime, 'h:mm a')} - {format(event.endTime, 'h:mm a')}
                      </div>
                    )}
                    
                    {event.location && (
                      <div className="flex items-center text-xs text-gray-600">
                        <MapPin className="w-3 h-3 mr-1" />
                        {event.location}
                      </div>
                    )}
                  </div>
                ))}
                
                {getEventsForSelectedDate().length === 0 && (
                  <p className="text-gray-500 text-sm text-center py-4">
                    No events scheduled
                  </p>
                )}
              </div>
            </div>

            {/* Event Types Legend */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Types</h3>
              
              <div className="space-y-2">
                {['CLASS', 'EVENT', 'ASSIGNMENT_DUE', 'EXAM', 'MEETING', 'HOLIDAY'].map(type => (
                  <div key={type} className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-3 ${getEventTypeColor(type)}`}></div>
                    <span className="text-sm text-gray-700">{getEventTypeLabel(type)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Create Event Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-semibold mb-4">Create New Event</h2>
              
              <form onSubmit={handleCreateEvent}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Title
                    </label>
                    <input
                      type="text"
                      required
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Enter event title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      rows="3"
                      placeholder="Enter description"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Event Type
                    </label>
                    <select
                      value={newEvent.eventType}
                      onChange={(e) => setNewEvent({...newEvent, eventType: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="CLASS">Class</option>
                      <option value="EVENT">Event</option>
                      <option value="ASSIGNMENT_DUE">Assignment Due</option>
                      <option value="EXAM">Exam</option>
                      <option value="MEETING">Meeting</option>
                      <option value="HOLIDAY">Holiday</option>
                    </select>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isAllDay"
                      checked={newEvent.isAllDay}
                      onChange={(e) => setNewEvent({...newEvent, isAllDay: e.target.checked})}
                      className="mr-2"
                    />
                    <label htmlFor="isAllDay" className="text-sm text-gray-700">
                      All Day Event
                    </label>
                  </div>

                  {!newEvent.isAllDay && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Start Time
                        </label>
                        <input
                          type="time"
                          required
                          value={newEvent.startTime}
                          onChange={(e) => setNewEvent({...newEvent, startTime: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          End Time
                        </label>
                        <input
                          type="time"
                          required
                          value={newEvent.endTime}
                          onChange={(e) => setNewEvent({...newEvent, endTime: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={newEvent.location}
                      onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Enter location"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
                  >
                    {loading ? 'Creating...' : 'Create Event'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Event Details Modal */}
        {selectedEvent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">{selectedEvent.title}</h2>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className={`w-4 h-4 rounded-full mr-3 ${getEventTypeColor(selectedEvent.eventType)}`}></div>
                  <span className="text-sm font-medium">{getEventTypeLabel(selectedEvent.eventType)}</span>
                </div>

                {selectedEvent.description && (
                  <p className="text-gray-600">{selectedEvent.description}</p>
                )}

                <div className="flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  {selectedEvent.isAllDay ? (
                    <span>All Day</span>
                  ) : (
                    <span>
                      {format(selectedEvent.startTime, 'MMM d, yyyy h:mm a')} - 
                      {format(selectedEvent.endTime, 'h:mm a')}
                    </span>
                  )}
                </div>

                {selectedEvent.location && (
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    {selectedEvent.location}
                  </div>
                )}

                {selectedEvent.classBatch && (
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2" />
                    {selectedEvent.classBatch.name}
                  </div>
                )}
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calendar;
