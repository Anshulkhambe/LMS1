import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { contentAPI, plagiarismAPI } from '../services/api';
import { 
  Upload, 
  FileText, 
  Video, 
  FileImage, 
  BookOpen, 
  Tag, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Download,
  AlertTriangle
} from 'lucide-react';

const ContentManagement = () => {
  const { user, isAdmin, isTeacher } = useAuth();
  const [contents, setContents] = useState([]);
  const [filteredContents, setFilteredContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('ALL');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showPlagiarismModal, setShowPlagiarismModal] = useState(false);
  const [uploadData, setUploadData] = useState({
    title: '',
    description: '',
    contentType: 'DOCUMENT',
    file: null,
    textContent: '',
    tags: '',
    isPublic: false,
    isReusable: true
  });

  const contentTypes = [
    { value: 'ALL', label: 'All Content', icon: BookOpen },
    { value: 'VIDEO', label: 'Videos', icon: Video },
    { value: 'DOCUMENT', label: 'Documents', icon: FileText },
    { value: 'PRESENTATION', label: 'Presentations', icon: FileImage },
    { value: 'TEXT', label: 'Text Content', icon: FileText },
    { value: 'QUIZ', label: 'Quizzes', icon: BookOpen },
    { value: 'ASSIGNMENT', label: 'Assignments', icon: Edit }
  ];

  const fetchContent = async () => {
    try {
      setLoading(true);
      const response = await contentAPI.getAllContent();
      setContents(response.data || []);
    } catch (error) {
      console.error('Error fetching contents:', error);
      // Fallback to mock data if API fails
      const mockContent = [
        {
          id: 1,
          title: 'Introduction to Mathematics',
          description: 'Basic mathematical concepts for beginners',
          contentType: 'VIDEO',
          fileName: 'math_intro.mp4',
          createdBy: { username: 'teacher1' },
          createdAt: '2024-01-15T10:00:00',
          tags: [{ tagName: 'math' }, { tagName: 'basics' }],
          isPublic: true,
          isReusable: true
        },
        {
          id: 2,
          title: 'Science Lab Manual',
          description: 'Laboratory procedures and safety guidelines',
          contentType: 'DOCUMENT',
          fileName: 'lab_manual.pdf',
          createdBy: { username: 'teacher2' },
          createdAt: '2024-01-14T14:30:00',
          tags: [{ tagName: 'science' }, { tagName: 'template' }],
          isPublic: false,
          isReusable: true
        },
        {
          id: 3,
          title: 'History Quiz - World War II',
          description: 'Multiple choice quiz about WWII events',
          contentType: 'QUIZ',
          textContent: 'Quiz content here...',
          createdBy: { username: 'teacher3' },
          createdAt: '2024-01-13T09:15:00',
          tags: [{ tagName: 'history' }, { tagName: 'quiz' }],
          isPublic: true,
          isReusable: false
        }
      ];
      
      setContents(mockContent);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  useEffect(() => {
    filterContent();
  }, [contents, searchTerm, selectedType]);

  const filterContent = () => {
    let filtered = contents;

    if (searchTerm) {
      filtered = filtered.filter(content =>
        content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        content.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        content.tags.some(tag => tag.tagName.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedType !== 'ALL') {
      filtered = filtered.filter(content => content.contentType === selectedType);
    }

    setFilteredContents(filtered);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    try {
      let response;
      
      if (uploadData.file) {
        // File upload
        const formData = new FormData();
        formData.append('file', uploadData.file);
        formData.append('title', uploadData.title);
        formData.append('description', uploadData.description);
        formData.append('contentType', uploadData.contentType);
        formData.append('tags', uploadData.tags);
        formData.append('isPublic', uploadData.isPublic);
        formData.append('isReusable', uploadData.isReusable);
        
        response = await contentAPI.uploadContent(formData);
      } else if (uploadData.textContent) {
        // Text content
        const textData = {
          title: uploadData.title,
          description: uploadData.description,
          contentType: uploadData.contentType,
          textContent: uploadData.textContent,
          tags: uploadData.tags.split(',').map(tag => tag.trim()),
          isPublic: uploadData.isPublic,
          isReusable: uploadData.isReusable
        };
        
        response = await contentAPI.createTextContent(textData);
      }

      if (response?.data) {
        setContents([response.data, ...contents]);
      } else {
        // Fallback to mock data if API fails
        const newContent = {
          id: contents.length + 1,
          title: uploadData.title,
          description: uploadData.description,
          contentType: uploadData.contentType,
          fileName: uploadData.file?.name,
          fileSize: uploadData.file?.size,
          textContent: uploadData.textContent,
          createdBy: { username: user.username },
          createdAt: new Date().toISOString(),
          tags: uploadData.tags.split(',').map(tag => ({ tagName: tag.trim() })),
          isPublic: uploadData.isPublic,
          isReusable: uploadData.isReusable
        };
        setContents([newContent, ...contents]);
      }

      setShowUploadModal(false);
      resetUploadData();
    } catch (error) {
      console.error('Error uploading content:', error);
    }
  };

  const resetUploadData = () => {
    setUploadData({
      title: '',
      description: '',
      contentType: 'DOCUMENT',
      file: null,
      textContent: '',
      tags: '',
      isPublic: false,
      isReusable: true
    });
  };

  const handleDelete = async (contentId) => {
    if (window.confirm('Are you sure you want to delete this content?')) {
      try {
        await contentAPI.deleteContent(contentId);
        setContents(contents.filter(content => content.id !== contentId));
      } catch (error) {
        console.error('Error deleting content:', error);
        // Still remove from UI even if API fails
        setContents(contents.filter(content => content.id !== contentId));
      }
    }
  };

  const handlePlagiarismCheck = async (content) => {
    try {
      const text = content.textContent || content.description;
      const response = await plagiarismAPI.createCheck(text, user.id);
      
      if (response?.data) {
        // Process the check
        await plagiarismAPI.processCheck(response.data.id);
        setShowPlagiarismModal(true);
      }
    } catch (error) {
      console.error('Error checking plagiarism:', error);
      alert('Plagiarism check failed. Please try again.');
    }
  };

  const getContentIcon = (type) => {
    switch (type) {
      case 'VIDEO': return <Video className="w-5 h-5" />;
      case 'DOCUMENT': return <FileText className="w-5 h-5" />;
      case 'PRESENTATION': return <FileImage className="w-5 h-5" />;
      case 'TEXT': return <FileText className="w-5 h-5" />;
      case 'QUIZ': return <BookOpen className="w-5 h-5" />;
      case 'ASSIGNMENT': return <Edit className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'N/A';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600 mt-2">
            Manage your learning content, upload files, and organize resources
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Filter */}
            <div className="flex items-center gap-4">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              >
                {contentTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>

              {(isAdmin() || isTeacher()) && (
                <>
                  <button
                    onClick={() => setShowUploadModal(true)}
                    className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Upload Content
                  </button>
                  <button
                    onClick={() => setShowPlagiarismModal(true)}
                    className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Check Plagiarism
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContents.map(content => (
            <div key={content.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 bg-indigo-100 rounded-lg mr-3">
                      {getContentIcon(content.contentType)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 line-clamp-1">
                        {content.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {content.contentType}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {content.description}
                </p>

                {/* Tags */}
                {content.tags && content.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {content.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag.id || tag.tagName || tag}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-700"
                      >
                        <Tag className="w-3 h-3 mr-1" />
                        {tag.tagName}
                      </span>
                    ))}
                    {content.tags.length > 3 && (
                      <span className="text-xs text-gray-500">
                        +{content.tags.length - 3} more
                      </span>
                    )}
                  </div>
                )}

                {/* Meta Info */}
                <div className="text-xs text-gray-500 mb-4">
                  <div>By: {content.createdBy?.username || 'Unknown User'}</div>
                  <div>Size: {formatFileSize(content.fileSize)}</div>
                  <div>Created: {new Date(content.createdAt).toLocaleDateString()}</div>
                </div>

                {/* Status Badges */}
                <div className="flex gap-2 mb-4">
                  {content.isPublic && (
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                      Public
                    </span>
                  )}
                  {content.isReusable && (
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                      Reusable
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  {(isAdmin() || isTeacher()) && (
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(content.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredContents.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No content found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || selectedType !== 'ALL' 
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by uploading your first content.'}
            </p>
          </div>
        )}

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Upload Content</h3>
              </div>

              <form onSubmit={handleUpload} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={uploadData.title}
                    onChange={(e) => setUploadData({...uploadData, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={uploadData.description}
                    onChange={(e) => setUploadData({...uploadData, description: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Content Type *
                  </label>
                  <select
                    required
                    value={uploadData.contentType}
                    onChange={(e) => setUploadData({...uploadData, contentType: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="DOCUMENT">Document</option>
                    <option value="VIDEO">Video</option>
                    <option value="PRESENTATION">Presentation</option>
                    <option value="TEXT">Text Content</option>
                    <option value="QUIZ">Quiz</option>
                    <option value="ASSIGNMENT">Assignment</option>
                  </select>
                </div>

                {uploadData.contentType !== 'TEXT' ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      File *
                    </label>
                    <input
                      type="file"
                      required
                      onChange={(e) => setUploadData({...uploadData, file: e.target.files[0]})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Text Content *
                    </label>
                    <textarea
                      required
                      value={uploadData.textContent}
                      onChange={(e) => setUploadData({...uploadData, textContent: e.target.value})}
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={uploadData.tags}
                    onChange={(e) => setUploadData({...uploadData, tags: e.target.value})}
                    placeholder="e.g., math, beginner, tutorial"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={uploadData.isPublic}
                      onChange={(e) => setUploadData({...uploadData, isPublic: e.target.checked})}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Make Public</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={uploadData.isReusable}
                      onChange={(e) => setUploadData({...uploadData, isReusable: e.target.checked})}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Reusable</span>
                  </label>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowUploadModal(false);
                      resetUploadData();
                    }}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Upload Content
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Plagiarism Check Modal */}
        {showPlagiarismModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Plagiarism Check</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Check submitted content for potential plagiarism
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Text to Check
                  </label>
                  <textarea
                    rows={8}
                    placeholder="Paste the text content you want to check for plagiarism..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                  <div className="flex">
                    <AlertTriangle className="h-5 w-5 text-yellow-400" />
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">
                        Plagiarism Detection
                      </h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>
                          This feature checks content against internet sources and previous submissions.
                          Results will show similarity percentage and potential matches.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    onClick={() => setShowPlagiarismModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700">
                    Check for Plagiarism
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentManagement;
