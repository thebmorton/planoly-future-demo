"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircle, Send, Heart, Smile, Clock, Check, CheckCheck } from "lucide-react"

type MessageType = 'comment' | 'dm'
type MessageStatus = 'unread' | 'read' | 'replied'

interface Message {
  id: string
  type: MessageType
  username: string
  avatarColor: string // Color for avatar circle
  content: string
  timestamp: string
  status: MessageStatus
  postPreview?: string // For comments
  postImage?: string // Post image URL for comments
  postCaption?: string // Full post caption for comments
  thread?: {
    id: string
    username: string
    avatarColor: string
    content: string
    timestamp: string
    isUser: boolean
  }[]
}

const mockMessages: Message[] = [
  {
    id: '1',
    type: 'dm',
    username: 'sarah_designs',
    avatarColor: '#E97460', // Tomato
    content: 'Hi! I absolutely love your content strategy tips. Do you offer consulting?',
    timestamp: '2 min ago',
    status: 'unread',
    thread: [
      {
        id: 't1',
        username: 'sarah_designs',
        avatarColor: '#E97460',
        content: 'Hi! I absolutely love your content strategy tips. Do you offer consulting?',
        timestamp: '2 min ago',
        isUser: false
      }
    ]
  },
  {
    id: '2',
    type: 'comment',
    username: 'marketing_maven',
    avatarColor: '#6E9BD4', // Cornflower
    content: 'This is exactly what I needed! When will you post more about content pillars?',
    timestamp: '15 min ago',
    status: 'unread',
    postPreview: 'Content Strategy 101...',
    postImage: 'https://via.placeholder.com/400x500/F5F1EE/6E655A?text=Content+Strategy+101',
    postCaption: '5 essential pillars every content creator needs to build a cohesive strategy that actually converts 🎯 Save this for later!',
    thread: [
      {
        id: 't2-1',
        username: 'creative_studio',
        avatarColor: '#B5C99A', // Leaf
        content: 'Great breakdown!',
        timestamp: '20 min ago',
        isUser: false
      },
      {
        id: 't2-2',
        username: 'marketing_maven',
        avatarColor: '#6E9BD4',
        content: 'This is exactly what I needed! When will you post more about content pillars?',
        timestamp: '15 min ago',
        isUser: false
      },
      {
        id: 't2-3',
        username: 'social_strategist',
        avatarColor: '#E8D387', // Starfruit
        content: 'Saving this! 🔖',
        timestamp: '10 min ago',
        isUser: false
      }
    ]
  },
  {
    id: '3',
    type: 'dm',
    username: 'creative_jen',
    avatarColor: '#A36B6E', // Berry
    content: 'Thanks for the quick reply!',
    timestamp: '1 hour ago',
    status: 'replied',
    thread: [
      {
        id: 't3-1',
        username: 'creative_jen',
        avatarColor: '#A36B6E',
        content: 'Can you share more about your Instagram grid planning process?',
        timestamp: '2 hours ago',
        isUser: false
      },
      {
        id: 't3-2',
        username: 'you',
        avatarColor: '#813A4A', // Your color
        content: 'Absolutely! I use a strategic approach to plan 2-3 weeks ahead...',
        timestamp: '1.5 hours ago',
        isUser: true
      },
      {
        id: 't3-3',
        username: 'creative_jen',
        avatarColor: '#A36B6E',
        content: 'Thanks for the quick reply!',
        timestamp: '1 hour ago',
        isUser: false
      }
    ]
  },
  {
    id: '4',
    type: 'comment',
    username: 'brand_builder',
    avatarColor: '#D4A574', // Gold
    content: 'Love this approach! Saved for later.',
    timestamp: '3 hours ago',
    status: 'read',
    postPreview: 'How to Build Your Content...',
    postImage: 'https://via.placeholder.com/400x500/F5F1EE/6E655A?text=Content+Pillars',
    postCaption: 'How to build your content pillars from scratch - even if you have no idea where to start 💡',
    thread: [
      {
        id: 't4-1',
        username: 'small_biz_owner',
        avatarColor: '#E8B4A0', // Lighter tomato
        content: 'Just what I needed today!',
        timestamp: '4 hours ago',
        isUser: false
      },
      {
        id: 't4-2',
        username: 'brand_builder',
        avatarColor: '#D4A574',
        content: 'Love this approach! Saved for later.',
        timestamp: '3 hours ago',
        isUser: false
      },
      {
        id: 't4-3',
        username: 'you',
        avatarColor: '#813A4A',
        content: 'So glad this resonates! 💙',
        timestamp: '3 hours ago',
        isUser: true
      }
    ]
  },
  {
    id: '5',
    type: 'dm',
    username: 'small_biz_owner',
    avatarColor: '#B5C99A', // Leaf
    content: 'Do you have a course on social media planning?',
    timestamp: 'Yesterday',
    status: 'replied',
    thread: [
      {
        id: 't5-1',
        username: 'small_biz_owner',
        avatarColor: '#B5C99A',
        content: 'Do you have a course on social media planning?',
        timestamp: 'Yesterday at 3:45 PM',
        isUser: false
      },
      {
        id: 't5-2',
        username: 'you',
        avatarColor: '#813A4A',
        content: 'Not yet, but I\'m working on one! Sign up for my newsletter to get notified.',
        timestamp: 'Yesterday at 4:20 PM',
        isUser: true
      }
    ]
  },
  {
    id: '6',
    type: 'comment',
    username: 'growth_hacker',
    avatarColor: '#E8D387', // Starfruit
    content: 'This changed my entire content strategy. Thank you!',
    timestamp: 'Yesterday',
    status: 'replied',
    postPreview: 'My 5-Step Planning Process',
    postImage: 'https://via.placeholder.com/400x500/F5F1EE/6E655A?text=5-Step+Process',
    postCaption: 'My exact 5-step process for planning content that actually gets engagement 📈 Try it and let me know how it goes!',
    thread: [
      {
        id: 't6-1',
        username: 'content_creator',
        avatarColor: '#6E9BD4',
        content: 'Bookmarked! 📌',
        timestamp: 'Yesterday at 2:10 PM',
        isUser: false
      },
      {
        id: 't6-2',
        username: 'growth_hacker',
        avatarColor: '#E8D387',
        content: 'This changed my entire content strategy. Thank you!',
        timestamp: 'Yesterday at 2:15 PM',
        isUser: false
      },
      {
        id: 't6-3',
        username: 'you',
        avatarColor: '#813A4A',
        content: 'So happy to hear that! Keep me posted on your progress 🙌',
        timestamp: 'Yesterday at 2:30 PM',
        isUser: true
      },
      {
        id: 't6-4',
        username: 'digital_marketer',
        avatarColor: '#E97460',
        content: 'Following for more tips like this!',
        timestamp: 'Yesterday at 3:00 PM',
        isUser: false
      }
    ]
  }
]

