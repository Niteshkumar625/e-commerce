import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AadiAssistant({ onVoiceSearch }) {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("Hi, I'm AADI 👋");
  const [message, setMessage] = useState('Tap the microphone and speak.');
  const [commandText, setCommandText] = useState('');
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  const speak = (text) => {
    setStatus('AADI is speaking 🔊');
    setMessage(text);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = 'en-IN';
      speech.rate = 0.95;
      speech.pitch = 1;
      window.speechSynthesis.speak(speech);
    }
  };

  const processCommand = (command) => {
    if (
      command.includes('hello') ||
      command.includes('hi') ||
      command.includes('hey') ||
      command.includes('namaste')
    ) {
      speak('Hello! Main AADI hoon. Main aapki shopping mein help kar sakta hoon.');
      return;
    }

    if (
      command.includes('search') ||
      command.includes('find') ||
      command.includes('show') ||
      command.includes('dikhao')
    ) {
      const searchWord = command
        .replace('aadi', '')
        .replace('search', '')
        .replace('find', '')
        .replace('show', '')
        .replace('dikhao', '')
        .trim();

      if (onVoiceSearch) {
        onVoiceSearch(searchWord);
      }
      speak(`${searchWord || 'products'} search kar raha hoon.`);
      return;
    }

    if (command.includes('home')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      navigate('/home');
      speak('Home section par aa gaye hain.');
      return;
    }

    if (command.includes('cart')) {
      speak('Opening your shopping cart.');
      navigate('/cart');
      return;
    }

    if (command.includes('wishlist')) {
      speak('Opening your wishlist.');
      navigate('/wishlist');
      return;
    }

    if (command.includes('order')) {
      speak('Opening your orders.');
      navigate('/my-orders');
      return;
    }

    speak('Sorry, main abhi is command ko nahi samajh paaya.');
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
      setStatus('Listening... 🎤');
      setMessage("I'm listening to you.");
      setCommandText('');
    };

    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      const cmd = result.toLowerCase().trim();
      setCommandText(`"${result}"`);
      setListening(false);
      setStatus('I heard you 🎧');
      processCommand(cmd);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onerror = (event) => {
      setListening(false);
      setStatus('Voice Error 😕');
      if (event.error === 'not-allowed') {
        setMessage('Please allow microphone permission.');
      } else if (event.error === 'no-speech') {
        setMessage("I didn't hear anything. Try again.");
      } else {
        setMessage('Please try again.');
      }
    };

    recognitionRef.current = recognition;
    return () => {
      try {
        recognition.stop();
      } catch {}
    };
  }, []);

  const handleOpen = () => {
    setOpen(true);
    setStatus("Hi, I'm AADI 👋");
    setMessage('Tap the microphone and speak.');
  };

  const handleClose = () => {
    setOpen(false);
    setListening(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
  };

  const handleMic = () => {
    if (!recognitionRef.current) {
      setStatus('Browser not supported');
      setMessage('Please use Google Chrome for voice commands.');
      return;
    }
    try {
      recognitionRef.current.start();
    } catch {}
  };

  return (
    <div id="aadiAssistant">
      <button
        id="aadiOpenBtn"
        type="button"
        onClick={handleOpen}
        aria-label="Open AADI Voice Assistant"
      >
        <i className="fa-solid fa-microphone"></i>
      </button>

      <div id="aadiBox" className={open ? 'active' : ''}>
        <div id="aadiTop">
          <div>
            <strong>✨ AADI</strong>
            <small>Shopping Assistant</small>
          </div>

          <button
            id="aadiCloseBtn"
            type="button"
            onClick={handleClose}
            aria-label="Close AADI Assistant"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div id="aadiContent">
          <div id="aadiCircle" className={listening ? 'listening' : ''}>
            <i className="fa-solid fa-microphone"></i>
          </div>

          <h3 id="aadiStatus">{status}</h3>
          <p id="aadiMessage">{message}</p>
          <div id="aadiCommand">{commandText}</div>
        </div>

        <button
          id="aadiMicBtn"
          type="button"
          className={listening ? 'listening' : ''}
          onClick={handleMic}
        >
          <i className="fa-solid fa-microphone"></i> Talk to AADI
        </button>
      </div>
    </div>
  );
}
