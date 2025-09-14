import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  FileText, 
  Calendar, 
  Download, 
  Play, 
  Trash2, 
  Edit,
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Users
} from 'lucide-react';
import { customReportsAPI } from '../services/api';

const CustomReportBuilder = () => {
  const [reports, setReports] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBuilderModal, setShowBuilderModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newReport, setNewReport] = useState({
    name: '',
    description: '',
    type: 'STUDENT_PROGRESS',
    dataSources: [],
    filters: {},
    columns: [],
    scheduleFrequency: 'MANUAL'
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError(null);
      // For demo purposes, using user ID 1
      const response = await customReportsAPI.getUserReports(1);
      setReports(response.data || []);
    } catch (err) {
      setError('Failed to load reports');
      console.error('Error fetching reports:', err);
      // Fallback to mock data on error
      setReports(mockReports);
    } finally {
      setLoading(false);
    }
  };

  // Mock data
  const mockReports = [
    {
      id: 1,
      name: "Weekly Student Progress Report",
      description: "Comprehensive weekly progress tracking for all students",
      type: "STUDENT_PROGRESS",
      createdBy: "John Instructor",
      lastExecuted: "2024-01-15T10:30:00",
      scheduleFrequency: "WEEKLY",
      isActive: true,
      executions: 12
    },
    {
      id: 2,
      name: "At-Risk Students Alert",
      description: "Daily report of students requiring immediate attention",
      type: "AT_RISK_STUDENTS",
      createdBy: "Jane Admin",
      lastExecuted: "2024-01-15T08:00:00",
      scheduleFrequency: "DAILY",
      isActive: true,
      executions: 45
    },
    {
      id: 3,
      name: "Grade Distribution Analysis",
      description: "Monthly analysis of grade distribution across all cohorts",
      type: "GRADE_DISTRIBUTION",
      createdBy: "Mike Principal",
      lastExecuted: "2024-01-01T09:00:00",
      scheduleFrequency: "MONTHLY",
      isActive: true,
      executions: 6
    }
  ];

  const reportTypes = [
    { value: 'STUDENT_PROGRESS', label: 'Student Progress', icon: TrendingUp },
    { value: 'CLASS_PERFORMANCE', label: 'Class Performance', icon: BarChart3 },
    { value: 'ATTENDANCE_SUMMARY', label: 'Attendance Summary', icon: Calendar },
    { value: 'GRADE_DISTRIBUTION', label: 'Grade Distribution', icon: PieChart },
    { value: 'AT_RISK_STUDENTS', label: 'At-Risk Students', icon: FileText },
    { value: 'ENGAGEMENT_METRICS', label: 'Engagement Metrics', icon: TrendingUp }
  ];

  const dataSources = [
    { value: 'student_progress', label: 'Student Progress Tracker' },
    { value: 'activity_logs', label: 'Student Activity Logs' },
    { value: 'assessments', label: 'Assessment Results' },
    { value: 'assignments', label: 'Assignment Submissions' },
    { value: 'attendance', label: 'Attendance Records' },
    { value: 'forum_activity', label: 'Forum Activity' }
  ];

  const availableColumns = [
    { value: 'student_name', label: 'Student Name' },
    { value: 'overall_grade', label: 'Overall Grade' },
    { value: 'attendance_percentage', label: 'Attendance %' },
    { value: 'completion_percentage', label: 'Completion %' },
    { value: 'engagement_score', label: 'Engagement Score' },
    { value: 'risk_level', label: 'Risk Level' },
    { value: 'last_activity', label: 'Last Activity' },
    { value: 'missed_assignments', label: 'Missed Assignments' }
  ];

  useEffect(() => {
    setTimeout(() => {
      setReports(mockReports);
      setLoading(false);
    }, 1000);
  }, []);

  const handleCreateReport = () => {
    const report = {
      id: reports.length + 1,
      ...newReport,
      createdBy: "Current User",
      lastExecuted: null,
      isActive: true,
      executions: 0
    };
    setReports([...reports, report]);
    setShowCreateModal(false);
    setNewReport({
      name: '',
      description: '',
      type: 'STUDENT_PROGRESS',
      dataSources: [],
      filters: {},
      columns: [],
      scheduleFrequency: 'MANUAL'
    });
  };

  const executeReport = (reportId) => {
    // Simulate report execution
    setReports(reports.map(report => 
      report.id === reportId 
        ? { ...report, lastExecuted: new Date().toISOString(), executions: report.executions + 1 }
        : report
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Custom Report Builder</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Report
        </button>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">My Reports</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedule</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Run</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Executions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{report.name}</div>
                        <div className="text-sm text-gray-500">{report.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {report.type.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-900">{report.scheduleFrequency}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {report.lastExecuted ? new Date(report.lastExecuted).toLocaleDateString() : 'Never'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{report.executions}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => executeReport(report.id)}
                      className="text-green-600 hover:text-green-900"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedReport(report);
                        setShowBuilderModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-900">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Report Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Create New Report</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Report Name</label>
                <input
                  type="text"
                  value={newReport.name}
                  onChange={(e) => setNewReport({...newReport, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter report name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newReport.description}
                  onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                  placeholder="Describe what this report will show"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
                <select
                  value={newReport.type}
                  onChange={(e) => setNewReport({...newReport, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {reportTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Data Sources</label>
                <div className="grid grid-cols-2 gap-2">
                  {dataSources.map(source => (
                    <label key={source.value} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={newReport.dataSources.includes(source.value)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setNewReport({...newReport, dataSources: [...newReport.dataSources, source.value]});
                          } else {
                            setNewReport({...newReport, dataSources: newReport.dataSources.filter(ds => ds !== source.value)});
                          }
                        }}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">{source.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Schedule Frequency</label>
                <select
                  value={newReport.scheduleFrequency}
                  onChange={(e) => setNewReport({...newReport, scheduleFrequency: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="MANUAL">Manual</option>
                  <option value="DAILY">Daily</option>
                  <option value="WEEKLY">Weekly</option>
                  <option value="MONTHLY">Monthly</option>
                </select>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateReport}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Create Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Report Builder Modal */}
      {showBuilderModal && selectedReport && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-11/12 md:w-5/6 lg:w-4/5 shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900">Report Builder - {selectedReport.name}</h3>
              <button
                onClick={() => setShowBuilderModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Configuration Panel */}
              <div className="lg:col-span-1 space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Data Sources</h4>
                  <div className="space-y-2">
                    {dataSources.map(source => (
                      <label key={source.value} className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-gray-700">{source.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Filters</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                      <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm">
                        <option>Last 30 days</option>
                        <option>Last 3 months</option>
                        <option>This semester</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                      <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm">
                        <option>All levels</option>
                        <option>High & Critical only</option>
                        <option>Low risk only</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Panel */}
              <div className="lg:col-span-3">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Report Preview</h4>
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Attendance</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Risk Level</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          <tr>
                            <td className="px-4 py-2 text-sm text-gray-900">Alice Johnson</td>
                            <td className="px-4 py-2 text-sm text-gray-900">92.5%</td>
                            <td className="px-4 py-2 text-sm text-gray-900">95.0%</td>
                            <td className="px-4 py-2">
                              <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">LOW</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-4 py-2 text-sm text-gray-900">Bob Smith</td>
                            <td className="px-4 py-2 text-sm text-gray-900">65.0%</td>
                            <td className="px-4 py-2 text-sm text-gray-900">72.0%</td>
                            <td className="px-4 py-2">
                              <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">HIGH</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-end space-x-3">
                  <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </button>
                  <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                    <Play className="w-4 h-4 mr-2" />
                    Run Report
                  </button>
                  <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Report Templates */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Report Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reportTypes.slice(0, 6).map((type) => (
            <div key={type.value} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center mb-3">
                <type.icon className="w-6 h-6 text-blue-600 mr-3" />
                <span className="font-medium text-gray-900">{type.label}</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                Generate a {type.label.toLowerCase()} report with predefined metrics and filters.
              </p>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Use Template →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Executions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Executions</h2>
        <div className="space-y-3">
          {[
            { report: "Weekly Student Progress Report", status: "Completed", time: "2 hours ago", rows: 245 },
            { report: "At-Risk Students Alert", status: "Completed", time: "4 hours ago", rows: 18 },
            { report: "Grade Distribution Analysis", status: "Running", time: "5 minutes ago", rows: null },
            { report: "Engagement Metrics", status: "Failed", time: "1 day ago", rows: null }
          ].map((execution, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-gray-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{execution.report}</p>
                  <p className="text-xs text-gray-500">{execution.time}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                {execution.rows && (
                  <span className="text-sm text-gray-600">{execution.rows} rows</span>
                )}
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  execution.status === 'Completed' ? 'bg-green-100 text-green-800' :
                  execution.status === 'Running' ? 'bg-blue-100 text-blue-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {execution.status}
                </span>
                {execution.status === 'Completed' && (
                  <button className="text-blue-600 hover:text-blue-800">
                    <Download className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomReportBuilder;