const quickReplies = [
  "Thanks for reaching out! 💙",
  "I'll be posting more about this soon!",
  "Check out the link in my bio for more resources",
  "So glad this was helpful!"
]

export function InboxTab() {
  const [filter, setFilter] = useState<'all' | 'comments' | 'dms' | 'unread'>('all')
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(mockMessages[0])
  const [replyText, setReplyText] = useState('')
  const activeCommentRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to active comment when message changes
  useEffect(() => {
    if (selectedMessage?.type === 'comment' && activeCommentRef.current) {
      setTimeout(() => {
        activeCommentRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        })
      }, 100)
    }
  }, [selectedMessage])

  const filteredMessages = mockMessages.filter((msg) => {
    if (filter === 'all') return true
    if (filter === 'comments') return msg.type === 'comment'
    if (filter === 'dms') return msg.type === 'dm'
    if (filter === 'unread') return msg.status === 'unread'
    return true
  })

  const unreadCount = mockMessages.filter(m => m.status === 'unread').length

  const handleSendReply = () => {
    if (!replyText.trim()) return
    // In real app, would send reply and update state
    setReplyText('')
  }

  const getStatusIcon = (status: MessageStatus) => {
    if (status === 'unread') return null
    if (status === 'read') return <Check className="w-3 h-3 text-warm-text-tertiary" />
    return <CheckCheck className="w-3 h-3 text-warm-accent" />
  }

  const getInitials = (username: string) => {
    return username.charAt(0).toUpperCase()
  }

  const getTypeIcon = (type: MessageType) => {
    return type === 'dm' ? (
      <div className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
        <MessageCircle className="w-3 h-3" />
        <span>DM</span>
      </div>
    ) : (
      <div className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
        <MessageCircle className="w-3 h-3" />
        <span>Comment</span>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-[380px_1fr] gap-6 h-[calc(100vh-280px)]">
      {/* Left Panel - Conversations List */}
      <Card className="bg-white border-warm-border flex flex-col overflow-hidden">
        {/* Filters */}
        <div className="p-4 border-b border-warm-border">
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
              className={filter === 'all' ? 'bg-warm-accent text-white hover:bg-warm-accent/90' : 'border-warm-border text-warm-text-secondary hover:bg-warm-card'}
            >
              All
            </Button>
            <Button
              variant={filter === 'comments' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('comments')}
              className={filter === 'comments' ? 'bg-warm-accent text-white hover:bg-warm-accent/90' : 'border-warm-border text-warm-text-secondary hover:bg-warm-card'}
            >
              Comments
            </Button>
            <Button
              variant={filter === 'dms' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('dms')}
              className={filter === 'dms' ? 'bg-warm-accent text-white hover:bg-warm-accent/90' : 'border-warm-border text-warm-text-secondary hover:bg-warm-card'}
            >
              DMs
            </Button>
            <Button
              variant={filter === 'unread' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('unread')}
              className={filter === 'unread' ? 'bg-warm-accent text-white hover:bg-warm-accent/90' : 'border-warm-border text-warm-text-secondary hover:bg-warm-card'}
            >
              Unread {unreadCount > 0 && `(${unreadCount})`}
            </Button>
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              onClick={() => setSelectedMessage(msg)}
              className={`p-4 border-b border-warm-border cursor-pointer transition-colors ${
                selectedMessage?.id === msg.id
                  ? 'bg-warm-card-alt'
                  : 'hover:bg-warm-bg'
              } ${msg.status === 'unread' ? 'bg-blue-50' : ''}`}
            >
              <div className="flex gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
                  style={{ backgroundColor: msg.avatarColor }}
                >
                  {getInitials(msg.username)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium text-sm ${msg.status === 'unread' ? 'text-warm-text-primary' : 'text-warm-text-secondary'}`}>
                        @{msg.username}
                      </span>
                      {getTypeIcon(msg.type)}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-warm-text-tertiary">{msg.timestamp}</span>
                      {getStatusIcon(msg.status)}
                    </div>
                  </div>
                  <p className={`text-sm line-clamp-2 ${msg.status === 'unread' ? 'text-warm-text-primary font-medium' : 'text-warm-text-secondary'}`}>
                    {msg.content}
                  </p>
                  {msg.postPreview && (
                    <p className="text-xs text-warm-text-tertiary mt-1 italic">
                      On: {msg.postPreview}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Right Panel - Message Thread */}
      {selectedMessage ? (
        <Card className="bg-white border-warm-border flex flex-col overflow-hidden">
          {/* Thread Header */}
          <div className="p-4 border-b border-warm-border">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg"
                style={{ backgroundColor: selectedMessage.avatarColor }}
              >
                {getInitials(selectedMessage.username)}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-warm-text-primary">@{selectedMessage.username}</h3>
                <div className="flex items-center gap-2 text-xs text-warm-text-tertiary">
                  {getTypeIcon(selectedMessage.type)}
                  {selectedMessage.postPreview && (
                    <>
                      <span>•</span>
                      <span>{selectedMessage.postPreview}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Post Preview (for comments) */}
          {selectedMessage.type === 'comment' && selectedMessage.postImage && (
            <div className="p-4 border-b border-warm-border bg-warm-bg">
              <div className="flex gap-4">
                <img
                  src={selectedMessage.postImage}
                  alt="Post"
                  className="w-20 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white font-semibold text-xs"
                      style={{ backgroundColor: '#813A4A' }}
                    >
                      Y
                    </div>
                    <span className="text-sm font-medium text-warm-text-primary">Your post</span>
                  </div>
                  <p className="text-sm text-warm-text-secondary line-clamp-2">
                    {selectedMessage.postCaption}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-warm-text-tertiary">
                    <div className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5" />
                      <span>892 likes</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{selectedMessage.thread?.length || 0} comments</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Comments/Thread Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {selectedMessage.type === 'comment' ? (
              // Show all comments on the post
              selectedMessage.thread?.map((comment) => {
                // The active comment is the one that matches the selected message content
                const isActiveComment = comment.content === selectedMessage.content

                return (
                  <div
                    key={comment.id}
                    ref={isActiveComment ? activeCommentRef : null}
                    className={`flex gap-3 ${
                      isActiveComment
                        ? 'bg-blue-50 -mx-3 px-3 py-3 rounded-lg border-l-4 border-warm-accent relative'
                        : ''
                    }`}
                  >
                    {isActiveComment && (
                      <div className="absolute -top-2 left-3 text-xs font-medium text-warm-accent bg-blue-50 px-2 py-0.5 rounded">
                        Responding to this comment
                      </div>
                    )}
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs flex-shrink-0"
                      style={{ backgroundColor: comment.avatarColor }}
                    >
                      {getInitials(comment.username)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-sm font-medium ${
                              isActiveComment ? 'text-warm-accent' : 'text-warm-text-primary'
                            }`}>
                              @{comment.username}
                            </span>
                            <span className="text-xs text-warm-text-tertiary">{comment.timestamp}</span>
                          </div>
                          <p className={`text-sm ${
                            isActiveComment ? 'text-warm-text-primary font-medium' : 'text-warm-text-secondary'
                          }`}>
                            {comment.content}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <button className="text-xs text-warm-text-tertiary hover:text-warm-accent transition-colors">
                              Like
                            </button>
                            <button className="text-xs text-warm-text-tertiary hover:text-warm-accent transition-colors">
                              Reply
                            </button>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-warm-text-tertiary hover:text-red-600"
                        >
                          <Heart className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })
            ) : (
              // Show DM thread
              selectedMessage.thread?.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!msg.isUser && (
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs flex-shrink-0"
                      style={{ backgroundColor: msg.avatarColor }}
                    >
                      {getInitials(msg.username)}
                    </div>
                  )}
                  <div className={`max-w-[70%]`}>
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        msg.isUser
                          ? 'bg-warm-accent text-white'
                          : 'bg-warm-card text-warm-text-primary'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                    </div>
                    <div className={`flex items-center gap-1 mt-1 px-2 ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                      <Clock className="w-3 h-3 text-warm-text-tertiary" />
                      <span className="text-xs text-warm-text-tertiary">{msg.timestamp}</span>
                    </div>
                  </div>
                  {msg.isUser && (
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-xs flex-shrink-0"
                      style={{ backgroundColor: '#813A4A' }}
                    >
                      Y
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Quick Replies */}
          <div className="px-6 py-3 border-t border-warm-border bg-warm-bg">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickReplies.map((reply, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="sm"
                  onClick={() => setReplyText(reply)}
                  className="border-warm-border text-warm-text-secondary hover:bg-warm-card whitespace-nowrap flex-shrink-0 text-xs"
                >
                  {reply}
                </Button>
              ))}
            </div>
          </div>

          {/* Reply Input */}
          <div className="p-4 border-t border-warm-border">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="border-warm-border text-warm-text-secondary hover:bg-warm-card flex-shrink-0"
              >
                <Smile className="w-4 h-4" />
              </Button>
              <Input
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply..."
                className="flex-1 border-warm-border focus-visible:ring-warm-accent"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSendReply()
                  }
                }}
              />
              <Button
                onClick={handleSendReply}
                disabled={!replyText.trim()}
                className="bg-warm-accent text-white hover:bg-warm-accent/90 flex-shrink-0"
              >
                <Send className="w-4 h-4 mr-1" />
                Send
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="bg-warm-card border-warm-border flex items-center justify-center">
          <div className="text-center">
            <MessageCircle className="w-12 h-12 text-warm-text-tertiary mx-auto mb-3" />
            <p className="text-warm-text-secondary">Select a conversation to view messages</p>
          </div>
        </Card>
      )}
    </div>
  )
}
