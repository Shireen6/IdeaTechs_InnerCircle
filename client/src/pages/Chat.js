import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../contexts/ChatContext';
import { useAuth } from '../contexts/AuthContext';
import {
  Send,
  MessageCircle,
  AlertTriangle,
  Heart,
  Brain,
  Users,
  Phone,
  Star,
  StarOff,
  RotateCcw,
  Shield
} from 'lucide-react';

const Chat = () => {
  const [message, setMessage] = useState('');
  const [showSatisfaction, setShowSatisfaction] = useState(false);
  const [satisfactionRating, setSatisfactionRating] = useState(0);
  const [satisfactionFeedback, setSatisfactionFeedback] = useState('');
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const {
    currentSession,
    messages,
    isTyping,
    riskLevel,
    suggestedInterventions,
    mood,
    topics,
    emergencyResources,
    startSession,
    sendMessage,
    endSession,
    loading,
    error
  } = useChat();

  const { user } = useAuth();

  useEffect(() => {
    if (currentSession) {
      scrollToBottom();
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentSession]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStartChat = async () => {
    await startSession();
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim() || loading) return;

    const messageText = message.trim();
    setMessage('');
    await sendMessage(messageText);
  };

  const handleEndChat = async () => {
    if (currentSession) {
      const satisfaction = satisfactionRating > 0 ? {
        rating: satisfactionRating,
        feedback: satisfactionFeedback
      } : null;
      
      await endSession(satisfaction);
      setShowSatisfaction(false);
      setSatisfactionRating(0);
      setSatisfactionFeedback('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-green-600 bg-green-100';
    }
  };

  const getMoodEmoji = (mood) => {
    switch (mood) {
      case 'very-good': return '😊';
      case 'good': return '🙂';
      case 'neutral': return '😐';
      case 'low': return '😔';
      case 'very-low': return '😢';
      default: return '😐';
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!currentSession) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="mx-auto h-24 w-24 flex items-center justify-center rounded-full bg-primary-100 mb-6">
            <MessageCircle className="h-12 w-12 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            AI Mental Health Support
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Get immediate, confidential support from our AI assistant. Share what's on your mind 
            and receive personalized coping strategies and resources.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <Heart className="h-8 w-8 text-red-500 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">24/7 Available</h3>
              <p className="text-sm text-gray-600">Get support whenever you need it, day or night.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <Shield className="h-8 w-8 text-blue-500 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Confidential</h3>
              <p className="text-sm text-gray-600">Your conversations are private and secure.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <Brain className="h-8 w-8 text-purple-500 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
              <p className="text-sm text-gray-600">Advanced AI provides personalized support.</p>
            </div>
          </div>

          <button
            onClick={handleStartChat}
            disabled={loading}
            className="btn btn-primary text-lg px-8 py-3"
          >
            {loading ? (
              <div className="loading-spinner"></div>
            ) : (
              <>
                Start Chat
                <MessageCircle className="ml-2 h-5 w-5" />
              </>
            )}
          </button>

          {emergencyResources && (
            <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                <h3 className="text-red-800 font-semibold">Emergency Resources</h3>
              </div>
              <div className="mt-2 text-sm text-red-700">
                <p>If you're in immediate danger, please contact emergency services:</p>
                <div className="mt-2 space-y-1">
                  <p>• National Crisis Hotline: 988</p>
                  <p>• Emergency Services: 911</p>
                  <p>• Text Crisis Line: Text HOME to 741741</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[600px] flex flex-col">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">AI Mental Health Assistant</h2>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Session Active</span>
                <div className={`w-2 h-2 rounded-full ${riskLevel === 'critical' ? 'bg-red-500' : riskLevel === 'high' ? 'bg-orange-500' : 'bg-green-500'}`}></div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {riskLevel && (
              <span className={`badge ${getRiskColor(riskLevel)}`}>
                Risk: {riskLevel}
              </span>
            )}
            {mood && (
              <span className="badge badge-secondary">
                Mood: {getMoodEmoji(mood)}
              </span>
            )}
            <button
              onClick={() => setShowSatisfaction(true)}
              className="btn btn-outline text-sm"
            >
              End Chat
            </button>
          </div>
        </div>

        {/* Session Info */}
        {(topics.length > 0 || suggestedInterventions.length > 0) && (
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            {topics.length > 0 && (
              <div className="mb-2">
                <span className="text-sm font-medium text-gray-700">Topics: </span>
                <div className="inline-flex flex-wrap gap-1">
                  {topics.map((topic, index) => (
                    <span key={index} className="badge badge-primary text-xs">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {suggestedInterventions.length > 0 && (
              <div>
                <span className="text-sm font-medium text-gray-700">Suggested: </span>
                <div className="inline-flex flex-wrap gap-1">
                  {suggestedInterventions.map((intervention, index) => (
                    <span key={index} className="badge badge-success text-xs">
                      {intervention.type}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-900'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                <p className={`text-xs mt-1 ${
                  msg.role === 'user' ? 'text-primary-100' : 'text-gray-500'
                }`}>
                  {formatTime(msg.timestamp)}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-200 text-gray-900 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Emergency Resources */}
        {emergencyResources && (
          <div className="p-4 bg-red-50 border-t border-red-200">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
              <h3 className="text-red-800 font-semibold">Emergency Resources Available</h3>
            </div>
            <div className="mt-2 text-sm text-red-700">
              <p>If you need immediate help:</p>
              <div className="mt-1 space-y-1">
                <p>• Crisis Hotline: {emergencyResources.crisisHotline}</p>
                <p>• Emergency Services: {emergencyResources.emergencyServices}</p>
                <p>• Campus Counseling: {emergencyResources.campusCounseling}</p>
              </div>
            </div>
          </div>
        )}

        {/* Message Input */}
        <div className="p-4 border-t border-gray-200">
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 input"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!message.trim() || loading}
              className="btn btn-primary"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Satisfaction Modal */}
      {showSatisfaction && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                How was your chat experience?
              </h3>
              
              <div className="mb-4">
                <div className="flex justify-center space-x-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setSatisfactionRating(rating)}
                      className={`p-2 rounded-full ${
                        rating <= satisfactionRating
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    >
                      <Star className="h-6 w-6" />
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-500 text-center mt-2">
                  {satisfactionRating === 0 ? 'Rate your experience' : 
                   satisfactionRating <= 2 ? 'Poor' :
                   satisfactionRating <= 3 ? 'Fair' :
                   satisfactionRating <= 4 ? 'Good' : 'Excellent'}
                </p>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional feedback (optional)
                </label>
                <textarea
                  value={satisfactionFeedback}
                  onChange={(e) => setSatisfactionFeedback(e.target.value)}
                  className="textarea h-20"
                  placeholder="Share your thoughts about the chat experience..."
                />
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowSatisfaction(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEndChat}
                  className="btn btn-primary"
                >
                  End Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
