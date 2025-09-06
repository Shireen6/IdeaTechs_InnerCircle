import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  MessageCircle,
  Calendar,
  BookOpen,
  Users,
  TrendingUp,
  Clock,
  Heart,
  Brain,
  Shield,
  ArrowRight,
  Plus
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    appointments: 0,
    chatSessions: 0,
    resourcesViewed: 0,
    forumPosts: 0
  });

  const quickActions = [
    {
      title: 'Start AI Chat',
      description: 'Get immediate mental health support',
      icon: MessageCircle,
      href: '/chat',
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Book Appointment',
      description: 'Schedule with a counselor',
      icon: Calendar,
      href: '/appointments',
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: 'Browse Resources',
      description: 'Access mental health resources',
      icon: BookOpen,
      href: '/resources',
      color: 'bg-purple-500',
      textColor: 'text-purple-600'
    },
    {
      title: 'Join Forum',
      description: 'Connect with peer support',
      icon: Users,
      href: '/forum',
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    }
  ];

  const recentActivities = [
    {
      type: 'chat',
      title: 'AI Chat Session',
      description: 'Completed a 15-minute chat session',
      time: '2 hours ago',
      icon: MessageCircle
    },
    {
      type: 'appointment',
      title: 'Appointment Scheduled',
      description: 'Meeting with Dr. Smith on Friday',
      time: '1 day ago',
      icon: Calendar
    },
    {
      type: 'resource',
      title: 'Resource Viewed',
      description: 'Watched "Managing Anxiety" video',
      time: '2 days ago',
      icon: BookOpen
    }
  ];

  const wellnessTips = [
    {
      title: 'Practice Deep Breathing',
      description: 'Take 5 deep breaths when feeling stressed',
      icon: Heart
    },
    {
      title: 'Stay Connected',
      description: 'Reach out to friends and family regularly',
      icon: Users
    },
    {
      title: 'Mindful Moments',
      description: 'Take breaks throughout your day',
      icon: Brain
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-primary-100">
          How are you feeling today? We're here to support your mental health journey.
        </p>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.href}
                className="card hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg ${action.color} mr-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{action.title}</h3>
                    <p className="text-sm text-gray-600">{action.description}</p>
                  </div>
                  <ArrowRight className={`h-5 w-5 ${action.textColor}`} />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Stats Overview */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-100 mr-4">
                <MessageCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.chatSessions}</p>
                <p className="text-sm text-gray-600">Chat Sessions</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-100 mr-4">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.appointments}</p>
                <p className="text-sm text-gray-600">Appointments</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-purple-100 mr-4">
                <BookOpen className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.resourcesViewed}</p>
                <p className="text-sm text-gray-600">Resources Viewed</p>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-orange-100 mr-4">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.forumPosts}</p>
                <p className="text-sm text-gray-600">Forum Posts</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <Link to="/dashboard" className="text-sm text-primary-600 hover:text-primary-700">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center">
                  <div className="p-2 rounded-lg bg-gray-100 mr-3">
                    <Icon className="h-4 w-4 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-600">{activity.description}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wellness Tips */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Wellness Tips</h3>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          <div className="space-y-4">
            {wellnessTips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div key={index} className="flex items-start">
                  <div className="p-2 rounded-lg bg-green-100 mr-3 mt-1">
                    <Icon className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{tip.title}</p>
                    <p className="text-xs text-gray-600">{tip.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Emergency Resources */}
      <div className="card bg-red-50 border-red-200">
        <div className="flex items-center mb-3">
          <Shield className="h-5 w-5 text-red-600 mr-2" />
          <h3 className="text-lg font-semibold text-red-800">Emergency Resources</h3>
        </div>
        <p className="text-sm text-red-700 mb-4">
          If you're experiencing a mental health crisis, please reach out for immediate help.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-3 rounded-lg">
            <p className="font-semibold text-gray-900">Crisis Hotline</p>
            <p className="text-lg text-red-600 font-mono">988</p>
          </div>
          <div className="bg-white p-3 rounded-lg">
            <p className="font-semibold text-gray-900">Emergency</p>
            <p className="text-lg text-red-600 font-mono">911</p>
          </div>
          <div className="bg-white p-3 rounded-lg">
            <p className="font-semibold text-gray-900">Text Crisis</p>
            <p className="text-sm text-red-600">Text HOME to 741741</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
