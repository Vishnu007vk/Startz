import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { 
  MessageCircle, 
  Send, 
  Search, 
  Plus,
  MoreVertical,
  Clock,
  CheckCheck,
  Star,
  Archive,
  Trash2
} from 'lucide-react';

interface MessageCenterProps {
  user: any;
}

export function MessageCenter({ user }: MessageCenterProps) {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const mockConversations = [
    {
      id: 1,
      participant: {
        name: "Sarah Wilson",
        avatar: null,
        type: "buyer"
      },
      company: "TechFlow Solutions",
      lastMessage: "I'd like to schedule a call to discuss the details.",
      timestamp: "2024-01-16T10:30:00Z",
      unread: true,
      messages: [
        {
          id: 1,
          sender: "Sarah Wilson",
          content: "Hi, I'm very interested in TechFlow Solutions. Could you provide more details about the client contracts?",
          timestamp: "2024-01-16T09:00:00Z",
          read: true
        },
        {
          id: 2,
          sender: user.name,
          content: "Thank you for your interest! The company has 500+ enterprise clients with an average contract length of 2 years. I can provide a detailed breakdown.",
          timestamp: "2024-01-16T09:15:00Z",
          read: true
        },
        {
          id: 3,
          sender: "Sarah Wilson",
          content: "That sounds promising. I'd like to schedule a call to discuss the details.",
          timestamp: "2024-01-16T10:30:00Z",
          read: false
        }
      ]
    },
    {
      id: 2,
      participant: {
        name: "Michael Chen",
        avatar: null,
        type: "buyer"
      },
      company: "Green Valley Restaurant",
      lastMessage: "What's the current lease situation?",
      timestamp: "2024-01-15T14:20:00Z",
      unread: false,
      messages: [
        {
          id: 1,
          sender: "Michael Chen",
          content: "I'm interested in the Green Valley Restaurant. What's the current lease situation?",
          timestamp: "2024-01-15T14:20:00Z",
          read: true
        },
        {
          id: 2,
          sender: user.name,
          content: "The restaurant has a 10-year lease with 7 years remaining. The landlord has expressed interest in working with new ownership.",
          timestamp: "2024-01-15T15:45:00Z",
          read: true
        }
      ]
    },
    {
      id: 3,
      participant: {
        name: "James Rodriguez",
        avatar: null,
        type: "investor"
      },
      company: "Digital Marketing Agency",
      lastMessage: "I'm ready to move forward with the purchase.",
      timestamp: "2024-01-14T11:00:00Z",
      unread: false,
      messages: [
        {
          id: 1,
          sender: "James Rodriguez",
          content: "After reviewing all the documents, I'm ready to move forward with the purchase of your digital marketing agency.",
          timestamp: "2024-01-14T11:00:00Z",
          read: true
        },
        {
          id: 2,
          sender: user.name,
          content: "Excellent! I'll have my attorney prepare the purchase agreement. Expected timeline is 2-3 weeks for closing.",
          timestamp: "2024-01-14T12:30:00Z",
          read: true
        }
      ]
    }
  ];

  const filteredConversations = mockConversations.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const newMsg = {
      id: Date.now(),
      sender: user.name,
      content: newMessage,
      timestamp: new Date().toISOString(),
      read: false
    };

    // Simulate adding message to conversation
    toast.success('Message sent!');
    setNewMessage('');
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffHours < 1) {
      return 'Just now';
    } else if (diffHours < 24) {
      return `${Math.floor(diffHours)}h ago`;
    } else if (diffDays < 7) {
      return `${Math.floor(diffDays)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="h-[calc(100vh-200px)] flex bg-white rounded-lg border overflow-hidden">
      {/* Conversations List */}
      <div className="w-1/3 border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Messages</h2>
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              New
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map(conversation => (
            <div
              key={conversation.id}
              onClick={() => setSelectedConversation(conversation)}
              className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                selectedConversation?.id === conversation.id ? 'bg-blue-50 border-blue-200' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={conversation.participant.avatar} />
                  <AvatarFallback>
                    {conversation.participant.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm truncate">
                      {conversation.participant.name}
                    </p>
                    <div className="flex items-center space-x-1">
                      {conversation.unread && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                      <span className="text-xs text-gray-500">
                        {formatTime(conversation.timestamp)}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">
                    Re: {conversation.company}
                  </p>
                  <p className="text-sm text-gray-600 truncate">
                    {conversation.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Message Thread */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Thread Header */}
            <div className="p-4 border-b bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedConversation.participant.avatar} />
                    <AvatarFallback>
                      {selectedConversation.participant.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{selectedConversation.participant.name}</p>
                    <p className="text-sm text-gray-600">
                      Interested in {selectedConversation.company}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="capitalize">
                    {selectedConversation.participant.type}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedConversation.messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === user.name ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === user.name
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <div className="flex items-center justify-end mt-1 space-x-1">
                      <span className={`text-xs ${
                        message.sender === user.name ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {formatTime(message.timestamp)}
                      </span>
                      {message.sender === user.name && (
                        <CheckCheck className={`h-3 w-3 ${
                          message.read ? 'text-blue-100' : 'text-blue-200'
                        }`} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <Textarea
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  rows={2}
                  className="resize-none"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* No Conversation Selected */
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Select a conversation
              </h3>
              <p className="text-gray-500">
                Choose a conversation from the list to start messaging.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}