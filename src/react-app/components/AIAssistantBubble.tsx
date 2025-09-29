import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { BarChart3, Calendar, User, Mic, Send, Bot, User as UserIcon, Activity, X, Maximize, Minimize, Volume2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  actions?: { label: string; action: () => void; icon: React.ElementType }[];
}

const AIAssistantBubble: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (user) {
        setMessages([
          {
            id: '1',
            type: 'assistant',
            content: `Hi ${user?.name || 'there'}, welcome back to your dashboard! I'm your AI fitness assistant. Ready to train?`,
            timestamp: new Date(),
            actions: [
              { label: 'Show My Workouts', action: () => navigate('/workouts'), icon: Activity },
              { label: 'Book a Class', action: () => navigate('/booking'), icon: Calendar },
              { label: 'Show My Progress', action: () => navigate('/progress'), icon: BarChart3 },
            ]
          }
        ]);
    }
  }, [user, navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speak = (text: string) => {
    speechSynthesis.cancel(); // Stop any previous speech
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice => voice.name.includes('Female') && voice.lang.startsWith('en')) || voices.find(voice => voice.name.includes('Google US English')) || voices.find(voice => voice.lang.startsWith('en'));
    utterance.voice = femaleVoice || voices[0];
    utterance.pitch = 1.1;
    utterance.rate = 1;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
  };
  
  const handleSendMessage = async () => {
    if (inputMessage.trim() === '') return;

    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantResponse = getAssistantResponse(inputMessage);
      setMessages(prev => [...prev, assistantResponse]);
      setIsTyping(false);
      speak(assistantResponse.content);
    }, 1000);
  };

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onstart = () => setIsListening(true);
    recognitionRef.current.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
    };
    recognitionRef.current.onerror = (err: any) => {
        console.error('Speech recognition error:', err);
        setIsListening(false);
        recognitionRef.current = null;
    };

    recognitionRef.current.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputMessage(transcript);
      setTimeout(() => handleSendMessage(), 200);
    };
    
    recognitionRef.current.start();
  };
  
  const getAssistantResponse = (message: string): ChatMessage => {
    const lowerMessage = message.toLowerCase();

    // Navigation
    if (lowerMessage.includes('show my workouts')) {
        navigate('/workouts');
        return createResponse("Opening your workouts now. Let's get it! 💪");
    }
    if (lowerMessage.includes('book a class')) {
        navigate('/booking');
        return createResponse("Let's get you booked in. Opening the booking page.");
    }
    if (lowerMessage.includes('show my progress')) {
        navigate('/progress');
        return createResponse("Here's your progress. Keep up the great work!");
    }
    if (lowerMessage.includes('check membership')) {
        navigate('/membership');
        return createResponse("Opening your membership details.");
    }
    if (lowerMessage.includes('go to powerlifting')) {
        navigate('/powerlifting');
        return createResponse("Heading to the powerlifting section. Unleash your strength!");
    }
    
    // Small Talk
    if (lowerMessage.includes('how are you')) {
        return createResponse("I'm running on all cylinders! Ready to help you reach your goals.");
    }
    if (lowerMessage.includes('motivate me')) {
        const motivations = [
            "You're stronger than you think! Let's go! 🔥",
            "Every rep, every set, every step brings you closer to your goal. You've got this!",
            "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle."
        ];
        return createResponse(motivations[Math.floor(Math.random() * motivations.length)]);
    }

    // General Knowledge
    if (lowerMessage.includes('capital of japan')) {
        return createResponse("The capital of Japan is Tokyo. Now, let's focus on those gains!");
    }
    if (lowerMessage.includes('tell me a joke')) {
        const jokes = [
            "Why don't scientists trust atoms? Because they make up everything!",
            "What do you call fake spaghetti? An Impasta!",
            "Why did the scarecrow win an award? Because he was outstanding in his field!"
        ];
        return createResponse(jokes[Math.floor(Math.random() * jokes.length)]);
    }
    if (lowerMessage.includes('calories in a banana')) {
        return createResponse("A medium-sized banana has about 105 calories. It's a great source of natural energy!");
    }
    if (lowerMessage.includes('what time is it')) {
        const now = new Date();
        return createResponse(`The current time is ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`);
    }
    if (lowerMessage.includes('weather')) {
        return createResponse("I can't check the weather just yet, but it's always a perfect day to be in the gym!");
    }

    return createResponse("I'm not quite sure about that. Try asking me to show workouts, book a class, or for a fitness tip!");
  };

  const createResponse = (content: string): ChatMessage => ({
    id: Date.now().toString(),
    type: 'assistant',
    content,
    timestamp: new Date(),
  });

  return (
    <>
      <motion.div 
        className={`fixed bottom-6 right-6 z-50 rounded-full cursor-pointer shadow-lg flex items-center justify-center w-16 h-16 ${theme === 'dark' ? 'bg-gradient-to-r from-cyan-500 to-blue-600' : 'bg-gradient-to-r from-orange-500 to-red-500'}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? <motion.div key="close" initial={{ rotate: -180, opacity: 0}} animate={{ rotate: 0, opacity: 1}} exit={{ rotate: 180, opacity: 0}}><X className="text-white w-8 h-8" /></motion.div> : <motion.div key="bot" initial={{ rotate: 180, opacity: 0}} animate={{ rotate: 0, opacity: 1}} exit={{ rotate: -180, opacity: 0}}><Bot className="text-white w-8 h-8" /></motion.div>}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-24 right-6 z-50 rounded-2xl shadow-2xl overflow-hidden flex flex-col ${
              isMaximized ? 'w-[calc(100%-48px)] h-[calc(100%-96px)]' : 'w-96 h-[600px]'
            } ${theme === 'dark' ? 'bg-slate-800/80 backdrop-blur-lg border border-cyan-500/20' : 'bg-white/80 backdrop-blur-lg border border-orange-200/50'}`}
          >
            <div className="p-4 flex items-center justify-between border-b border-slate-700/50 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img src="https://i.pravatar.cc/40?u=female-trainer" alt="AI Assistant" className="w-10 h-10 rounded-full" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-800"></div>
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Muscle Era Voice Assistant</h3>
                        <p className="text-xs text-green-400">Online</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={() => setIsMaximized(!isMaximized)} className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-700">
                        {isMaximized ? <Minimize size={16} /> : <Maximize size={16} />}
                    </button>
                </div>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto" ref={messagesEndRef}>
              {messages.map(msg => (
                <div key={msg.id} className={`flex gap-3 my-4 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                  <img src={msg.type === 'user' && user?.email ? `https://i.pravatar.cc/40?u=${user.email}`: "https://i.pravatar.cc/40?u=female-trainer"} className="w-8 h-8 rounded-full"/>
                  <div className={`p-3 rounded-lg max-w-sm relative ${msg.type === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-200'}`}>
                    <p className="text-sm">{msg.content}</p>
                    <div className="text-xs opacity-60 mt-2 text-right">{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    {msg.type === 'assistant' && <button onClick={() => speak(msg.content)} className="absolute -bottom-2 -right-2 p-1 rounded-full bg-slate-600 hover:bg-cyan-500"><Volume2 size={12} /></button>}
                  </div>
                </div>
              ))}
              {isTyping && <div className="text-slate-400 pl-12">Assistant is typing...</div>}
            </div>

            {messages.length > 0 && messages[messages.length - 1].type === 'assistant' && messages[messages.length - 1].actions && (
                <div className="p-4 flex gap-2 overflow-x-auto">
                    {messages[messages.length - 1].actions?.map((action, index) => (
                        <motion.button 
                            key={index} 
                            onClick={action.action} 
                            className="flex items-center gap-2 p-2 rounded-lg bg-cyan-600/50 hover:bg-cyan-600/80 transition-colors text-sm whitespace-nowrap"
                            initial={{opacity: 0, y: 10}}
                            animate={{opacity: 1, y: 0, transition: {delay: 0.5 + index * 0.1}}}
                        >
                            <action.icon size={16} />
                            <span>{action.label}</span>
                        </motion.button>
                    ))}
                </div>
            )}

            <div className="p-4 border-t border-slate-700/50 shrink-0">
              <div className="flex items-center gap-2 rounded-lg bg-slate-900/50 border border-slate-600 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/50 transition-all">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={e => setInputMessage(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                  placeholder={isListening ? "Listening..." : "Ask me anything..."}
                  className="flex-1 bg-transparent p-3 focus:outline-none text-white w-full"
                  disabled={isListening}
                />
                <button onClick={startListening} className={`p-3 ${isListening ? 'text-red-500 animate-pulse' : 'text-cyan-400'} hover:text-cyan-300`}>
                  <Mic />
                </button>
                <button onClick={handleSendMessage} className="p-3 bg-cyan-500 rounded-r-lg text-white hover:bg-cyan-600 disabled:bg-slate-600" disabled={!inputMessage.trim() || isListening}>
                  <Send />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistantBubble;
