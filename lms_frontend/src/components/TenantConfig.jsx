import { useState, useEffect } from 'react';
import { Settings, Palette, Globe, Save, Building, GraduationCap, Users } from 'lucide-react';
import Navbar from './Navbar';

const TenantConfig = ({ tenant, setTenant }) => {
  const [config, setConfig] = useState({
    name: '',
    subdomain: '',
    tenantType: 'SCHOOL',
    description: '',
    logoUrl: '',
    primaryColor: '#3b82f6',
    secondaryColor: '#64748b',
    isActive: true
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (tenant) {
      setConfig({
        name: tenant.name || '',
        subdomain: tenant.subdomain || '',
        tenantType: tenant.tenantType || 'SCHOOL',
        description: tenant.description || '',
        logoUrl: tenant.logoUrl || '',
        primaryColor: tenant.primaryColor || '#3b82f6',
        secondaryColor: tenant.secondaryColor || '#64748b',
        isActive: tenant.isActive !== undefined ? tenant.isActive : true
      });
    }
  }, [tenant]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // API call to update tenant configuration
      const response = await fetch(`http://localhost:8080/api/tenants/${tenant?.id || 1}`, {
        method: tenant?.id ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config)
      });

      if (response.ok) {
        const updatedTenant = await response.json();
        setTenant(updatedTenant);
        localStorage.setItem('tenant', JSON.stringify(updatedTenant));
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (error) {
      console.error('Error updating tenant configuration:', error);
      // For demo purposes, save locally
      const updatedTenant = { ...tenant, ...config, id: tenant?.id || 1 };
      setTenant(updatedTenant);
      localStorage.setItem('tenant', JSON.stringify(updatedTenant));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const tenantTypes = [
    {
      value: 'SCHOOL',
      label: 'School',
      icon: <Building className="w-5 h-5" />,
      description: 'K-12 educational institution with students, teachers, and parents'
    },
    {
      value: 'COLLEGE',
      label: 'College/University',
      icon: <GraduationCap className="w-5 h-5" />,
      description: 'Higher education institution with courses, faculty, and students'
    },
    {
      value: 'COACHING',
      label: 'Coaching Institute',
      icon: <Users className="w-5 h-5" />,
      description: 'Training center with batches, instructors, and candidates'
    }
  ];

  const getTerminologyPreview = (type) => {
    switch (type) {
      case 'COLLEGE':
        return {
          classes: 'Courses',
          students: 'Students',
          teachers: 'Faculty',
          batches: 'Sections'
        };
      case 'COACHING':
        return {
          classes: 'Batches',
          students: 'Candidates',
          teachers: 'Instructors',
          batches: 'Groups'
        };
      default:
        return {
          classes: 'Classes',
          students: 'Students',
          teachers: 'Teachers',
          batches: 'Classes'
        };
    }
  };

  const terminology = getTerminologyPreview(config.tenantType);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentUser={{ firstName: 'Admin' }} tenant={tenant} />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tenant Configuration</h1>
            <p className="text-gray-600 mt-2">
              Configure your institution settings and branding
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={loading}
            className={`px-6 py-3 rounded-lg font-medium flex items-center transition-colors ${
              saved 
                ? 'bg-green-600 text-white' 
                : 'bg-primary-600 text-white hover:bg-primary-700'
            } disabled:opacity-50`}
          >
            <Save className="w-5 h-5 mr-2" />
            {loading ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>

        <div className="space-y-8">
          {/* Basic Information */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-6">
              <Settings className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Basic Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Institution Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={config.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter institution name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subdomain
                </label>
                <div className="flex">
                  <input
                    type="text"
                    name="subdomain"
                    value={config.subdomain}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="myschool"
                  />
                  <span className="px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg text-gray-600">
                    .eduverse.com
                  </span>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={config.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Brief description of your institution"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Logo URL
                </label>
                <input
                  type="url"
                  name="logoUrl"
                  value={config.logoUrl}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="https://example.com/logo.png"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  name="isActive"
                  checked={config.isActive}
                  onChange={handleInputChange}
                  className="mr-2 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                  Active Institution
                </label>
              </div>
            </div>
          </div>

          {/* Institution Type */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-6">
              <Globe className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Institution Type</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tenantTypes.map((type) => (
                <div
                  key={type.value}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    config.tenantType === type.value
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setConfig(prev => ({ ...prev, tenantType: type.value }))}
                >
                  <div className="flex items-center mb-3">
                    <div className={`p-2 rounded-lg mr-3 ${
                      config.tenantType === type.value ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {type.icon}
                    </div>
                    <span className="font-semibold">{type.label}</span>
                  </div>
                  <p className="text-sm text-gray-600">{type.description}</p>
                </div>
              ))}
            </div>

            {/* Terminology Preview */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-3">Terminology Preview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Classes:</span>
                  <span className="ml-2 font-medium">{terminology.classes}</span>
                </div>
                <div>
                  <span className="text-gray-600">Students:</span>
                  <span className="ml-2 font-medium">{terminology.students}</span>
                </div>
                <div>
                  <span className="text-gray-600">Teachers:</span>
                  <span className="ml-2 font-medium">{terminology.teachers}</span>
                </div>
                <div>
                  <span className="text-gray-600">Groups:</span>
                  <span className="ml-2 font-medium">{terminology.batches}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Branding & Colors */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center mb-6">
              <Palette className="w-6 h-6 text-primary-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Branding & Colors</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Color
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    name="primaryColor"
                    value={config.primaryColor}
                    onChange={handleInputChange}
                    className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    name="primaryColor"
                    value={config.primaryColor}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="#3b82f6"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Secondary Color
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    name="secondaryColor"
                    value={config.secondaryColor}
                    onChange={handleInputChange}
                    className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    name="secondaryColor"
                    value={config.secondaryColor}
                    onChange={handleInputChange}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="#64748b"
                  />
                </div>
              </div>
            </div>

            {/* Color Preview */}
            <div className="mt-6">
              <h3 className="font-medium text-gray-900 mb-3">Color Preview</h3>
              <div className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-8 h-8 rounded"
                    style={{ backgroundColor: config.primaryColor }}
                  ></div>
                  <span className="text-sm text-gray-600">Primary</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-8 h-8 rounded"
                    style={{ backgroundColor: config.secondaryColor }}
                  ></div>
                  <span className="text-sm text-gray-600">Secondary</span>
                </div>
              </div>
            </div>

            {/* Preview Card */}
            <div className="mt-6 p-4 border rounded-lg">
              <h3 className="font-medium text-gray-900 mb-3">Preview</h3>
              <div className="p-4 rounded-lg" style={{ backgroundColor: config.primaryColor }}>
                <h4 className="text-white font-semibold">{config.name || 'Your Institution'}</h4>
                <p className="text-white opacity-90 text-sm mt-1">
                  {config.tenantType} Management System
                </p>
                <button 
                  className="mt-3 px-4 py-2 bg-white rounded text-sm font-medium"
                  style={{ color: config.primaryColor }}
                >
                  Sample Button
                </button>
              </div>
            </div>
          </div>

          {/* Feature Configuration */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Feature Configuration</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Parent-Child Linking</h3>
                  <p className="text-sm text-gray-600">Allow parents to link to student accounts</p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked={config.tenantType === 'SCHOOL'}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Advanced Calendar</h3>
                  <p className="text-sm text-gray-600">Enable advanced calendar features</p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked={true}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Batch Management</h3>
                  <p className="text-sm text-gray-600">Enable batch/group management features</p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked={true}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantConfig;
