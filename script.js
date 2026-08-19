// Knowledge Base on Prompt Engineering & Limitations
const knowledgeBase = [
  {
    keywords: ['hallucination', 'hallucinations', 'false', 'fake info'],
    response: "🚨 **AI Hallucinations:** When an LLM produces confident, plausible-sounding answers that are factually wrong. In prompt engineering, we mitigate this by providing strict source grounding (e.g. *'Answer ONLY using the provided text below. If unsure, say I don\\'t know'*)."
  },
  {
    keywords: ['zero-shot', 'few-shot', 'zero shot', 'few shot', 'shots'],
    response: "⚡ **Zero-Shot vs Few-Shot:**\n• **Zero-Shot:** Asking the model to perform a task without giving examples (e.g. *'Classify sentiment: Great app!'*).\n• **Few-Shot:** Providing 2–4 labeled input-output examples before the question. Few-shot dramatically improves formatting consistency and nuanced reasoning."
  },
  {
    keywords: ['context', 'token', 'context window', 'memory', 'limits'],
    response: "🧠 **Context Window Limitations:** Every LLM has a finite token limit (input + output). If the prompt is too long, earlier details get truncated or forgotten ('lost in the middle' effect). Best practice: Keep system instructions concise and use RAG (Retrieval-Augmented Generation) for massive data."
  },
  {
    keywords: ['bias', 'jailbreak', 'security', 'prompt injection'],
    response: "🛡️ **Bias & Jailbreaks:**\n• **AI Bias:** Chatbots reflect societal prejudices in their training corpora.\n• **Jailbreaking / Injection:** Malicious inputs designed to bypass guardrails (e.g., *'Ignore previous instructions'*). Engineers use defensive framing and input sanitization to guard against this."
  },
  {
    keywords: ['chain of thought', 'cot', 'reasoning', 'step by step'],
    response: "🔗 **Chain-of-Thought (CoT):** Asking the model to *'Think step-by-step before answering'*. This forces intermediate computation tokens, significantly reducing mathematical, logical, and coding errors."
  },
  {
    keywords: ['role', 'persona', 'act as'],
    response: "🎭 **Role Prompting:** Telling the AI *'Act as a Senior AI Researcher'* sets the tone, vocabulary, and depth level of the output by narrowing the model's probabilistic distribution to expert domains."
  }
];

let currentUser = { name: '', email: '' };

const loginForm = document.getElementById('login-form');
const onboardingScreen = document.getElementById('onboarding-screen');
const chatScreen = document.getElementById('chat-screen');
const userGreeting = document.getElementById('user-greeting');
const messagesContainer = document.getElementById('messages-container');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

// Handle Onboarding Login
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxjywMCv6G1N-A-NCHYsIX9iv-Jx1Sc-aGrXTmZilSVuCURjPrY8XIA4514SBhOGZixyg/exec";

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  currentUser.name = document.getElementById('user-name').value.trim();
  currentUser.email = document.getElementById('user-email').value.trim();

  if (currentUser.name && currentUser.email) {
    // 1. Send data to your Google Sheet invisibly
    fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: currentUser.name, email: currentUser.email })
    });

    // 2. Start the chat instantly
    onboardingScreen.classList.add('hidden');
    chatScreen.classList.remove('hidden');
    userGreeting.textContent = `Speaking with ${currentUser.name}`;
    
    appendBotMessage(
      `Hey **${currentUser.name}**! 👋 Welcome to **Aaryan's Bot**.\n\nI'm ready to answer any questions about our presentation topic: **Chatbot Usage & Limitations in Prompt Engineering**.\n\nClick any topic chip below or type your question!`
    );
  }
});

// Handle Chat Submission
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const query = userInput.value.trim();
  if (!query) return;

  appendUserMessage(query);
  userInput.value = '';

  // Simulate typing & response
  setTimeout(() => {
    generateResponse(query);
  }, 500);
});

function sendSuggested(question) {
  appendUserMessage(question);
  setTimeout(() => {
    generateResponse(question);
  }, 400);
}

function appendUserMessage(text) {
  const msg = document.createElement('div');
  msg.className = 'message user-msg';
  msg.textContent = text;
  messagesContainer.appendChild(msg);
  scrollToBottom();
}

function appendBotMessage(text) {
  const msg = document.createElement('div');
  msg.className = 'message bot-msg';
  // Parse simple bold markdown
  msg.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>');
  messagesContainer.appendChild(msg);
  scrollToBottom();
}

function generateResponse(query) {
  const lowerQuery = query.toLowerCase();
  const match = knowledgeBase.find(item => 
    item.keywords.some(keyword => lowerQuery.includes(keyword))
  );

  if (match) {
    appendBotMessage(match.response);
  } else {
    appendBotMessage(
      `Good question, ${currentUser.name}! In prompt engineering, achieving the right output requires combining **clear task constraints**, **structured examples**, and **grounding techniques** to handle the model's probabilistic nature. Try asking about *hallucinations*, *zero-shot vs few-shot*, or *chain-of-thought*!`
    );
  }
}

function scrollToBottom() {
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}