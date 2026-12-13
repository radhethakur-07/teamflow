import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Hash,
  Send,
  Users,
  Search,
  Check,
  CheckCheck,
  ChevronLeft,
  FolderKanban,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useSocket } from '../context/SocketContext.jsx';
import messageService from '../services/messageService.js';
import Avatar from '../components/common/Avatar.jsx';
import Button from '../components/common/Button.jsx';
import EmptyState from '../components/common/EmptyState.jsx';

export const ChatPage = () => {
  const { workspace, projects, members } = useApp();
  const { user } = useAuth();
  const {
    isConnected,
    isUserOnline,
    joinRoom,
    leaveRoom,
    sendMessage,
    sendTyping,
    markMessagesRead,
    unreadCounts,
    refreshUnreadCounts,
    onMessageReceived,
    onTypingUpdate,
    onReadReceipt,
  } = useSocket();

  const workspaceId = workspace?._id || workspace?.id;
  const currentUserId = user?._id || user?.id;

  const [activeChat, setActiveChat] = useState({
    mode: 'channel',
    id: 'general',
    name: 'general',
    description: 'Workspace announcements and team coordination',
  });

  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [typingUsers, setTypingUsers] = useState({});
  const [searchMemberQuery, setSearchMemberQuery] = useState('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const currentRoomName =
    activeChat.mode === 'direct'
      ? `direct:${[currentUserId, activeChat.id].sort().join('_')}`
      : activeChat.id === 'general'
      ? `workspace:${workspaceId}`
      : `project:${activeChat.id}`;

  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
  };

  useEffect(() => {
    if (!workspaceId) return;

    let isMounted = true;
    setIsLoadingMessages(true);
    setMessages([]);
    setTypingUsers({});

    joinRoom(currentRoomName);

    const fetchHistory = async () => {
      try {
        const query =
          activeChat.mode === 'direct'
            ? { recipientId: activeChat.id }
            : { channelId: activeChat.id };

        const history = await messageService.getMessages(workspaceId, query);
        if (isMounted) {
          setMessages(history || []);
          setIsLoadingMessages(false);
          setTimeout(() => scrollToBottom(false), 50);

          const unreadIds = (history || [])
            .filter((m) => {
              const senderId = m.senderId?._id || m.senderId;
              return (
                senderId !== currentUserId &&
                (!m.readBy ||
                  !m.readBy.some((r) => (r._id || r) === currentUserId))
              );
            })
            .map((m) => m._id);

          if (unreadIds.length > 0) {
            markMessagesRead(currentRoomName, unreadIds);
            messageService.markRead(workspaceId, { messageIds: unreadIds }).catch(() => {});
            refreshUnreadCounts();
          }
        }
      } catch (err) {
        console.error('[Chat History Error]', err);
        if (isMounted) setIsLoadingMessages(false);
      }
    };

    fetchHistory();

    return () => {
      isMounted = false;
      leaveRoom(currentRoomName);
    };
  }, [
    workspaceId,
    currentRoomName,
    activeChat,
    currentUserId,
    joinRoom,
    leaveRoom,
    markMessagesRead,
    refreshUnreadCounts,
  ]);

  useEffect(() => {
    const unsubMsg = onMessageReceived((data) => {
      const { message } = data || {};
      if (!message) return;

      const isForActiveChat =
        (activeChat.mode === 'direct' &&
          (message.senderId?._id === activeChat.id ||
            message.recipientId === activeChat.id)) ||
        (activeChat.mode === 'channel' && message.channelId === activeChat.id);

      if (isForActiveChat) {
        setMessages((prev) => {
          if (
            prev.some(
              (m) =>
                m._id === message._id ||
                (message.clientTempId && m.clientTempId === message.clientTempId)
            )
          ) {
            return prev.map((m) =>
              m.clientTempId === message.clientTempId ? message : m
            );
          }
          return [...prev, message];
        });
        setTimeout(() => scrollToBottom(true), 50);

        const senderId = message.senderId?._id || message.senderId;
        if (senderId !== currentUserId) {
          markMessagesRead(currentRoomName, [message._id]);
          messageService.markRead(workspaceId, { messageIds: [message._id] }).catch(() => {});
        }
      }
    });

    const unsubTyping = onTypingUpdate(({ room, userId, userName, isTyping }) => {
      if (userId === currentUserId) return;
      if (room === currentRoomName) {
        setTypingUsers((prev) => {
          const next = { ...prev };
          if (isTyping) {
            next[userId] = userName;
          } else {
            delete next[userId];
          }
          return next;
        });
      }
    });

    const unsubReceipt = onReadReceipt(({ room, readerId, messageIds }) => {
      if (room === currentRoomName && Array.isArray(messageIds)) {
        setMessages((prev) =>
          prev.map((msg) => {
            if (messageIds.includes(msg._id.toString())) {
              const currentReadBy = Array.isArray(msg.readBy) ? msg.readBy : [];
              const exists = currentReadBy.some(
                (r) => (r._id || r).toString() === readerId.toString()
              );
              if (!exists) {
                return { ...msg, readBy: [...currentReadBy, readerId] };
              }
            }
            return msg;
          })
        );
      }
    });

    return () => {
      unsubMsg();
      unsubTyping();
      unsubReceipt();
    };
  }, [
    activeChat,
    currentUserId,
    currentRoomName,
    workspaceId,
    onMessageReceived,
    onTypingUpdate,
    onReadReceipt,
    markMessagesRead,
  ]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputText(val);

    if (!val.trim()) {
      sendTyping(currentRoomName, false);
      return;
    }

    sendTyping(currentRoomName, true);

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      sendTyping(currentRoomName, false);
    }, 2000);
  };

  const handleSendMessage = (e) => {
    e?.preventDefault();
    if (!inputText.trim() || isSending || !workspaceId) return;

    const content = inputText.trim();
    setInputText('');
    sendTyping(currentRoomName, false);
    setIsSending(true);

    const clientTempId = `temp-${Date.now()}`;
    const payload = {
      workspaceId,
      content,
      clientTempId,
      ...(activeChat.mode === 'direct'
        ? { recipientId: activeChat.id }
        : { channelId: activeChat.id }),
    };

    const optimisticMessage = {
      _id: clientTempId,
      clientTempId,
      content,
      senderId: {
        _id: currentUserId,
        name: user?.name || 'You',
        avatarUrl: user?.avatarUrl,
      },
      createdAt: new Date().toISOString(),
      readBy: [currentUserId],
      isOptimistic: true,
    };

    setMessages((prev) => [...prev, optimisticMessage]);
    setTimeout(() => scrollToBottom(true), 20);

    sendMessage(payload, (res) => {
      setIsSending(false);
      if (res?.success && res.message) {
        setMessages((prev) =>
          prev.map((m) => (m.clientTempId === clientTempId ? res.message : m))
        );
      }
    });
  };

  const otherMembers = members.filter((m) => {
    const mUserId = m.user?._id || m.user?.id || m._id;
    return mUserId !== currentUserId;
  });

  const filteredMembers = otherMembers.filter((m) => {
    const name = m.name || m.user?.name || '';
    const email = m.email || m.user?.email || '';
    return (
      name.toLowerCase().includes(searchMemberQuery.toLowerCase()) ||
      email.toLowerCase().includes(searchMemberQuery.toLowerCase())
    );
  });

  const typingNames = Object.values(typingUsers);
  const typingText =
    typingNames.length === 1
      ? `${typingNames[0]} is typing...`
      : typingNames.length > 1
      ? `${typingNames.join(', ')} are typing...`
      : null;

  return (
    <div className="flex h-[calc(100vh-7rem)] max-w-7xl mx-auto border-2 border-ink rounded-3xl bg-white shadow-clay-xl overflow-hidden text-left relative">
      {/* LEFT SIDEBAR: Channels & Direct Messages */}
      <div
        className={`w-72 sm:w-80 border-r-2 border-ink bg-paper-100 flex flex-col shrink-0 transition-transform duration-150 absolute md:static inset-y-0 left-0 z-30 ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-3.5 border-b-2 border-ink bg-ochre-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-display uppercase text-ink tracking-tight">
              Team Comms
            </h2>
            <p className="text-[10px] font-mono font-bold mt-0.5">
              {isConnected ? (
                <span className="flex items-center gap-1.5 text-forest-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-forest-500 border border-ink inline-block" />
                  SOCKET ONLINE
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-ink-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-ochre-400 border border-ink inline-block" />
                  RECONNECTING...
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(false)}
            className="md:hidden p-1.5 border-2 border-ink rounded-xl bg-white text-ink shadow-clay-xs"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Member Search */}
        <div className="p-2.5 border-b-2 border-ink bg-paper-50">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-ink absolute left-3 top-2.5 stroke-[2.5]" />
            <input
              type="text"
              placeholder="Filter members..."
              value={searchMemberQuery}
              onChange={(e) => setSearchMemberQuery(e.target.value)}
              className="w-full bg-white border-2 border-ink rounded-xl shadow-clay-well pl-8 pr-2.5 py-1.5 text-xs font-medium text-ink placeholder:text-ink-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Channels & Direct Messages */}
        <div className="flex-1 overflow-y-auto p-3 space-y-5">
          {/* Workspace Channels */}
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-600 px-1 block mb-1.5">
              Channels
            </span>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setActiveChat({
                    mode: 'channel',
                    id: 'general',
                    name: 'general',
                    description: 'Workspace announcements and team coordination',
                  });
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl text-xs font-heading font-bold uppercase border-2 transition-all ${
                  activeChat.mode === 'channel' && activeChat.id === 'general'
                    ? 'bg-signal text-ink border-ink shadow-clay-signal'
                    : 'bg-white text-ink border-transparent hover:border-ink hover:shadow-clay-xs'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Hash className="w-4 h-4 shrink-0 stroke-[2.5]" />
                  <span className="truncate">general</span>
                </div>
                {unreadCounts?.channelCounts?.general > 0 && (
                  <span className="px-1.5 py-0.5 rounded-lg bg-ink text-white text-[10px] font-mono font-bold">
                    {unreadCounts.channelCounts.general}
                  </span>
                )}
              </button>

              {projects.map((p) => {
                const pId = (p._id || p.id).toString();
                const isActive = activeChat.mode === 'channel' && activeChat.id === pId;
                const unread = unreadCounts?.channelCounts?.[pId] || 0;

                return (
                  <button
                    key={pId}
                    type="button"
                    onClick={() => {
                      setActiveChat({
                        mode: 'channel',
                        id: pId,
                        name: p.name,
                        description: p.description || `Project room for ${p.name}`,
                      });
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl text-xs font-bold border-2 transition-all ${
                      isActive
                        ? 'bg-signal text-ink border-ink shadow-clay-signal'
                        : 'bg-white text-ink border-transparent hover:border-ink hover:shadow-clay-xs'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <FolderKanban
                        className="w-3.5 h-3.5 shrink-0 stroke-[2.5]"
                        style={{ color: p.color || '#FF521B' }}
                      />
                      <span className="truncate">{p.name}</span>
                    </div>
                    {unread > 0 && (
                      <span className="px-1.5 py-0.5 rounded-lg bg-ink text-white text-[10px] font-mono font-bold">
                        {unread}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Messages */}
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink-600 px-1 block mb-1.5">
              Direct ({filteredMembers.length})
            </span>
            <div className="space-y-1.5">
              {filteredMembers.map((m) => {
                const mUserId = (m.user?._id || m.user?.id || m._id).toString();
                const mName = m.name || m.user?.name || 'Member';
                const mAvatar = m.avatar || m.user?.avatarUrl || m.user?.avatar;
                const isOnline = isUserOnline(mUserId);
                const isActive = activeChat.mode === 'direct' && activeChat.id === mUserId;
                const unread = unreadCounts?.directCounts?.[mUserId] || 0;

                return (
                  <button
                    key={mUserId}
                    type="button"
                    onClick={() => {
                      setActiveChat({
                        mode: 'direct',
                        id: mUserId,
                        name: mName,
                        avatar: mAvatar,
                        description: isOnline ? 'Online now' : 'Offline',
                      });
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl text-xs border-2 transition-all ${
                      isActive
                        ? 'bg-ochre-400 text-ink border-ink shadow-clay-sm font-bold'
                        : 'bg-white text-ink border-transparent hover:border-ink hover:shadow-clay-xs'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Avatar
                        src={mAvatar}
                        name={mName}
                        size="xs"
                        status={isOnline ? 'online' : 'offline'}
                      />
                      <div className="truncate text-left">
                        <p className="truncate leading-tight font-bold">{mName}</p>
                        <p className="text-[10px] font-mono text-ink-600 uppercase">
                          {isOnline ? 'online' : 'offline'}
                        </p>
                      </div>
                    </div>
                    {unread > 0 && (
                      <span className="px-1.5 py-0.5 rounded-lg bg-signal border border-ink text-ink text-[10px] font-mono font-bold shrink-0">
                        {unread}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT MAIN CHAT AREA */}
      <div className="flex-1 flex flex-col h-full bg-paper-50 relative min-w-0">
        {/* Chat Header */}
        <div className="px-4 py-3 border-b-2 border-ink flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden p-1.5 border-2 border-ink rounded-xl bg-ochre-100 text-ink shadow-clay-xs"
            >
              <Users className="w-4 h-4 stroke-[2.5]" />
            </button>

            {activeChat.mode === 'direct' ? (
              <div className="flex items-center gap-3">
                <Avatar
                  src={activeChat.avatar}
                  name={activeChat.name}
                  size="sm"
                  status={isUserOnline(activeChat.id) ? 'online' : 'offline'}
                />
                <div>
                  <h3 className="text-sm font-heading font-extrabold uppercase text-ink leading-tight">
                    {activeChat.name}
                  </h3>
                  <p className="text-[10px] font-mono font-bold text-ink-500 uppercase">
                    {isUserOnline(activeChat.id) ? 'ACTIVE NOW' : 'OFFLINE'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-signal border-2 border-ink rounded-xl shadow-clay-xs flex items-center justify-center text-ink">
                  <Hash className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-sm font-heading font-extrabold uppercase text-ink leading-tight">
                    #{activeChat.name}
                  </h3>
                  <p className="text-[11px] font-medium text-ink-600 truncate max-w-sm">
                    {activeChat.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {isLoadingMessages ? (
            <div className="space-y-4 py-8">
              <div className="flex items-start gap-3 animate-pulse">
                <div className="w-8 h-8 bg-paper-200 border border-ink" />
                <div className="space-y-1.5 flex-1">
                  <div className="w-24 h-3 bg-paper-200" />
                  <div className="w-48 h-10 bg-white border-2 border-ink" />
                </div>
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex items-center justify-center py-12">
              <EmptyState
                icon={MessageSquare}
                title={`Channel #${activeChat.name}`}
                description="No messages posted in this stream yet. Start the thread below."
              />
            </div>
          ) : (
            messages.map((msg, index) => {
              const senderId = (msg.senderId?._id || msg.senderId)?.toString();
              const isMine = senderId === currentUserId?.toString();
              const senderName = isMine ? 'You' : msg.senderId?.name || 'Member';
              const senderAvatar = isMine
                ? user?.avatarUrl
                : msg.senderId?.avatar || msg.senderId?.avatarUrl;

              const isReadByOthers =
                isMine &&
                Array.isArray(msg.readBy) &&
                msg.readBy.some(
                  (r) => (r._id || r)?.toString() !== currentUserId?.toString()
                );

              const formattedTime = new Date(msg.createdAt).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={msg._id || msg.clientTempId || index}
                  className={`flex items-end gap-2.5 ${
                    isMine ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {!isMine && (
                    <Avatar src={senderAvatar} name={senderName} size="xs" className="mb-1" />
                  )}

                  <div
                    className={`max-w-md sm:max-w-lg space-y-1 ${
                      isMine ? 'items-end text-right' : 'items-start text-left'
                    }`}
                  >
                    {!isMine && (
                      <span className="text-[11px] font-mono font-bold text-ink uppercase block">
                        {senderName}
                      </span>
                    )}

                    <div
                      className={`px-4 py-2.5 border-2 border-ink shadow-clay-sm text-xs sm:text-sm font-medium leading-relaxed text-left ${
                        isMine
                          ? 'bg-ochre-400 text-ink rounded-2xl rounded-br-sm'
                          : 'bg-white text-ink rounded-2xl rounded-bl-sm'
                      } ${msg.isOptimistic ? 'opacity-70' : ''}`}
                    >
                      <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 text-[10px] font-mono text-ink-500 ${
                        isMine ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <span>{formattedTime}</span>
                      {isMine && (
                        <span>
                          {isReadByOthers ? (
                            <CheckCheck
                              className="w-3.5 h-3.5 text-forest-500 stroke-[2.5]"
                              title="Read"
                            />
                          ) : (
                            <Check
                              className="w-3.5 h-3.5 text-ink-500 stroke-[2.5]"
                              title="Sent"
                            />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Typing Indicator */}
        {typingText && (
          <div className="px-5 py-1.5 bg-ochre-100 text-[11px] font-mono font-bold text-ink flex items-center gap-2 border-t-2 border-ink">
            <span>&gt;_ {typingText}</span>
          </div>
        )}

        {/* Message Input Bar */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 sm:p-4 border-t-2 border-ink bg-white flex items-center gap-3"
        >
          <input
            type="text"
            placeholder={`Write to #${activeChat.name}...`}
            value={inputText}
            onChange={handleInputChange}
            className="flex-1 bg-paper-50 border-2 border-ink rounded-2xl shadow-clay-well px-4 py-2.5 text-xs sm:text-sm font-medium text-ink placeholder:text-ink-400 focus:outline-none focus:bg-white focus:shadow-clay-xs transition-all"
          />

          <Button
            type="submit"
            variant="primary"
            size="md"
            rightIcon={Send}
            disabled={!inputText.trim() || isSending}
            className="shrink-0"
          >
            Send
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;
