import { LEARNING_CONTENT } from '../data/contentData';
import { DB } from './storage';

export const AI_KB = [
  { k: ['inheritance'], a: 'Inheritance is an OOP concept where one class (child) acquires the properties and methods of another class (parent). It promotes code reuse — in Java you\'d write "class Dog extends Animal" to inherit Animal\'s features.' },
  { k: ['polymorphism'], a: 'Polymorphism means "many forms" — the same method behaves differently depending on the object calling it. It comes in two flavors: compile-time (method overloading) and run-time (method overriding).' },
  { k: ['encapsulation'], a: 'Encapsulation means bundling data and the methods that act on it together, while hiding internal state behind private fields and public getters/setters.' },
  { k: ['normalization', 'normal form', '3nf', '1nf', '2nf'], a: 'Normalization organizes database tables to reduce redundancy. 1NF removes repeating groups, 2NF removes partial dependency on a composite key, and 3NF removes transitive dependency.' },
  { k: ['deadlock'], a: 'A deadlock happens when processes wait on each other in a cycle, so none can proceed. It needs four conditions at once: mutual exclusion, hold-and-wait, no preemption and circular wait.' },
  { k: ['osi model', 'osi layers'], a: 'The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation and Application — each layer hands data to the one below it, wrapping it with its own header.' },
  { k: ['pointer', 'pointers'], a: 'A pointer is a variable that stores the memory address of another variable. In C, "int *p = &x;" makes p point to x\'s address, and "*p" dereferences it.' },
  { k: ['recursion'], a: 'Recursion is when a function calls itself to solve smaller instances of the same problem, until it hits a base case that stops the calls.' },
  { k: ['binary search'], a: 'Binary search finds a target in a sorted array by repeatedly halving the search range — O(log n), much faster than linear search\'s O(n).' },
  { k: ['time complexity', 'big o'], a: 'Big-O notation describes how an algorithm\'s runtime grows with input size. Common orders (fastest to slowest): O(1), O(log n), O(n), O(n log n), O(n²).' },
  { k: ['sql join', 'join'], a: 'A JOIN combines rows from two or more tables based on a related column. INNER JOIN returns only matching rows; LEFT JOIN keeps all rows from the left table even without a match.' },
  { k: ['tcp', 'udp'], a: 'TCP is connection-oriented and reliable — ideal for web pages or file transfers. UDP is connectionless and faster but doesn\'t guarantee delivery, which suits video calls or streaming.' },
  { k: ['closure'], a: 'A closure is a function that retains access to variables from its enclosing scope even after that outer function has returned — common in JavaScript for things like counters and private state.' },
  { k: ['virtual dom'], a: 'React\'s Virtual DOM is an in-memory representation of the UI. React diffs it against the previous version and updates only what actually changed in the real DOM, which is much faster than re-rendering everything.' },
  { k: ['flexbox'], a: 'Flexbox (display:flex) arranges items in a single row or column, with properties like justify-content and align-items controlling spacing and alignment.' },
  { k: ['overfitting'], a: 'Overfitting is when a machine learning model learns the training data too closely — including noise — so it performs well on training data but poorly on new, unseen data. Fixes include regularization, more data, or a simpler model.' },
  { k: ['backpropagation'], a: 'Backpropagation is the algorithm neural networks use to learn — it computes how much each weight contributed to the error (using the chain rule) and updates weights via gradient descent.' },
  { k: ['primary key'], a: 'A primary key is a column (or set of columns) that uniquely identifies each row in a database table — it can\'t be NULL or duplicated.' },
  { k: ['malloc', 'calloc'], a: 'malloc(size) allocates uninitialized heap memory; calloc(count, size) allocates and zero-initializes it. Both must be paired with free() to avoid memory leaks.' },
];

export function searchLearningContent(text) {
  const words = text.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
  if (!words.length) return null;
  let best = null;
  let bestScore = 0;
  Object.keys(LEARNING_CONTENT).forEach((code) => {
    (LEARNING_CONTENT[code].flashcards || []).forEach((card) => {
      const qLower = card.q.toLowerCase();
      const score = words.reduce((s, w) => s + (qLower.includes(w) ? 1 : 0), 0);
      if (score > bestScore) {
        bestScore = score;
        best = card;
      }
    });
  });
  return bestScore >= 1 ? best : null;
}

export function getAiConfig() {
  return DB.get('sd_ai_config', { endpoint: '' });
}

export function saveAiConfig(cfg) {
  DB.set('sd_ai_config', cfg);
}

export function generateReply(userText) {
  const text = userText.toLowerCase();
  for (const entry of AI_KB) {
    if (entry.k.some((kw) => text.includes(kw))) return entry.a;
  }
  if (/\bhi\b|\bhello\b|\bhey\b/.test(text)) {
    return "Hey there! 👋 I'm your StudyDeck study buddy. Ask me about any subject, or tap a quick action to get started.";
  }
  if (/thank/.test(text)) {
    return "You're very welcome! Keep up the great work — consistency beats cramming every time. 📚";
  }
  if (/quiz/.test(text)) {
    return 'Want to test yourself? Open a subject under Learning and tap "Take Quiz" — I\'ll be cheering you on!';
  }
  if (/flashcard/.test(text)) {
    return 'Every subject page in Learning has a Flashcards tab — click a card to flip it and test yourself.';
  }
  if (/summar/.test(text)) {
    return 'To summarize a topic well: (1) identify the 3-4 core ideas, (2) write one sentence per idea in your own words, (3) link them with "because/so/therefore".';
  }
  if (/revision plan|revise|study plan/.test(text)) {
    return "Here's a simple revision plan: Day 1-2 skim all chapters, Day 3-4 deep-dive weak topics, Day 5 solve practice questions, Day 6 take a mock quiz, Day 7 light review + rest.";
  }
  if (/study tip/.test(text)) {
    return 'Try the Pomodoro technique: 25 minutes focused study, 5 minute break, repeat 4 times, then take a longer break. Pair it with active recall instead of just re-reading notes.';
  }

  const match = searchLearningContent(text);
  if (match) {
    return `${match.a} (Want more on this? Check the subject's Flashcards or Lecture Notes tab in Learning.)`;
  }

  return 'That\'s a great question! I don\'t have a specific answer prepared for that exact phrase yet — try asking about a topic by name (e.g. "explain inheritance", "what is a JOIN", "what is overfitting"), or browse the subject in Learning for full notes.';
}

export function generateReplyAsync(userText) {
  const config = getAiConfig();
  if (config && config.endpoint) {
    return fetch(config.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userText }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Endpoint returned ' + res.status);
        return res.json();
      })
      .then((data) => {
        if (data && typeof data.reply === 'string' && data.reply.trim()) return data.reply;
        throw new Error('Endpoint response had no "reply" field');
      })
      .catch((err) => {
        console.warn('AI endpoint call failed, using the built-in study buddy instead:', err);
        return generateReply(userText);
      });
  }
  return Promise.resolve(generateReply(userText));
}
