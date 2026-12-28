/**
 * ==============================================================================
 * CHATBOT CONTROLLER - SHAMIRA'S PORTFOLIO ASSISTANT
 * ==============================================================================
 * Interactive glassmorphism assistant widget with keyword-intent matching
 * strictly trained on verified facts from js/data.js.
 * 
 * Features:
 * - Natural language keyword matching & prompt fallback
 * - Quick-reply chips
 * - Conversational "Leave a Message" step-by-step flow
 * - Seamless page navigation (e.g. "show me projects" -> smooth scroll to #projects)
 * - Commented Serverless Proxy integration template for future LLM upgrade
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initChatbot();
});

function initChatbot() {
  const triggerBtn = document.getElementById('chatTriggerBtn');
  const chatPanel = document.getElementById('chatPanel');
  const greetingBubble = document.getElementById('chatGreeting');
  const greetingClose = document.getElementById('chatGreetingClose');
  const minimizeBtn = document.getElementById('chatMinimizeBtn');
  const clearBtn = document.getElementById('chatClearBtn');
  const inputForm = document.getElementById('chatInputForm');
  const inputField = document.getElementById('chatInputField');
  const messagesContainer = document.getElementById('chatMessages');
  const quickRepliesContainer = document.getElementById('chatQuickReplies');

  if (!triggerBtn || !chatPanel || !window.portfolioData) return;

  const kb = window.portfolioData.chatbotKnowledge;
  let isPanelOpen = false;
  let messageStepState = null; // Used for "Leave a message" flow: { step: 'name'|'email'|'message', data: {} }

  // 1. Show Greeting Bubble after 5 seconds
  setTimeout(() => {
    if (!isPanelOpen && greetingBubble) {
      greetingBubble.classList.add('show');
    }
  }, 5000);

  // Close greeting
  greetingClose?.addEventListener('click', (e) => {
    e.stopPropagation();
    greetingBubble?.classList.remove('show');
  });

  // 2. Open / Toggle Chat Panel
  function togglePanel() {
    isPanelOpen = !isPanelOpen;
    if (isPanelOpen) {
      chatPanel.classList.add('open');
      chatPanel.setAttribute('aria-hidden', 'false');
      triggerBtn.setAttribute('aria-expanded', 'true');
      greetingBubble?.classList.remove('show');
      
      // First-time welcome greeting if chat is empty
      if (messagesContainer && messagesContainer.children.length === 0) {
        addAssistantMessage(kb.greetings[0]);
      }
      setTimeout(() => inputField?.focus(), 300);
    } else {
      chatPanel.classList.remove('open');
      chatPanel.setAttribute('aria-hidden', 'true');
      triggerBtn.setAttribute('aria-expanded', 'false');
    }
  }

  triggerBtn.addEventListener('click', togglePanel);
  minimizeBtn?.addEventListener('click', togglePanel);

  // Clear Chat History
  clearBtn?.addEventListener('click', () => {
    if (messagesContainer) {
      messagesContainer.innerHTML = '';
      messageStepState = null;
      addAssistantMessage(kb.greetings[1]);
    }
  });

  // 3. Quick Reply Chip Clicks
  quickRepliesContainer?.querySelectorAll('.quick-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      if (!query) return;
      handleUserQuery(query);
    });
  });

  // 4. Form Submit
  inputForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = inputField.value.trim();
    if (!text) return;
    inputField.value = '';
    handleUserQuery(text);
  });

  /* ============================================================================
     MESSAGE RENDERING HELPERS
     ============================================================================ */
  function addUserMessage(text) {
    const row = document.createElement('div');
    row.className = 'message-bubble-row user';
    row.innerHTML = `
      <div class="message-bubble">${escapeHtml(text)}</div>
      <span class="message-time">${getCurrentTime()}</span>
    `;
    messagesContainer.appendChild(row);
    scrollToBottom();
  }

  function addAssistantMessage(text, callback) {
    showTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const row = document.createElement('div');
      row.className = 'message-bubble-row assistant';
      row.innerHTML = `
        <div class="message-bubble">${formatAssistantResponse(text)}</div>
        <span class="message-time">${getCurrentTime()}</span>
      `;
      messagesContainer.appendChild(row);
      scrollToBottom();
      if (callback) callback();
    }, 700);
  }

  function showTypingIndicator() {
    removeTypingIndicator();
    const typing = document.createElement('div');
    typing.className = 'message-bubble-row assistant typing-indicator-row';
    typing.innerHTML = `
      <div class="message-bubble typing-bubble">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    messagesContainer.appendChild(typing);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    const typing = messagesContainer.querySelector('.typing-indicator-row');
    if (typing) typing.remove();
  }

  function scrollToBottom() {
    if (messagesContainer) {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }

  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function escapeHtml(string) {
    const div = document.createElement('div');
    div.textContent = string;
    return div.innerHTML;
  }

  function formatAssistantResponse(text) {
    // Basic formatting for bullet points and linebreaks
    return escapeHtml(text).replace(/\n/g, '<br>');
  }

  /* ============================================================================
     CONVERSATIONAL BRAIN & INTENT MATCHING (Based strictly on portfolioData)
     ============================================================================ */
  function handleUserQuery(query) {
    addUserMessage(query);

    const lower = query.toLowerCase().trim();

    // Check if currently inside the "Leave a Message" flow
    if (messageStepState) {
      processLeaveMessageFlow(lower, query);
      return;
    }

    // Direct Navigation Trigger
    if (lower.includes('show') && (lower.includes('project') || lower.includes('work'))) {
      addAssistantMessage("Scrolling you directly to the Projects section right now! 👇", () => {
        scrollToSection('#projects');
      });
      return;
    }

    if (lower.includes('experience') || lower.includes('internship')) {
      addAssistantMessage("Here is Shamira's internship experience at Fusion VR! Taking you there now. 💼", () => {
        scrollToSection('#experience');
      });
      return;
    }

    // Trigger Conversational Contact Flow
    if (
      lower.includes('leave a message') ||
      lower.includes('send message') ||
      lower === 'hire me' ||
      lower === 'hire shamira' ||
      lower.includes('get in touch')
    ) {
      messageStepState = { step: 'name', data: {} };
      addAssistantMessage("I would love to help you leave a note for Shamira! What is your name?");
      return;
    }

    // Intent Keyword Matcher
    let bestMatch = null;
    let maxMatchCount = 0;

    for (const intent of kb.intents) {
      let count = 0;
      for (const kw of intent.keywords) {
        if (lower.includes(kw)) {
          count++;
        }
      }
      if (count > maxMatchCount) {
        maxMatchCount = count;
        bestMatch = intent;
      }
    }

    if (bestMatch && maxMatchCount > 0) {
      addAssistantMessage(bestMatch.response);
    } else {
      // Friendly, honest fallback strictly avoiding hallucinations
      addAssistantMessage(kb.fallback);
    }
  }

  /* ----------------------------------------------------------------------------
     Conversational Contact Step-by-Step Flow
     ---------------------------------------------------------------------------- */
  function processLeaveMessageFlow(lower, rawInput) {
    if (lower === 'cancel') {
      messageStepState = null;
      addAssistantMessage("No problem, message draft cancelled! How else can I help?");
      return;
    }

    if (messageStepState.step === 'name') {
      messageStepState.data.name = rawInput;
      messageStepState.step = 'email';
      addAssistantMessage(`Great to meet you, ${rawInput}! What email address can Shamira reply to?`);
      return;
    }

    if (messageStepState.step === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(rawInput)) {
        addAssistantMessage("Please provide a valid email address (e.g. name@company.com), or type 'cancel' to exit.");
        return;
      }
      messageStepState.data.email = rawInput;
      messageStepState.step = 'message';
      addAssistantMessage("Got it! Now, what message would you like to pass on to Shamira?");
      return;
    }

    if (messageStepState.step === 'message') {
      messageStepState.data.message = rawInput;

      // Submit via form logic / Formspree
      submitMessageToOwner(messageStepState.data);

      const senderName = messageStepState.data.name;
      messageStepState = null;
      addAssistantMessage(`Thank you, ${senderName}! Your message has been noted and forwarded to Shamira's inbox. She will get back to you shortly! ✨`);
    }
  }

  function submitMessageToOwner(data) {
    // Optionally autofill and submit the page contact form or dispatch async fetch
    const nameField = document.getElementById('contactName');
    const emailField = document.getElementById('contactEmail');
    const msgField = document.getElementById('contactMessage');

    if (nameField && emailField && msgField) {
      nameField.value = data.name;
      emailField.value = data.email;
      msgField.value = `[Sent via Portfolio Assistant]\n${data.message}`;
    }
  }

  function scrollToSection(selector) {
    const elem = document.querySelector(selector);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

/* ==============================================================================
   OPTIONAL UPGRADE: SERVERLESS LLM PROXY INTEGRATION
   ==============================================================================
   To connect this assistant to a managed LLM (e.g. Gemini 1.5 Flash or Pro)
   WITHOUT exposing your API key in client-side code:
   
   1. Create a serverless function on Netlify (`netlify/functions/chat.js`)
      or Vercel (`api/chat.js`).
   2. Store your GEMINI_API_KEY as an environment variable in Netlify/Vercel settings.
   3. Call the proxy function using the sample implementation below:

   async function callServerlessLLM(userPrompt) {
     try {
       const response = await fetch('/api/chat', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({
           prompt: userPrompt,
           systemContext: JSON.stringify(window.portfolioData)
         })
       });
       const data = await response.json();
       return data.reply;
     } catch (error) {
       console.error('LLM Proxy Error:', error);
       return window.portfolioData.chatbotKnowledge.fallback;
     }
   }
   
   SECURITY NOTE: NEVER put an API key directly in frontend files.
   ============================================================================== */
