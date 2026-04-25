import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TOTAL_SLIDES = 9;

const globalStyles = `
  :root {
    --bg-light: #FFFFFF;
    --bg-dark: #0a0a0a;
    --text-dark: #0a0a0a;
    --text-light: #FFFFFF;
    --accent: #FF3B00;
    --mono: 'IBM Plex Mono', monospace;
    --serif: 'Playfair Display', serif;
    --grid-color: #f0f0f0;
  }

  body, html {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background-color: var(--bg-light);
    color: var(--text-dark);
    font-family: var(--mono);
  }

  * {
    box-sizing: border-box;
  }

  .presentation-container {
    position: relative;
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
  }

  .grid-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
      linear-gradient(to right, var(--grid-color) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid-color) 1px, transparent 1px);
    background-size: 50px 50px;
    z-index: 0;
    pointer-events: none;
  }

  .slide-wrapper {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1;
  }

  .nav-zone {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50%;
    z-index: 10;
    cursor: pointer;
  }
  .nav-left { left: 0; }
  .nav-right { right: 0; }

  .mono { font-family: var(--mono); }
  .serif { font-family: var(--serif); }
  .accent { color: var(--accent); }

  /* Slide 02 Invoice */
  .invoice-table {
    font-family: var(--mono);
    font-size: 1.1rem;
    line-height: 1.8;
    white-space: pre;
    color: var(--text-dark);
  }

  /* Slide 03 Stack Trace */
  .stack-trace {
    font-family: var(--mono);
    font-size: 1.1rem;
    line-height: 1.6;
    background: transparent;
  }
  .stack-comment { color: #888; }
  .bg-number {
    position: absolute;
    right: 5%;
    top: 50%;
    transform: translateY(-50%);
    font-size: 30vw;
    font-family: var(--serif);
    color: rgba(0,0,0,0.03);
    z-index: -1;
    pointer-events: none;
  }

  /* Slide 07 Columns */
  .cols-container {
    display: flex;
    gap: 4rem;
    margin-top: 4rem;
  }
  .col-item {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .col-head {
    font-family: var(--serif);
    font-size: 1.5rem;
    border-bottom: 1px solid var(--text-dark);
    padding-bottom: 0.5rem;
  }
  .col-body {
    font-family: var(--mono);
    font-size: 0.9rem;
    color: #555;
  }
`;

// Slide Components
const Slide01 = () => {
  const line1 = "$ you are not the developer.";
  const line2 = "$ you are the middleware.";

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div style={{ position: 'absolute', top: '2rem', left: '2rem', fontSize: '0.8rem', opacity: 0.5 }}>
        NORD / 2026
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <div style={{ textAlign: 'left', minWidth: '400px' }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.1 }}
            className="accent"
            style={{ fontSize: '1.2rem', marginBottom: '1rem' }}
          >
            {line1.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04, duration: 0.01 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: line1.length * 0.04 }}
            className="accent"
            style={{ fontSize: '1.2rem' }}
          >
            {line2.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: (line1.length * 0.04) + i * 0.04, duration: 0.01 }}
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
              style={{ display: 'inline-block', width: '10px', height: '1.2rem', background: 'var(--accent)', marginLeft: '8px', verticalAlign: 'middle' }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const SlidePromise = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'var(--serif)' }}>
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.8 }} 
      style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', lineHeight: '1.5' }}
    >
      <div>The promise: AI builds the product.</div>
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{ color: '#888', marginTop: '1rem', fontSize: '2rem' }}
      >
        The reality: You manage <span className="accent">the chaos.</span>
      </motion.div>
    </motion.div>
  </div>
);

