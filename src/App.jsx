import { useState, useEffect } from 'react';

const mathSymbols = [
  'π', '∑', '∫', '√', '∞', 'Δ', 'θ', 'λ', 'α', 'β',
  'sin', 'cos', 'tan', 'log', 'ln', 'dx', 'dy', 'f(x)',
  'x²', 'x³', 'eˣ', '±', '≠', '≤', '≥', '÷', '×',
  '2+2', 'ax²', 'n!', 'lim', 'max', 'min', '%', '=',
  '∂', '∇', '∏', 'φ', 'ψ', 'Ω', 'μ', 'σ', 'ρ', 'γ',
];

function MathBackground() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      symbol: mathSymbols[Math.floor(Math.random() * mathSymbols.length)],
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 18 + 10,
      opacity: Math.random() * 0.18 + 0.06,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 6,
    }));
    setItems(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {items.map((item) => (
        <span
          key={item.id}
          style={{
            position: 'absolute',
            left: `${item.left}%`,
            top: `${item.top}%`,
            fontSize: `${item.size}px`,
            opacity: item.opacity,
            color: '#ffffff',
            fontFamily: 'Georgia, serif',
            fontStyle: 'italic',
            animation: `float ${item.duration}s ease-in-out ${item.delay}s infinite alternate`,
            userSelect: 'none',
          }}
        >
          {item.symbol}
        </span>
      ))}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(-3deg); }
          100% { transform: translateY(-18px) rotate(3deg); }
        }
      `}</style>
    </div>
  );
}

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDelete = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleOperation = (op) => {
    const current = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    setOperation(op);
    setNewNumber(true);
  };

  const handlePercent = () => {
    const current = parseFloat(display);
    setDisplay(String(current / 100));
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #1a1a2e 100%)',
      }}
    >
      {/* Matematiksel background animasyonu */}
      <MathBackground />

      {/* Izgara deseni */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Hesap Makinesi */}
      <div
        className="relative z-10 rounded-3xl p-6 w-full max-w-sm"
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
        }}
      >
        {/* Başlık */}
        <div className="text-center mb-4">
          <span
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontSize: '11px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              fontFamily: 'Georgia, serif',
            }}
          >
            Calculator
          </span>
        </div>

        {/* Ekran */}
        <div
          className="rounded-2xl p-5 mb-5 text-right"
          style={{
            background: 'rgba(0,0,0,0.35)',
            border: '1px solid rgba(255,255,255,0.08)',
            minHeight: '80px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
          }}
        >
          {/* Aktif işlemi göster */}
          <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '13px', marginBottom: '4px', minHeight: '18px' }}>
            {previousValue !== null ? `${previousValue} ${operation || ''}` : ''}
          </div>
          {/* Ekran değeri */}
          <div
            className="break-all"
            style={{
              color: '#ffffff',
              fontSize: display.length > 10 ? '22px' : display.length > 7 ? '28px' : '38px',
              fontWeight: '300',
              fontFamily: 'Georgia, serif',
              letterSpacing: '1px',
              transition: 'font-size 0.15s ease',
            }}
          >
            {display}
          </div>
        </div>

        {/* Butonlar */}
        <div className="grid grid-cols-4 gap-3">

          {/* Satır 1: AC, C, %, ÷ */}
          {[
            { label: 'AC', onClick: handleClear, color: '#e74c3c', hoverColor: '#c0392b' },
            { label: 'C', onClick: handleDelete, color: '#27ae60', hoverColor: '#219a52' },
            { label: '%', onClick: handlePercent, color: '#f39c12', hoverColor: '#d68910' },
            { label: '÷', onClick: () => handleOperation('÷'), color: '#2980b9', hoverColor: '#2471a3' },
          ].map((btn) => (
            <button
              key={btn.label}
              onClick={btn.onClick}
              className="rounded-full h-16 text-white font-semibold text-xl transition-all duration-150 active:scale-90"
              style={{
                background: btn.color,
                boxShadow: `0 4px 15px ${btn.color}55`,
                border: 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={e => e.currentTarget.style.background = btn.hoverColor}
              onMouseLeave={e => e.currentTarget.style.background = btn.color}
            >
              {btn.label}
            </button>
          ))}

          {/* Satır 2: 7, 8, 9, × */}
          {[7, 8, 9].map((n) => (
            <button
              key={n}
              onClick={() => handleNumber(n)}
              className="rounded-full h-16 text-white font-medium text-xl transition-all duration-150 active:scale-90"
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperation('×')}
            className="rounded-full h-16 text-white font-semibold text-xl transition-all duration-150 active:scale-90"
            style={{ background: '#e67e22', boxShadow: '0 4px 15px #e67e2255', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.background = '#ca6f1e'}
            onMouseLeave={e => e.currentTarget.style.background = '#e67e22'}
          >
            ×
          </button>

          {/* Satır 3: 4, 5, 6, - */}
          {[4, 5, 6].map((n) => (
            <button
              key={n}
              onClick={() => handleNumber(n)}
              className="rounded-full h-16 text-white font-medium text-xl transition-all duration-150 active:scale-90"
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperation('-')}
            className="rounded-full h-16 text-white font-semibold text-xl transition-all duration-150 active:scale-90"
            style={{ background: '#e67e22', boxShadow: '0 4px 15px #e67e2255', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.background = '#ca6f1e'}
            onMouseLeave={e => e.currentTarget.style.background = '#e67e22'}
          >
            −
          </button>

          {/* Satır 4: 1, 2, 3, + */}
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              onClick={() => handleNumber(n)}
              className="rounded-full h-16 text-white font-medium text-xl transition-all duration-150 active:scale-90"
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperation('+')}
            className="rounded-full h-16 text-white font-semibold text-xl transition-all duration-150 active:scale-90"
            style={{ background: '#e67e22', boxShadow: '0 4px 15px #e67e2255', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.background = '#ca6f1e'}
            onMouseLeave={e => e.currentTarget.style.background = '#e67e22'}
          >
            +
          </button>

          {/* Satır 5: 0, ., = */}
          <button
            onClick={() => handleNumber(0)}
            className="col-span-2 rounded-full h-16 text-white font-medium text-xl transition-all duration-150 active:scale-90"
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
          >
            0
          </button>
          <button
            onClick={handleDecimal}
            className="rounded-full h-16 text-white font-medium text-xl transition-all duration-150 active:scale-90"
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
          >
            .
          </button>
          <button
            onClick={handleEquals}
            className="rounded-full h-16 text-white font-semibold text-xl transition-all duration-150 active:scale-90"
            style={{ background: '#e67e22', boxShadow: '0 4px 15px #e67e2255', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.background = '#ca6f1e'}
            onMouseLeave={e => e.currentTarget.style.background = '#e67e22'}
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;