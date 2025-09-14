import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  MessageSquare, 
  Users, 
  Plus, 
  Search, 
  Filter,
  Pin,
  Heart,
  Reply,
  Clock,
  User,
  Send,
  BookOpen
} from 'lucide-react';

const DiscussionForums = () => {
  const { user, isAdmin, isTeacher } = useAuth();
  const [forums, setForums] = useState([]);
  const [selectedForum, setSelectedForum] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForumModal, setShowCreateForumModal] = useState(false);
  const [showCreatePostModal, setShowCreatePostModal] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);

  useEffect(() => {
    fetchForums();
  }, []);

  const fetchForums = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API calls
      const mockForums = [
        {
          id: 1,
          title: 'Mathematics Discussion',
          description: 'Ask questions and share insights about mathematics topics',
          classBatch: { id: 1, name: 'Math 101' },
          createdBy: { username: 'Dr. Smith' },
          postsCount: 24,
          lastActivity: '2024-01-25T10:30:00',
          isActive: true
        },
        {
          id: 2,
          title: 'Science Lab Help',
          description: 'Get help with laboratory procedures and experiments',
          classBatch: { id: 2, name: 'Chemistry Lab' },
          createdBy: { username: 'Prof. Johnson' },
          postsCount: 18,
          lastActivity: '2024-01-24T15:45:00',
          isActive: true
        },
        {
          id: 3,
          title: 'General Study Group',
          description: 'Connect with peers for collaborative learning',
          classBatch: null,
          createdBy: { username: 'student_leader' },
          postsCount: 42,
          lastActivity: '2024-01-25T09:15:00',
          isActive: true
        }
      ];
      setForums(mockForums);
    } catch (error) {
      console.error('Error fetching forums:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async (forumId) => {
    try {
      // Mock posts data
      const mockPosts = [
        {
          id: 1,
          content: 'Can someone explain the quadratic formula and when to use it?',
          author: { username: 'student1' },
          createdAt: '2024-01-25T10:30:00',
          likesCount: 5,
          replies: [
            {
              id: 101,
              content: 'The quadratic formula is used to solve equations of the form ax² + bx + c = 0. The formula is x = (-b ± √(b²-4ac)) / 2a',
              author: { username: 'Dr. Smith' },
              createdAt: '2024-01-25T11:00:00',
              likesCount: 8
            }
          ],
          isPinned: false
        },
        {
          id: 2,
          content: 'Great explanation in today\'s lecture! The visual examples really helped.',
          author: { username: 'student2' },
          createdAt: '2024-01-25T09:15:00',
          likesCount: 12,
          replies: [],
          isPinned: false
        },
        {
          id: 3,
          content: 'Study group meeting this Friday at 3 PM in the library. All welcome!',
          author: { username: 'student_leader' },
          createdAt: '2024-01-24T16:20:00',
          likesCount: 15,
          replies: [
            {
              id: 301,
              content: 'Count me in! What topics are we covering?',
              author: { username: 'student3' },
              createdAt: '2024-01-24T16:30:00',
              likesCount: 3
            }
          ],
          isPinned: true
        }
      ];
      setPosts(mockPosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const createPost = async () => {
    if (!newPostContent.trim()) return;
    
    try {
      const newPost = {
        id: Date.now(),
        content: newPostContent,
        author: { username: user?.username || 'current_user' },
        createdAt: new Date().toISOString(),
        likesCount: 0,
        replies: [],
        isPinned: false
      };
      
      if (replyingTo) {
        // Add as reply
        setPosts(posts => 
          posts.map(post => 
            post.id === replyingTo 
              ? { ...post, replies: [...post.replies, { ...newPost, id: Date.now() + 1 }] }
              : post
          )
        );
      } else {
        // Add as new post
        setPosts(posts => [newPost, ...posts]);
      }
      
      setNewPostContent('');
      setShowCreatePostModal(false);
      setReplyingTo(null);
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const likePost = (postId, isReply = false, parentPostId = null) => {
    if (isReply && parentPostId) {
      setPosts(posts => 
        posts.map(post => 
          post.id === parentPostId 
            ? {
                ...post,
                replies: post.replies.map(reply => 
                  reply.id === postId 
                    ? { ...reply, likesCount: reply.likesCount + 1 }
                    : reply
                )
              }
            : post
        )
      );
    } else {
      setPosts(posts => 
        posts.map(post => 
          post.id === postId 
            ? { ...post, likesCount: post.likesCount + 1 }
            : post
        )
      );
    }
  };

  const filteredForums = forums.filter(forum =>
    forum.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    forum.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <h1 className="text-3xl font-bold text-gray-900">Discussion Forums</h1>
          <p className="text-gray-600 mt-2">
            Connect with peers and instructors, ask questions, and share knowledge
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Forums List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Search and Create */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search forums..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                  />
                </div>
                {(isAdmin() || isTeacher()) && (
                  <button
                    onClick={() => setShowCreateForumModal(true)}
                    className="w-full flex items-center justify-center px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    New Forum
                  </button>
                )}
              </div>

              {/* Forums List */}
              <div className="max-h-96 overflow-y-auto">
                {filteredForums.map(forum => (
                  <div
                    key={forum.id}
                    onClick={() => {
                      setSelectedForum(forum);
                      fetchPosts(forum.id);
                    }}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                      selectedForum?.id === forum.id ? 'bg-indigo-50 border-indigo-200' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{forum.title}</h4>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{forum.description}</p>
                        {forum.classBatch && (
                          <p className="text-xs text-indigo-600 mt-1">{forum.classBatch.name}</p>
                        )}
                        <div className="flex items-center mt-2 text-xs text-gray-500">
                          <MessageSquare className="w-3 h-3 mr-1" />
                          {forum.postsCount} posts
                          <Clock className="w-3 h-3 ml-3 mr-1" />
                          {new Date(forum.lastActivity).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Forum Posts */}
          <div className="lg:col-span-2">
            {selectedForum ? (
              <div className="bg-white rounded-lg shadow-sm">
                {/* Forum Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{selectedForum.title}</h2>
                      <p className="text-gray-600 mt-1">{selectedForum.description}</p>
                      {selectedForum.classBatch && (
                        <p className="text-sm text-indigo-600 mt-2">
                          Class: {selectedForum.classBatch.name}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => setShowCreatePostModal(true)}
                      className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      New Post
                    </button>
                  </div>
                </div>

                {/* Posts */}
                <div className="max-h-96 overflow-y-auto">
                  {posts.map(post => (
                    <div key={post.id} className="p-6 border-b border-gray-100">
                      {/* Post Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center">
                          {post.isPinned && <Pin className="w-4 h-4 text-indigo-600 mr-2" />}
                          <User className="w-5 h-5 text-gray-400 mr-2" />
                          <div>
                            <p className="font-medium text-gray-900">{post.author.username}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(post.createdAt).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Post Content */}
                      <p className="text-gray-700 mb-4">{post.content}</p>

                      {/* Post Actions */}
                      <div className="flex items-center gap-4 mb-4">
                        <button
                          onClick={() => likePost(post.id)}
                          className="flex items-center text-gray-500 hover:text-red-500"
                        >
                          <Heart className="w-4 h-4 mr-1" />
                          {post.likesCount}
                        </button>
                        <button
                          onClick={() => {
                            setReplyingTo(post.id);
                            setShowCreatePostModal(true);
                          }}
                          className="flex items-center text-gray-500 hover:text-indigo-500"
                        >
                          <Reply className="w-4 h-4 mr-1" />
                          Reply
                        </button>
                      </div>

                      {/* Replies */}
                      {post.replies && post.replies.length > 0 && (
                        <div className="ml-6 border-l-2 border-gray-200 pl-4 space-y-4">
                          {post.replies.map(reply => (
                            <div key={reply.id} className="bg-gray-50 rounded-lg p-4">
                              <div className="flex items-center mb-2">
                                <User className="w-4 h-4 text-gray-400 mr-2" />
                                <p className="font-medium text-gray-900 text-sm">{reply.author.username}</p>
                                <p className="text-xs text-gray-500 ml-2">
                                  {new Date(reply.createdAt).toLocaleString()}
                                </p>
                              </div>
                              <p className="text-gray-700 text-sm mb-2">{reply.content}</p>
                              <button
                                onClick={() => likePost(reply.id, true, post.id)}
                                className="flex items-center text-gray-500 hover:text-red-500 text-sm"
                              >
                                <Heart className="w-3 h-3 mr-1" />
                                {reply.likesCount}
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Select a Forum</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Choose a forum from the left to view discussions
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Create Forum Modal */}
        {showCreateForumModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Create Discussion Forum</h3>
              </div>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Forum Title *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Enter forum title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Describe the purpose of this forum"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Associated Class (Optional)
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500">
                    <option value="">No specific class</option>
                    <option value="1">Math 101</option>
                    <option value="2">Chemistry Lab</option>
                    <option value="3">Physics Fundamentals</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateForumModal(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Create Forum
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Create Post Modal */}
        {showCreatePostModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {replyingTo ? 'Reply to Post' : 'Create New Post'}
                </h3>
                {selectedForum && (
                  <p className="text-sm text-gray-600">in {selectedForum.title}</p>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder={replyingTo ? "Write your reply..." : "Share your thoughts, ask a question, or start a discussion..."}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreatePostModal(false);
                      setNewPostContent('');
                      setReplyingTo(null);
                    }}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={createPost}
                    className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {replyingTo ? 'Reply' : 'Post'}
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

export default DiscussionForums;