const Slide02 = () => {
  const [seq, setSeq] = useState(0);

  useEffect(() => {
    let t1 = setTimeout(() => setSeq(1), 1000); // Start building
    let t2 = setTimeout(() => setSeq(2), 1500); // tick 1
    let t3 = setTimeout(() => setSeq(3), 2500); // tick 2
    let t4 = setTimeout(() => setSeq(4), 3500); // tick 3
    let t5 = setTimeout(() => setSeq(5), 4000); // 100% reached
    let t6 = setTimeout(() => setSeq(6), 4500); // "Wrong."
    let t7 = setTimeout(() => setSeq(7), 5500); // "It built everything..."

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); clearTimeout(t6); clearTimeout(t7); }
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'var(--mono)' }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="serif"
        style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '3rem' }}
      >
        Problem 1: Builds before understanding
      </motion.div>
      <div style={{ fontSize: '1.2rem', marginBottom: '4rem', opacity: 0.7 }}>
        You type a prompt.
      </div>

      <div style={{ width: '600px', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        {/* Understanding Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem' }}>
            <span>Understanding</span>
            <span>0%</span>
          </div>
          <div style={{ width: '100%', height: '24px', backgroundColor: '#f5f5f5', position: 'relative', overflow: 'hidden', border: '1px solid #e0e0e0' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '100%', 
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.03) 10px, rgba(0,0,0,0.03) 20px)' }} />
          </div>
        </div>

        {/* Building Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem' }}>
            <span>Building</span>
            <span>
              {seq >= 5 ? '100' : seq >= 1 ? (
                <motion.span 
                  animate={{ opacity: [1, 0.5, 1] }} 
                  transition={{ repeat: Infinity, duration: 0.5 }}
                >
                  ...
                </motion.span>
              ) : '0'}%
            </span>
          </div>
          <div style={{ width: '100%', height: '24px', backgroundColor: '#f5f5f5', position: 'relative', overflow: 'hidden', border: '1px solid #e0e0e0' }}>
            <motion.div 
              initial={{ width: '0%' }}
              animate={{ width: seq >= 1 ? '100%' : '0%' }}
              transition={{ duration: 3, ease: "linear" }}
              style={{ position: 'absolute', top: 0, left: 0, height: '100%', backgroundColor: 'var(--text-dark)' }} 
            />
          </div>

          {/* Ticks */}
          <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem', color: '#666' }}>
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: seq >= 2 ? 1 : 0, x: seq >= 2 ? 0 : -10 }}>✓ writing code</motion.div>
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: seq >= 3 ? 1 : 0, x: seq >= 3 ? 0 : -10 }}>✓ picking packages</motion.div>
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: seq >= 4 ? 1 : 0, x: seq >= 4 ? 0 : -10 }}>✓ generating files</motion.div>
          </div>
        </div>
      </div>

      <div style={{ height: '8rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <AnimatePresence>
          {seq >= 6 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="accent"
              style={{ fontSize: '3rem', fontWeight: 'bold', fontFamily: 'var(--serif)', marginBottom: '1rem' }}
            >
              Wrong.
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {seq >= 7 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ fontSize: '1.2rem', fontFamily: 'var(--serif)', color: '#555' }}
            >
              It built everything. Understood nothing.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};



const Slide04 = () => {
  const [seq, setSeq] = useState(0);

  useEffect(() => {
    let t1 = setTimeout(() => setSeq(1), 2000);
    let t2 = setTimeout(() => setSeq(2), 3000);
    let t3 = setTimeout(() => setSeq(3), 5000);
    let t4 = setTimeout(() => setSeq(4), 5500);
    let t5 = setTimeout(() => setSeq(5), 7000);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, []);

  const messages = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    isUser: i % 2 === 0,
    width: 40 + Math.random() * 60,
    lines: 1 + Math.floor(Math.random() * 3)
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'var(--mono)' }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="serif"
        style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}
      >
        Problem 2: The Context Collapse
      </motion.div>

      <div style={{ display: 'flex', gap: '4rem', alignItems: 'flex-start' }}>
        
        {/* Chat Interface */}
        <div style={{ width: '400px', height: '500px', border: '1px solid #ddd', borderRadius: '8px', display: 'flex', flexDirection: 'column', overflow: 'hidden', backgroundColor: 'var(--bg-light)', position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          
          {/* Chat History Area */}
          <div style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', position: 'relative' }}>
            
            <AnimatePresence>
              {seq < 3 ? (
                <motion.div 
                  key="dense-chat"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: 'blur(5px)' }} transition={{ duration: 0.3 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', position: 'absolute', top: '1rem', left: '1rem', right: '1rem', bottom: '0' }}
                >
                  {messages.map((m, i) => (
                    <motion.div 
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      style={{ alignSelf: m.isUser ? 'flex-end' : 'flex-start', display: 'flex', flexDirection: 'column', gap: '4px', maxWidth: '80%', width: '100%' }}
                    >
                      {Array.from({ length: m.lines }).map((_, j) => (
                        <div key={j} style={{ height: '8px', width: j === m.lines - 1 ? `${m.width * 0.7}%` : `${m.width}%`, backgroundColor: m.isUser ? '#e0e0e0' : '#f5f5f5', borderRadius: '4px', alignSelf: m.isUser ? 'flex-end' : 'flex-start' }} />
                      ))}
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  key="summary-chat"
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}
                  style={{ position: 'absolute', top: '1rem', left: '1rem', right: '1rem' }}
                >
                  <div style={{ alignSelf: 'flex-start', backgroundColor: '#f5f5f5', padding: '1.5rem', borderRadius: '8px', fontSize: '1rem', color: '#555', border: '1px solid #eee' }}>
                    <strong style={{ color: 'var(--text-dark)' }}>System Summary:</strong><br/><br/>
                    User wants to build an app.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Context Limit Overlays */}
            <AnimatePresence>
              {seq >= 1 && seq < 3 && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  style={{ position: 'absolute', top: '35%', left: '10%', right: '10%', backgroundColor: 'var(--accent)', color: 'white', padding: '1.5rem', borderRadius: '8px', textAlign: 'center', boxShadow: '0 10px 30px rgba(255,59,0,0.3)' }}
                >
                  <div style={{ fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Context limit reached.</div>
                  {seq >= 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '0.9rem', opacity: 0.9 }}>
                      Summarising conversation...
                      <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.3)', marginTop: '1rem', borderRadius: '3px', overflow: 'hidden', position: 'relative' }}>
                        <motion.div 
                          initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.8, ease: 'linear' }}
                          style={{ height: '100%', backgroundColor: 'white' }} 
                        />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scrollbar */}
            <AnimatePresence>
              {seq < 3 && (
                <motion.div exit={{ opacity: 0 }} style={{ position: 'absolute', right: '4px', top: '10px', bottom: '10px', width: '4px', backgroundColor: '#f0f0f0', borderRadius: '2px' }}>
                  <div style={{ width: '100%', height: '10px', backgroundColor: '#ccc', borderRadius: '2px', position: 'absolute', bottom: '0' }} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input Area */}
          <div style={{ padding: '1rem', borderTop: '1px solid #eee', backgroundColor: '#fafafa', display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1, height: '40px', border: seq >= 5 ? '1px solid var(--accent)' : '1px solid #ddd', borderRadius: '20px', backgroundColor: 'white', display: 'flex', alignItems: 'center', padding: '0 1rem', transition: 'border-color 0.3s' }}>
              <AnimatePresence>
                {seq >= 5 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    style={{ width: '2px', height: '18px', backgroundColor: 'var(--text-dark)', display: 'inline-block' }}
                  />
                )}
              </AnimatePresence>
              <AnimatePresence>
                {seq >= 5 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ marginLeft: '10px', color: '#ccc', fontStyle: 'italic', fontSize: '0.9rem' }}
                  >
                    Waiting for you to explain again...
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Side Typography */}
        <div style={{ width: '340px', display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
          <AnimatePresence>
            {seq >= 4 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div style={{ fontSize: '2.5rem', fontFamily: 'var(--serif)', fontWeight: 'bold', color: 'var(--text-dark)' }}>
                  40 messages.
                </div>
                <div style={{ fontSize: '1.1rem', color: '#666', marginTop: '0.5rem', lineHeight: '1.6' }}>
                  Weeks of context. Decisions. Debates. Architecture choices.
                </div>
                
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                  style={{ fontSize: '1.8rem', fontFamily: 'var(--serif)', color: 'var(--accent)', marginTop: '2rem', fontWeight: 'bold' }}
                >
                  Compressed to 8 words.
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {seq >= 5 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                style={{ fontSize: '1.1rem', color: '#555', marginTop: '1rem', lineHeight: '1.6' }}
              >
                The AI was in the room for every decision. <br/><br/>
                <span style={{ color: 'var(--text-dark)', fontWeight: 'bold' }}>It remembers none of them.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const SlideProblem3 = () => {
  const [seq, setSeq] = useState(0);

  useEffect(() => {
    let t1 = setTimeout(() => setSeq(1), 1000); // Fixed!
    let t2 = setTimeout(() => setSeq(2), 2000); // Login works now.
    let t3 = setTimeout(() => setSeq(3), 3000); // Also:
    let t4 = setTimeout(() => setSeq(4), 3500); // deleted 3 API routes
    let t5 = setTimeout(() => setSeq(5), 4000); // renamed the database
    let t6 = setTimeout(() => setSeq(6), 4500); // removed all user sessions
    let t7 = setTimeout(() => setSeq(7), 5000); // disabled password hashing
    let t8 = setTimeout(() => setSeq(8), 6500); // App is faster though.

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); clearTimeout(t6); clearTimeout(t7); clearTimeout(t8); };
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'var(--mono)' }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="serif"
        style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '4rem' }}
      >
        Problem 3: Collateral Damage
      </motion.div>

      <div style={{ width: '500px', display: 'flex', flexDirection: 'column', gap: '2rem', fontSize: '1.2rem' }}>
        
        {/* Developer prompt */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
          <div style={{ width: '120px', color: '#888', textAlign: 'right' }}>Developer:</div>
          <div style={{ flex: 1, backgroundColor: 'var(--bg-light)', border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            "Fix the login bug"
          </div>
        </div>

        {/* AI response */}
        <AnimatePresence>
          {seq >= 1 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
            >
              <div style={{ width: '120px', color: 'var(--accent)', textAlign: 'right', fontWeight: 'bold' }}>AI:</div>
              <div style={{ flex: 1, backgroundColor: '#f9f9f9', border: '1px solid #eee', padding: '1.5rem', borderRadius: '8px' }}>
                <div style={{ color: '#00aa00', fontWeight: 'bold', marginBottom: '1rem' }}>Fixed! ✓</div>
                
                <AnimatePresence>
                  {seq >= 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginBottom: '1.5rem' }}>
                      Login works now.
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {seq >= 3 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: 'var(--accent)', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                      Also:
                    </motion.div>
                  )}
                </AnimatePresence>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: '#cc0000', fontFamily: 'var(--mono)', fontSize: '1rem' }}>
                  <AnimatePresence>
                    {seq >= 4 && <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>- deleted 3 API routes</motion.div>}
                    {seq >= 5 && <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>- renamed the database</motion.div>}
                    {seq >= 6 && <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>- removed all user sessions</motion.div>}
                    {seq >= 7 && <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>- disabled password hashing</motion.div>}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Punchline */}
      <div style={{ height: '2rem', marginTop: '3rem' }}>
        <AnimatePresence>
          {seq >= 8 && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
              style={{ fontSize: '1rem', color: '#888', fontStyle: 'italic' }}
            >
              App is faster though.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
};

const Slide05 = () => {
  const [seq, setSeq] = useState(0);

  useEffect(() => {
    let t1 = setTimeout(() => setSeq(1), 1000);
    let t2 = setTimeout(() => setSeq(2), 1500);
    let t3 = setTimeout(() => setSeq(3), 2000);
    let t4 = setTimeout(() => setSeq(4), 2500);
    let t5 = setTimeout(() => setSeq(5), 3000);
    let t6 = setTimeout(() => setSeq(6), 3500);
    let t7 = setTimeout(() => setSeq(7), 4000);
    let t8 = setTimeout(() => setSeq(8), 4500);
    let t9 = setTimeout(() => setSeq(9), 5000);
    let t10 = setTimeout(() => setSeq(10), 6000); // totals

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); clearTimeout(t6); clearTimeout(t7); clearTimeout(t8); clearTimeout(t9); clearTimeout(t10); };
  }, []);

  const lines = [
    { text: "Explaining project context", price: "$0.84", seqIndex: 1 },
    { text: "AI misunderstood", price: "$0.43", seqIndex: 2 },
    { text: "Re-explaining", price: "$0.84", seqIndex: 3 },
    { text: "AI hallucinated package", price: "$0.31", seqIndex: 4 },
    { text: "Debugging hallucination", price: "$0.31", seqIndex: 5 },
    { text: "Context limit hit", price: "$0.00", seqIndex: 6 },
    { text: "Explaining again", price: "$0.84", seqIndex: 7 },
    { text: "Wrong framework chosen", price: "$1.20", seqIndex: 8 },
    { text: "Starting over", price: "$0.84", seqIndex: 9 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', fontFamily: 'var(--mono)' }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="serif"
        style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '3rem' }}
      >
        Problem 4: The API Receipt
      </motion.div>

      <div style={{ backgroundColor: '#f9f9f9', padding: '2rem', border: '1px solid #e0e0e0', borderRadius: '4px', width: '450px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', fontSize: '0.95rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1rem', opacity: 0.8 }}>
          <div>──────────────────────────────────</div>
          <div style={{ fontWeight: 'bold', margin: '0.5rem 0', letterSpacing: '1px' }}>AI CODING SESSION</div>
          <div>──────────────────────────────────</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
          {lines.map((line, i) => (
            <AnimatePresence key={i}>
              {seq >= line.seqIndex && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} 
                  style={{ display: 'flex', justifyContent: 'space-between' }}
                >
                  <span>{line.text}</span>
                  <span>{line.price}</span>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>

        <AnimatePresence>
          {seq >= 10 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ opacity: 0.8, marginBottom: '0.5rem' }}>──────────────────────────────────</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                <span>TOTAL</span>
                <span>$5.61</span>
              </div>
              <div style={{ opacity: 0.8, marginBottom: '0.5rem' }}>──────────────────────────────────</div>
              <div style={{ textAlign: 'center', color: 'var(--accent)', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Lines of working code: 0
              </div>
              <div style={{ opacity: 0.8, marginBottom: '0.5rem' }}>──────────────────────────────────</div>
              <div style={{ textAlign: 'center', fontStyle: 'italic', marginTop: '1rem', opacity: 0.7 }}>
                Thank you. Come again.
              </div>
              <div style={{ opacity: 0.8, marginTop: '1rem' }}>──────────────────────────────────</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Slide06 = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%' }}>
      <motion.div style={{ color: 'var(--text-light)', fontFamily: 'var(--mono)', fontSize: '1.5rem', textAlign: 'center', lineHeight: '2' }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}>
          The problem isn't the AI.
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 1 }}>
          It's that nobody is in charge.
        </motion.div>
      </motion.div>
    </div>
  );
};

const Slide07 = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative', overflow: 'hidden', width: '100%' }}>
      
      {/* Cinematic Divine Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: [0, 1, 0.4], scale: [0, 3, 5] }}
        transition={{ duration: 3, ease: "easeOut" }}
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,59,0,0.5) 0%, rgba(255,255,255,0) 70%)',
          zIndex: 0,
          marginTop: '-10%'
        }}
      />
      
      {/* Massive Flare Effect */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
        animate={{ opacity: [0, 0.8, 0], scale: [0.5, 2, 4], rotate: 0 }}
        transition={{ duration: 4, ease: "easeOut" }}
        style={{
          position: 'absolute',
          width: '1px',
          height: '100vh',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,59,0,0.8) 50%, rgba(255,255,255,0) 100%)',
          zIndex: 0,
          boxShadow: '0 0 40px var(--accent)'
        }}
      />

      {/* The Text Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 1.5, filter: 'blur(20px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ delay: 0.5, duration: 2, ease: "easeOut" }}
        style={{ fontFamily: 'var(--serif)', fontSize: '8rem', fontWeight: 'bold', letterSpacing: '1rem', zIndex: 1, color: 'var(--text-dark)', textShadow: '0 10px 50px rgba(0,0,0,0.2)' }}
      >
        NORD
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 1.5 }}
        style={{ fontFamily: 'var(--mono)', fontSize: '1.2rem', color: '#666', marginTop: '1rem', zIndex: 1, letterSpacing: '2px', textTransform: 'uppercase' }}
      >
        The operating system for AI-assisted development
      </motion.div>

      <div className="cols-container" style={{ zIndex: 1, marginTop: '5rem', display: 'flex', gap: '3rem' }}>
        {[
          { title: "Understand", desc: "Before writing a line" },
          { title: "Design", desc: "Before a single agent" },
          { title: "Build", desc: "Everything. In parallel." }
        ].map((col, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5 + (i * 0.3), duration: 0.8 }}
            style={{ backgroundColor: 'white', padding: '1.5rem 2rem', borderRadius: '8px', border: '1px solid #eee', boxShadow: '0 10px 30px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '150px' }}
          >
            <div style={{ fontFamily: 'var(--mono)', fontWeight: 'bold', fontSize: '1.2rem', borderBottom: '2px solid var(--accent)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>{col.title}</div>
            <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: '#666', textAlign: 'center' }}>{col.desc}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Slide08 = () => {
  const tree = [
    ".nord/",
    "├── spec/     → what we're building",
    "├── design/   → how it looks",
    "├── research/ → what exists",
    "└── plan/     → how to build it"
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', width: '100%' }}>
      <div style={{ display: 'flex', width: '80%', maxWidth: '900px', justifyContent: 'space-between', alignItems: 'flex-start' }}>

        {/* Left Side: Org */}
        <div style={{ fontFamily: 'var(--mono)', fontSize: '1.2rem', lineHeight: '2' }}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>USER</motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}> │</motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>CEO      <span style={{ color: '#888', fontSize: '0.9rem' }}>← understands you</span></motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}> │</motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}>CTO      <span style={{ color: '#888', fontSize: '0.9rem' }}>← decomposes, spawns</span></motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}> │</motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>AGENTS   <span style={{ color: '#888', fontSize: '0.9rem' }}>← specialists, parallel</span></motion.div>
        </div>

        {/* Right Side: Tree */}
        <div style={{ fontFamily: 'var(--mono)', fontSize: '1.1rem', lineHeight: '2', background: 'rgba(0,0,0,0.02)', padding: '2rem', borderRadius: '4px' }}>
          {tree.map((line, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + (i * 0.15) }}>
              {line}
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="serif"
        style={{ marginTop: '5rem', fontSize: '2.5rem', fontWeight: 'bold' }}
      >
        "Talk once. Build everything."
      </motion.div>
    </div>
  );
};

