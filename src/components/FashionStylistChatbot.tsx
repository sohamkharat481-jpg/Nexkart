import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MessageCircle, X, Send, Sparkles, HelpCircle, Package, 
  Star, ShoppingBag, RotateCcw, AlertCircle, ArrowRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { Product } from '../types';

interface ChatMessage {
  id: string;
  sender: 'stylist' | 'user';
  text: string;
  timestamp: string;
  isError?: boolean;
}

export const FashionStylistChatbot: React.FC = () => {
  const { products, addToCart, setActivePage, setSelectedProductId } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('nexkart_stylist_chat');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return [
      {
        id: 'welcome',
        sender: 'stylist',
        text: 'Greetings. I am Aurelia, your NEXKART Private Stylist. I am here to curate your silhouette, guide you through our fine design houses, or answer questions about our rapid 60-minute delivery and Try & Buy perk. How may I elevate your style today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });
  
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [errorState, setErrorState] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Save conversation history to localStorage to preserve state
  useEffect(() => {
    localStorage.setItem('nexkart_stylist_chat', JSON.stringify(messages));
  }, [messages]);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const suggestedPrompts = [
    { text: 'Curate a luxury outfit', icon: Sparkles },
    { text: 'Explain "Try & Buy" perk', icon: HelpCircle },
    { text: 'How does 60-min delivery work?', icon: Package },
    { text: 'Show trending sneakers', icon: Star }
  ];

  // Helper to detect mentioned products in the AI's response text to make recommendations interactive!
  const getMentionedProducts = (text: string): Product[] => {
    if (!text) return [];
    const textLower = text.toLowerCase();
    return products.filter(p => {
      const nameMatch = textLower.includes(p.name.toLowerCase());
      const brandMatch = textLower.includes(p.brand.toLowerCase());
      // Match full brand + name or just the name
      return nameMatch || (brandMatch && textLower.includes(p.name.toLowerCase().split(' ')[0]));
    });
  };

  // Automated retry mechanism with up to 2 retries (3 total attempts)
  const fetchChatResponse = async (chatMessages: ChatMessage[], retryCount = 0): Promise<string> => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: chatMessages })
      });

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      return data.reply;
    } catch (err: any) {
      if (retryCount < 2) {
        // Wait 1000ms before retrying
        await new Promise(resolve => setTimeout(resolve, 1000));
        return fetchChatResponse(chatMessages, retryCount + 1);
      }
      throw err;
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsTyping(true);
    setErrorState(null);

    try {
      const reply = await fetchChatResponse(updatedMessages);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'stylist',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Failed to fetch styling guidance:", error);
      // Fallback with a beautiful user-friendly error block, hiding technical errors
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'stylist',
        text: "I apologize, my creative connection to our fashion catalog is currently fading. Would you mind trying to resend your message or letting me know if you would like to reset our styling session?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleRetry = async () => {
    // Find the last user message
    const userMessages = messages.filter(m => m.sender === 'user');
    if (userMessages.length === 0) return;
    const lastUserMessage = userMessages[userMessages.length - 1];

    // Remove the last error message from the list
    setMessages(prev => prev.filter(m => !m.isError));
    setIsTyping(true);
    setErrorState(null);

    try {
      const activeMessages = messages.filter(m => !m.isError);
      const reply = await fetchChatResponse(activeMessages);

      const botMessage: ChatMessage = {
        id: Date.now().toString(),
        sender: 'stylist',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Retry failed to fetch styling guidance:", error);
      const errorMsg: ChatMessage = {
        id: Date.now().toString(),
        sender: 'stylist',
        text: "I apologize, my creative connection to our fashion catalog is currently fading. Would you mind trying to resend your message or letting me know if you would like to reset our styling session?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleResetChat = () => {
    const welcomeMsg: ChatMessage = {
      id: 'welcome',
      sender: 'stylist',
      text: 'Greetings. I am Aurelia, your NEXKART Private Stylist. I am here to curate your silhouette, guide you through our fine design houses, or answer questions about our rapid 60-minute delivery and Try & Buy perk. How may I elevate your style today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([welcomeMsg]);
    setErrorState(null);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProductId(product.id);
    setActivePage('product');
    setIsOpen(false); // Close chat drawer so they see the details clearly
  };

  const handleAddToCart = (product: Product) => {
    // Select first size and color as default fallback
    const size = product.sizes[0] || 'M';
    const color = product.colors[0] || 'Default';
    addToCart(product, 1, size, color);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-accent select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chat_window"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="absolute bottom-16 right-0 w-[350px] sm:w-[410px] h-[580px] bg-white border border-zinc-800 rounded-[24px] shadow-2xl flex flex-col overflow-hidden max-w-[calc(100vw-2rem)]"
          >
            {/* Header */}
            <div className="bg-zinc-100 p-4 flex items-center justify-between text-zinc-950 border-b border-zinc-800">
              <div className="flex items-center space-x-3">
                <div className="h-9 w-9 rounded-full bg-bento-accent flex items-center justify-center text-zinc-950 shadow-sm">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold tracking-wider uppercase text-zinc-950">Aurelia AI</h3>
                  <p className="text-[9px] text-bento-accent-dark tracking-widest font-bold uppercase">NEXKART Private Stylist</p>
                </div>
              </div>
              <div className="flex items-center space-x-1.5">
                <button
                  id="reset_chat_btn"
                  onClick={handleResetChat}
                  title="Reset conversation"
                  className="text-zinc-600 hover:text-zinc-950 hover:bg-zinc-800/10 p-1.5 rounded-full transition-all cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  id="close_chat_btn"
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-600 hover:text-zinc-950 hover:bg-zinc-800/10 p-1.5 rounded-full transition-all cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950/20 scrollbar-none">
              {messages.map((msg) => {
                const mentioned = msg.sender === 'stylist' ? getMentionedProducts(msg.text) : [];
                return (
                  <div key={msg.id} className="space-y-2">
                    <div
                      className={`flex items-end space-x-2 max-w-[88%] ${
                        msg.sender === 'user' ? 'ml-auto justify-end flex-row-reverse space-x-reverse' : 'mr-auto justify-start'
                      }`}
                    >
                      {msg.sender === 'stylist' && (
                        <div className="h-7 w-7 rounded-full bg-zinc-100 flex items-center justify-center shrink-0 border border-zinc-800">
                          <Sparkles className="h-3 w-3 text-bento-accent-dark" />
                        </div>
                      )}
                      <div className="flex flex-col">
                        <div
                          className={`rounded-[18px] p-3 text-xs leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-zinc-100 text-white rounded-br-none font-medium shadow-sm'
                              : msg.isError
                              ? 'bg-red-50 text-red-900 border border-red-200 rounded-bl-none font-medium'
                              : 'bg-zinc-900 text-zinc-400 border border-zinc-800 rounded-bl-none font-medium shadow-sm'
                          }`}
                        >
                          {msg.isError && (
                            <div className="flex items-center space-x-1 mb-1 text-red-700 font-bold">
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                              <span>Connection Interrupted</span>
                            </div>
                          )}
                          <div className="markdown-body">
                            <Markdown
                              components={{
                                p: ({ children }) => <p className="mb-2 last:mb-0 leading-relaxed font-sans">{children}</p>,
                                ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1 font-sans">{children}</ul>,
                                ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1 font-sans">{children}</ol>,
                                li: ({ children }) => <li className="leading-relaxed font-sans">{children}</li>,
                                strong: ({ children }) => <strong className="font-bold text-zinc-950">{children}</strong>,
                                a: ({ href, children }) => (
                                  <a href={href} className="text-bento-accent-dark underline font-semibold hover:text-bento-accent transition-colors">{children}</a>
                                ),
                              }}
                            >
                              {msg.text}
                            </Markdown>
                          </div>
                          {msg.isError && (
                            <div className="mt-3 pt-2 border-t border-red-200/50 flex justify-end">
                              <button
                                onClick={handleRetry}
                                className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-950 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1"
                              >
                                <RotateCcw className="h-3 w-3" />
                                <span>Try Again</span>
                              </button>
                            </div>
                          )}
                        </div>
                        <span className="text-[8px] text-zinc-600 mt-1 self-start ml-1 uppercase tracking-wider font-semibold">
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Mentioned Product Cards */}
                    {mentioned.length > 0 && (
                      <div className="pl-9 pr-4 py-1 flex flex-col space-y-2">
                        <span className="text-[9px] font-bold text-bento-accent-dark uppercase tracking-widest">
                          Curated Shop Selections:
                        </span>
                        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none snap-x">
                          {mentioned.map((product) => (
                            <div 
                              key={product.id}
                              className="snap-start flex-none w-[200px] bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 flex flex-col space-y-2 shadow-sm hover:border-bento-accent transition-all duration-300"
                            >
                              <div className="flex space-x-2 items-center">
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  referrerPolicy="no-referrer"
                                  className="h-10 w-10 rounded-lg object-cover bg-zinc-900 border border-zinc-800 shrink-0" 
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider truncate">
                                    {product.brand}
                                  </p>
                                  <h4 className="text-[11px] font-bold text-zinc-950 truncate">
                                    {product.name}
                                  </h4>
                                  <p className="text-[10px] font-accent font-bold text-bento-accent-dark">
                                    ${product.price}
                                  </p>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-1.5 pt-1">
                                <button
                                  onClick={() => handleProductClick(product)}
                                  className="text-[9px] font-bold uppercase tracking-wider py-1.5 rounded-lg border border-zinc-800 text-zinc-950 hover:bg-zinc-800/10 transition-all text-center cursor-pointer"
                                >
                                  Details
                                </button>
                                <button
                                  onClick={() => handleAddToCart(product)}
                                  className="text-[9px] font-bold uppercase tracking-wider py-1.5 rounded-lg bg-bento-accent text-zinc-950 hover:bg-bento-accent/80 transition-all text-center cursor-pointer"
                                >
                                  + Bag
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-end space-x-2 mr-auto max-w-[85%]">
                  <div className="h-7 w-7 rounded-full bg-zinc-100 flex items-center justify-center shrink-0 border border-zinc-800">
                    <Sparkles className="h-3 w-3 text-bento-accent-dark" />
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-[18px] rounded-bl-none p-3.5 flex space-x-1 items-center shadow-sm">
                    <span className="h-1.5 w-1.5 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="h-1.5 w-1.5 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts Panel */}
            {messages.length === 1 && (
              <div className="p-3 bg-zinc-950 border-t border-zinc-800 grid grid-cols-2 gap-2">
                {suggestedPrompts.map((prompt, idx) => {
                  const IconComp = prompt.icon;
                  return (
                    <button
                      id={`suggested_prompt_${idx}`}
                      key={idx}
                      onClick={() => handleSendMessage(prompt.text)}
                      className="flex items-center space-x-1.5 p-2 rounded-xl bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-bento-accent text-left text-[10px] font-bold text-zinc-500 hover:text-zinc-950 transition-all cursor-pointer"
                    >
                      <IconComp className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
                      <span className="truncate">{prompt.text}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 bg-zinc-950 border-t border-zinc-800 flex items-center space-x-2"
            >
              <input
                id="chatbot_input_field"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Inquire about collections, styling..."
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2.5 text-xs text-zinc-400 placeholder-zinc-600 focus:outline-none focus:bg-white focus:border-bento-accent transition-all font-medium"
              />
              <button
                id="chatbot_send_btn"
                type="submit"
                disabled={!inputValue.trim()}
                className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${
                  inputValue.trim()
                    ? 'bg-bento-accent text-zinc-950 hover:bg-bento-accent/80 shadow-md cursor-pointer'
                    : 'bg-zinc-900 text-zinc-700 cursor-not-allowed border border-zinc-800'
                }`}
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <motion.button
        id="floating_chat_trigger"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="h-14 w-14 rounded-full bg-zinc-100 text-white flex items-center justify-center shadow-2xl relative border border-zinc-800 cursor-pointer"
      >
        {isOpen ? (
          <X className="h-5.5 w-5.5" />
        ) : (
          <>
            <MessageCircle className="h-5.5 w-5.5" />
            <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-bento-accent text-zinc-950 font-black text-[9px] border border-white animate-pulse">
              1
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
};
