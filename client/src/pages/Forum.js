import React from 'react';
import { Users, MessageCircle, Plus, Filter } from 'lucide-react';

const Forum = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Peer Support Forum</h1>
          <p className="text-gray-600">Connect with other students and share experiences</p>
        </div>
        <button className="btn btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          New Post
        </button>
      </div>
      
      <div className="card text-center py-12">
        <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Peer Support Community</h2>
        <p className="text-gray-600 mb-4">Coming soon - Join moderated discussions and support groups</p>
        <div className="flex justify-center space-x-4">
          <div className="text-center">
            <MessageCircle className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Discussions</p>
          </div>
          <div className="text-center">
            <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Support Groups</p>
          </div>
          <div className="text-center">
            <Filter className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Moderated</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forum;
