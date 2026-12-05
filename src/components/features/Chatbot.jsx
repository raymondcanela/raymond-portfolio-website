import React from 'react';
import { useState } from 'react';

import CONFIG from '../../data/config';
import projects from '../../data/projects';
import skills from '../../data/skills';
import experiences from '../../data/experience';

import Icon from '../common/Icon';

// Provides a local, rule-based assistant using portfolio data; no AI API is called.
function Chatbot({ onClose }) {
  const [messages, setMessages] =
    useState([
      {
        from: 'bot',
        text:
          "Hi! I'm Raymond's portfolio assistant. Ask me about his projects, skills, career interests, or education.",
      },
    ]);

  const [input, setInput] = useState('');

  // Matches the question to known topics and builds a response from shared data.
  const reply = (question) => {
    const search =
      question.toLowerCase();

    if (/project|applytrack|cheemo|dingdong|taskup/.test(search)) {
      const matches = projects.filter(p => search.includes(p.title.split(" — ")[0].toLowerCase()));
      return (matches.length ? matches : projects).map(p => `${p.title}: ${p.description}`).join(" ");
    }

    if (
      search.includes('skill') ||
      search.includes('stack')
    ) {
      return Object.entries(skills).map(([group, items]) => `${group}: ${items.join(', ')}`).join('. ');
    }

    if (
      search.includes('ojt') ||
      search.includes('intern') || search.includes('job') || search.includes('career')
    ) {
      return `${CONFIG.availability} in Data Engineering, Backend Development, and Cloud Computing.`;
    }

    if (search.includes('experience') || search.includes('work history')) return experiences.map(e => `${e.year}: ${e.role} at ${e.company}. ${e.description}`).join(' ');

    if (
      search.includes('contact') ||
      search.includes('email')
    ) {
      return `You can reach Raymond at ${CONFIG.email}.`;
    }

    if (
      search.includes('education') ||
      search.includes('school')
    ) {
      return 'Raymond is pursuing a BS Computer Science degree at Asian Institute of Science and Technology.';
    }

    return 'I can help with projects, skills, education, experience, careers, or contact details. Try asking: “What projects has Raymond built?”';
  };

  // Adds the submitted question and its response to the conversation.
  const send = () => {
    if (!input.trim()) return;

    const question = input.trim();

    setMessages((current) => [
      ...current,
      {
        from: 'user',
        text: question,
      },
      {
        from: 'bot',
        text: reply(question),
      },
    ]);

    setInput('');
  };

  return (
    <div className="chatbot">
      <div className="chat-head">
        <div>
          <Icon
            name="bot"
            size={16}
          />

          <strong>
            Portfolio Assistant
          </strong>
        </div>

        <button
          onClick={onClose}
          aria-label="Close"
        >
          <Icon name="close" />
        </button>
      </div>

      <div className="chat-body">
        {messages.map(
          (message, index) => (
            <div
              className={`chat-msg ${message.from}`}
              key={index}
            >
              {message.text}
            </div>
          )
        )}
      </div>

      <div className="chat-input">
        <input
          value={input}
          onChange={(event) =>
            setInput(event.target.value)
          }
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              send();
            }
          }}
          aria-label="Ask the portfolio assistant"
          placeholder="Ask something…"
        />

        <button onClick={send} aria-label="Send message">
          <Icon name="send" />
        </button>
      </div>
    </div>
  );
}

export default Chatbot;
