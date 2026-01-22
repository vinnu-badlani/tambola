import React, { useState } from 'react';
import BoxMappingMode from './components/BoxMappingMode';
import TicketGenerationMode from './components/TicketGenerationMode';
import './App.css';

function App() {
  const [mode, setMode] = useState('mapping'); // 'mapping' or 'generation'

  // Set page title based on mode
  React.useEffect(() => {
    if (mode === 'mapping') {
      document.title = 'Box Mapping - Tambola Ticket Generator | Create Custom Layouts';
    } else {
      document.title = 'Generate Tickets - Tambola Ticket Generator | Free Online Tool';
    }
  }, [mode]);

  return (
    <div className="app" itemScope itemType="https://schema.org/WebApplication">
      <header className="app-header">
        <h1 className="app-title" itemProp="name">
          🎟️ Tambola Ticket Generator - Free Online Housie Maker
        </h1>
        <p className="app-subtitle" itemProp="description">
          Professional tambola/housie ticket creation with custom background mapping. 
          Generate unlimited tickets for kitty parties, festivals & events!
        </p>
        <meta itemProp="applicationCategory" content="Game" />
        <meta itemProp="operatingSystem" content="Any" />
      </header>

      <main role="main" className="app-main">
        {mode === 'mapping' ? (
          <BoxMappingMode onSwitchMode={() => setMode('generation')} />
        ) : (
          <TicketGenerationMode onSwitchMode={() => setMode('mapping')} />
        )}
      </main>

      <footer className="app-footer" role="contentinfo">
        <section className="how-it-works">
          <h2>How to Generate Tambola Tickets</h2>
          <p>
            <strong>Step 1:</strong> Use <mark>Mapping Mode</mark> to define box positions on your custom background image. 
            Upload your design and click to map all 54 boxes (27 per ticket).
          </p>
          <p>
            <strong>Step 2:</strong> Switch to <mark>Generation Mode</mark> to generate valid tambola tickets. 
            Create bulk tickets with one click and download as PDF or PNG!
          </p>
        </section>
        
        <section className="rules">
          <h2>Official Tambola/Housie Rules</h2>
          <ul>
            <li>✅ Each ticket: 3 rows × 9 columns (27 boxes total)</li>
            <li>✅ Each row: exactly 5 numbers, 4 blanks</li>
            <li>✅ Column number ranges: 1-9, 10-19, 20-29, 30-39, 40-49, 50-59, 60-69, 70-79, 80-90</li>
            <li>✅ Numbers sorted in ascending order within each column</li>
            <li>✅ No duplicate numbers within a ticket or across multiple tickets</li>
            <li>✅ Print-ready format for A4 paper</li>
          </ul>
        </section>

        <section className="features">
          <h2>Why Choose Our Tambola Generator?</h2>
          <div className="feature-grid">
            <article className="feature-item">
              <h3>🎨 Custom Backgrounds</h3>
              <p>Upload your own designs - perfect for themed parties, festivals, and special events</p>
            </article>
            <article className="feature-item">
              <h3>📦 Bulk Generation</h3>
              <p>Generate 100+ tickets at once. Save time for large events and kitty parties</p>
            </article>
            <article className="feature-item">
              <h3>📄 PDF & PNG Export</h3>
              <p>Download print-ready files. High-quality output for professional printing</p>
            </article>
            <article className="feature-item">
              <h3>✅ 100% Valid</h3>
              <p>Guaranteed rule-compliant tickets. No duplicates, proper number distribution</p>
            </article>
            <article className="feature-item">
              <h3>💯 Free Forever</h3>
              <p>No registration, no watermarks, no limits. Completely free to use!</p>
            </article>
            <article className="feature-item">
              <h3>🚀 Fast & Easy</h3>
              <p>Simple interface. Generate tickets in seconds, not hours</p>
            </article>
          </div>
        </section>

        <section className="keywords">
          <h3>Popular Uses:</h3>
          <p>
            <small>
              Kitty Party Games • Festival Celebrations • Diwali • Holi • Family Gatherings • 
              Fundraising Events • School Functions • Corporate Events • Community Games • 
              Birthday Parties • Wedding Entertainment • Club Activities • Housie Night • 
              Bingo Games • Indian Bingo • Traditional Games • Party Entertainment
            </small>
          </p>
        </section>

        <p className="copyright">
          &copy; 2026 Tambola Ticket Generator. All rights reserved. 
          <br />
          <small>Free online tool for generating professional tambola/housie tickets.</small>
        </p>
      </footer>
    </div>
  );
}

export default App;
