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
    <div className="flex h-[calc(100vh-7.5rem)] max-w-7xl mx-auto border-2 border-forest-900 rounded-3xl bg-cream-50 shadow-postal overflow-hidden text-left relative">
      {/* LEFT SIDEBAR: Deep Forest Canopy Channels */}
      <div
        className={`w-72 sm:w-80 border-r-2 border-forest-950 bg-forest-emerald-grad pattern-seigaiha-dark text-cream flex flex-col shrink-0 transition-transform duration-150 absolute md:static inset-y-0 left-0 z-30 ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-sakura-200/15 bg-forest-950/40 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-display font-bold text-cream">
              Team{' '}
              <span className="font-editorial italic font-normal text-sakura-200 text-[1.15em]">
                Messages
              </span>
            </h1>
            <p className="text-[11px] font-medium mt-0.5">
              {isConnected ? (
                <span className="flex items-center gap-1.5 text-sakura-200">
                  <span className="w-2 h-2 rounded-full bg-sakura-200 inline-block" />
                  Connected live
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-peach-200">
                  <span className="w-2 h-2 rounded-full bg-peach-200 inline-block" />
                  Reconnecting...
                </span>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label="Close channels sidebar"
            className="md:hidden p-1.5 border border-sakura-200/30 rounded-lg bg-forest-900 text-sakura-200 hover:bg-forest-800"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2]" />
          </button>
        </div>

        {/* Member Search */}
        <div className="p-3 border-b border-sakura-200/15">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-sakura-200/80 absolute left-3 top-2.5 stroke-[2]" />
            <input
              type="text"
              placeholder="Filter members..."
              value={searchMemberQuery}
              onChange={(e) => setSearchMemberQuery(e.target.value)}
              className="w-full bg-forest-950/60 border border-sakura-200/25 rounded-xl pl-8 pr-3 py-1.5 text-xs text-cream placeholder:text-cream/60 focus:outline-none focus:border-sakura-200 transition-colors"
            />
          </div>
        </div>

        {/* Channels & Direct Messages */}
        <div className="flex-1 overflow-y-auto p-3 space-y-5 sidebar-scroll">
          {/* Workspace Channels */}
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sakura-200/80 px-2 block mb-1.5">
              Channels
            </span>
            <div className="space-y-1">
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
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                  activeChat.mode === 'channel' && activeChat.id === 'general'
                    ? 'bg-sakura-peach-grad text-forest-900 font-bold shadow-xs'
                    : 'text-cream/90 hover:bg-forest-800/75 hover:text-sakura-100'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Hash className="w-3.5 h-3.5 shrink-0 stroke-[2.2]" />
                  <span className="truncate">general</span>
                </div>
                {unreadCounts?.channelCounts?.general > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-forest-900 text-sakura-200 text-[11px] font-mono font-bold">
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
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                      isActive
                        ? 'bg-sakura-peach-grad text-forest-900 font-bold shadow-xs'
                        : 'text-cream/90 hover:bg-forest-800/75 hover:text-sakura-100'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <FolderKanban
                        className="w-3.5 h-3.5 shrink-0 stroke-[2]"
                        style={{ color: isActive ? '#163D32' : p.color || '#F2B8C6' }}
                      />
                      <span className="truncate">{p.name}</span>
                    </div>
                    {unread > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-forest-900 text-sakura-200 text-[11px] font-mono font-bold">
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
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sakura-200/80 px-2 block mb-1.5">
              Direct Messages ({filteredMembers.length})
            </span>
            <div className="space-y-1">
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
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                      isActive
                        ? 'bg-sakura-peach-grad text-forest-900 font-bold shadow-xs'
                        : 'text-cream/90 hover:bg-forest-800/75'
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
                        <p className="truncate leading-tight font-semibold">{mName}</p>
                        <p className={`text-[11px] ${isActive ? 'text-forest-900/75' : 'text-peach-100/75'}`}>
                          {isOnline ? 'Online' : 'Offline'}
                        </p>
                      </div>
                    </div>
                    {unread > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-forest-900 text-sakura-200 text-[11px] font-mono font-bold shrink-0">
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
      <div className="flex-1 flex flex-col h-full bg-cream pattern-seigaiha-forest relative min-w-0">
        {/* Chat Header */}
        <div className="px-5 py-3.5 border-b border-cream-300 flex items-center justify-between bg-peach-cream-grad/75">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="Open channels sidebar"
              className="md:hidden p-1.5 border-2 border-forest-900 rounded-lg bg-cream-50 text-forest-900 hover:bg-sakura-100"
            >
              <Users className="w-4 h-4 stroke-[2]" />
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
                  <h3 className="text-base font-display font-bold text-forest-900 leading-tight">
                    {activeChat.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-forest-700">
                    {isUserOnline(activeChat.id) ? 'Online now' : 'Offline'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-forest-900 text-sakura-200 rounded-xl flex items-center justify-center shadow-xs">
                  <Hash className="w-4 h-4 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-base font-display font-bold text-forest-900 leading-tight">
                    #{activeChat.name}
                  </h3>
                  <p className="text-xs text-forest-900/75 font-medium truncate max-w-sm">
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
                <div className="w-8 h-8 bg-paper-200 rounded-full" />
                <div className="space-y-1.5 flex-1">
                  <div className="w-24 h-3 bg-paper-200 rounded" />
                  <div className="w-48 h-10 bg-cream-50 border border-cream-300 rounded-xl" />
                </div>
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="h-full flex items-center justify-center py-12">
              <EmptyState
                icon={MessageSquare}
                title={`Channel #${activeChat.name}`}
                description="No messages posted in this channel yet. Start the conversation below."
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
                      <span className="text-[11px] font-medium text-ink-600 block px-1">
                        {senderName}
                      </span>
                    )}

                    <div
                      className={`px-4 py-2.5 text-xs sm:text-sm leading-relaxed text-left shadow-soft ${
                        isMine
                          ? 'bg-forest-emerald-grad text-cream rounded-2xl rounded-br-sm border border-forest-900'
                          : 'bg-cream-50 border border-forest-900/20 text-charcoal rounded-2xl rounded-bl-sm'
                      } ${msg.isOptimistic ? 'opacity-70' : ''}`}
                    >
                      <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                    </div>

                    <div
                      className={`flex items-center gap-1.5 text-[11px] font-mono text-ink-400 px-1 ${
                        isMine ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <span>{formattedTime}</span>
                      {isMine && (
                        <span>
                          {isReadByOthers ? (
                            <CheckCheck
                              className="w-3.5 h-3.5 text-forest-700 stroke-[2]"
                              title="Read"
                            />
                          ) : (
                            <Check
                              className="w-3.5 h-3.5 text-ink-400 stroke-[2]"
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
          <div className="px-5 py-1.5 bg-sakura-100 text-xs font-bold text-sakura-800 flex items-center gap-2 border-t border-sakura-300">
            <span className="w-2 h-2 rounded-full bg-sakura-700 animate-pulse" />
            <span>{typingText}</span>
          </div>
        )}

        {/* Message Input Bar */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 sm:p-4 border-t border-cream-300 bg-cream-50 flex items-center gap-3"
        >
          <input
            type="text"
            placeholder={`Message #${activeChat.name}...`}
            value={inputText}
            onChange={handleInputChange}
            className="flex-1 bg-cream border-2 border-forest-900/20 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-charcoal placeholder:text-ink-400 focus:outline-none focus:bg-cream-50 focus:border-forest-900 transition-colors"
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
