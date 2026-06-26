import React, { useState, useEffect, useRef } from 'react';
import { API_BASE_URL } from '../config/api';
import '../styles/chatbox.css';

interface Message {
  id: string;
  sender: 'bot' | 'guest';
  text: string;
  timestamp: string;
}

export const ChatBox: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize messages from localStorage or defaults
  useEffect(() => {
    const savedMessages = localStorage.getItem('mojuri_chat_messages');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        initDefaultMessage();
      }
    } else {
      initDefaultMessage();
    }
  }, []);

  // Save to localStorage when messages update
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('mojuri_chat_messages', JSON.stringify(messages));
    }
  }, [messages]);

  // Scroll to bottom when messages or typing state changes
  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  const initDefaultMessage = () => {
    const welcomeMsg: Message = {
      id: 'welcome',
      sender: 'bot',
      text: 'Xin chào! Mojuri có thể hỗ trợ bạn về sản phẩm, đơn hàng, thanh toán hoặc liên hệ cửa hàng.',
      timestamp: new Date().toISOString()
    };
    setMessages([welcomeMsg]);
    localStorage.setItem('mojuri_chat_messages', JSON.stringify([welcomeMsg]));
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getBotResponse = (text: string): string => {
    const lower = text.toLowerCase().trim();
    if (
      lower.includes('sản phẩm') || 
      lower.includes('nhẫn') || 
      lower.includes('vòng') || 
      lower.includes('dây chuyền') || 
      lower.includes('bông tai')
    ) {
      return 'Bạn có thể xem các mẫu trang sức mới nhất tại trang Shop. Mojuri hiện có Earrings, Bracelets, Necklaces, Rings và Charms.';
    }
    if (
      lower.includes('đơn hàng') || 
      lower.includes('giao hàng') || 
      lower.includes('vận chuyển')
    ) {
      return 'Bạn có thể đặt hàng tại trang Checkout. Sau khi đặt hàng, quản trị viên sẽ cập nhật trạng thái đơn trong hệ thống Admin.';
    }
    if (lower.includes('thanh toán')) {
      return 'Hiện tại website hỗ trợ thanh toán giả lập để demo. Bạn có thể chọn phương thức thanh toán tại trang Checkout.';
    }
    if (
      lower.includes('liên hệ') || 
      lower.includes('số điện thoại') || 
      lower.includes('email') || 
      lower.includes('địa chỉ')
    ) {
      return 'Bạn có thể gửi thông tin tại trang Contact. Mojuri sẽ lưu tin nhắn vào hệ thống quản lý liên hệ.';
    }
    if (lower.includes('admin') || lower.includes('quản trị')) {
      return 'Khu vực Admin dùng để quản lý sản phẩm, đơn hàng, khách hàng, bài viết và liên hệ.';
    }
    return 'Cảm ơn bạn đã nhắn tin. Vui lòng để lại câu hỏi chi tiết hơn hoặc gửi liên hệ để Mojuri hỗ trợ bạn.';
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setInputValue('');

    // 1. Add User Message
    const userMsg: Message = {
      id: Math.random().toString(36).substring(2, 9),
      sender: 'guest',
      text: userText,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMsg]);

    // 2. Trigger Bot Typing State
    setIsTyping(true);

    // 3. Asynchronously send contact message to Backend Contact API (silently handles errors)
    try {
      fetch(`${API_BASE_URL}/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: 'Guest Chat',
          email: 'guest@chat.local',
          subject: 'Chat Box Message',
          message: userText
        })
      }).catch(err => {
        console.warn('Backend contact API report error (silently ignored):', err.message);
      });
    } catch (err: any) {
      console.warn('Backend fetch failed:', err.message);
    }

    // 4. Simulate typing delay & add bot response
    setTimeout(() => {
      const botResponseText = getBotResponse(userText);
      const botMsg: Message = {
        id: Math.random().toString(36).substring(2, 9),
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handleClearHistory = () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử cuộc trò chuyện?')) {
      initDefaultMessage();
    }
  };

  return (
    <div className="chatbox-container">
      {/* Toggle button when chat is closed */}
      {!isOpen && (
        <button className="chat-toggle-btn" onClick={() => setIsOpen(true)} title="Trò chuyện với Mojuri">
          <i className="fa fa-comments"></i>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-header-avatar">M</div>
              <div className="chat-header-details">
                <h4>Mojuri Support</h4>
                <div className="chat-status">
                  <span className="chat-status-dot"></span>
                  <span>Online</span>
                </div>
              </div>
            </div>
            
            <div className="chat-header-actions">
              <button className="chat-action-btn chat-clear-btn" onClick={handleClearHistory} title="Xóa lịch sử trò chuyện">
                <i className="fa fa-trash-o"></i>
              </button>
              <button className="chat-action-btn" onClick={() => setIsOpen(false)} title="Thu nhỏ">
                <i className="fa fa-minus"></i>
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`chat-message-row ${msg.sender}`}>
                <div className="chat-bubble">
                  {msg.text}
                  <span className="chat-time">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Animation */}
            {isTyping && (
              <div className="chat-typing-row">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
                <span>Đang trả lời...</span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input Area */}
          <form className="chat-input-area" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Nhập tin nhắn..."
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              disabled={isTyping}
            />
            <button className="chat-send-btn" type="submit" disabled={isTyping || !inputValue.trim()}>
              <i className="fa fa-paper-plane-o"></i>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