const slides = [Slide01, SlidePromise, Slide02, Slide04, SlideProblem3, Slide05, Slide06, Slide07, Slide08];

const NORDPresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    // Hint logic
    const showTimer = setTimeout(() => setShowHint(true), 2000);
    const hideTimer = setTimeout(() => setShowHint(false), 6000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide(c => Math.min(c + 1, TOTAL_SLIDES - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide(c => Math.max(c - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const CurrentSlideComponent = slides[currentSlide];
  const isDark = currentSlide === 6; // Slide 06 is black

  return (
    <>
      <style>{globalStyles}</style>
      <motion.div
        className="presentation-container"
        animate={{ backgroundColor: isDark ? 'var(--bg-dark)' : 'var(--bg-light)' }}
        transition={{ duration: 0.8 }}
      >
        {/* Grid Background */}
        {!isDark && <div className="grid-bg" />}

        {/* Navigation Overlays */}
        <div className="nav-zone nav-left" onClick={prevSlide} />
        <div className="nav-zone nav-right" onClick={nextSlide} />

        {/* Slide Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="slide-wrapper"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>

        {/* First Load Hint */}
        <AnimatePresence>
          {showHint && currentSlide === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              style={{
                position: 'absolute',
                bottom: '3rem',
                fontFamily: 'var(--mono)',
                fontSize: '0.9rem',
                color: 'var(--text-dark)',
                zIndex: 20,
                pointerEvents: 'none'
              }}
            >
              → arrow keys to navigate
            </motion.div>
          )}
        </AnimatePresence>

        {/* Slide Counter */}
        <div style={{
          position: 'absolute',
          bottom: '1.5rem',
          right: '2rem',
          fontFamily: 'var(--mono)',
          fontSize: '0.8rem',
          color: isDark ? 'var(--text-light)' : 'var(--text-dark)',
          opacity: 0.6,
          zIndex: 20,
          pointerEvents: 'none',
          fontVariant: 'small-caps'
        }}>
          {/* Quick number flip animation */}
          <AnimatePresence mode="wait">
            <motion.span
              key={currentSlide}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              style={{ display: 'inline-block' }}
            >
              0{currentSlide + 1}
            </motion.span>
          </AnimatePresence>
          {' / 08'}
        </div>

        {/* Progress Indicator */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            height: '2px',
            backgroundColor: 'var(--accent)',
            zIndex: 20,
            pointerEvents: 'none',
            transformOrigin: 'left'
          }}
          animate={{ width: `${((currentSlide + 1) / TOTAL_SLIDES) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </motion.div>
    </>
  );
};

export default NORDPresentation;
