
import { useEffect, useRef, useState } from 'react';

const newId = () =>
  Array.from(
    crypto.getRandomValues(new Uint8Array(16)),
    (b) => b.toString(16).padStart(2, '0')
  ).join('');

function loadId() {
  const id = localStorage.getItem('sessionId') || newId();
  localStorage.setItem('sessionId', id);
  return id;
}

export default function App() {
  const [sessionId, setSessionId] = useState(loadId);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);

  const end = useRef(null);

  // Load previous chat history
  useEffect(() => {
    const controller = new AbortController();

    setReady(false);

    async function fetchMessages() {
      try {
        const response = await fetch(
          `/api/chat/${sessionId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Unable to load chat history.');
        }

        const data = await response.json();

        setMessages(data.messages ?? []);
        setError('');
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load chat history.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setReady(true);
        }
      }
    }

    fetchMessages();

    return () => {
      controller.abort();
    };
  }, [sessionId]);

  // Automatically scroll to the latest message
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [messages, loading]);

  // Send message to backend
  async function send(e) {
    e?.preventDefault();

    const message = text.trim();

    if (!message || loading || !ready) return;

    const history = messages;

    setMessages([
      ...history,
      { role: 'user', content: message },
    ]);

    setText('');
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          sessionId,
          history: history.slice(-20),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || 'Server error. Please try again.'
        );
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply },
      ]);

    } catch (err) {
      setMessages(history);
      setText(message);
      setError(err.message);

    } finally {
      setLoading(false);
    }
  }

  // Start a new conversation
  function newChat() {
    if (loading) return;

    const id = newId();

    localStorage.setItem('sessionId', id);

    setMessages([]);
    setError('');
    setReady(false);
    setSessionId(id);
  }

  return (
    <div className="app">

      <header>
        <h1>
          <span className="lens" />
          VisionChat
        </h1>

        <button
          className="ghost"
          onClick={newChat}
          disabled={loading}
        >
          New chat
        </button>
      </header>

      <main aria-live="polite">

        {!messages.length && (
          <p className="empty">
            What would you like to ask?
          </p>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`msg ${message.role}`}
          >
            {message.content}
          </div>
        ))}

        {loading && (
          <div className="msg assistant">
            Thinking…
          </div>
        )}

        <div ref={end} />

      </main>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={send}>

        <textarea
          rows="2"
          maxLength={4000}
          value={text}
          aria-label="Message"
          placeholder="Type a message"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === 'Enter' &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              send(e);
            }
          }}
        />

        <button
          type="submit"
          disabled={loading || !ready || !text.trim()}
        >
          Send
        </button>

      </form>

    </div>
  );
}
