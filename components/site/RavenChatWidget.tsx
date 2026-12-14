'use client';

import { useEffect } from 'react';

export default function RavenChatWidget() {
  useEffect(() => {
    if (document.getElementById('raven-chat-embed-script')) return;

    const script = document.createElement('script');
    script.id = 'raven-chat-embed-script';
    script.src = 'https://chatbot-backend-38r1.onrender.com/embed.js';
    script.setAttribute('data-bot-id', 'bot_c66bbd8deb');
    script.setAttribute('data-title', "Raven Admin's Assistant");
    script.setAttribute('data-theme-color', '#f59e0b');
    script.setAttribute('data-avatar-url', 'sparkle');
    script.setAttribute('data-position', 'bottom-right');
    script.setAttribute('data-api-url', 'https://chatbot-backend-38r1.onrender.com');
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
}
