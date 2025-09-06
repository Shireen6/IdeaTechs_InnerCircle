import React from 'react';
import { BookOpen, Play, Download, Heart, Filter, Search } from 'lucide-react';

const Resources = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Resources</h1>
          <p className="text-gray-600">Access mental health resources and educational content</p>
        </div>
      </div>
      
      <div className="card text-center py-12">
        <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Resources Hub</h2>
        <p className="text-gray-600 mb-4">Coming soon - Access videos, audio guides, and educational materials</p>
        <div className="flex justify-center space-x-4">
          <div className="text-center">
            <Play className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Videos</p>
          </div>
          <div className="text-center">
            <Download className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Audio Guides</p>
          </div>
          <div className="text-center">
            <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Wellness Tips</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
