import React, { useState, useRef, useEffect } from 'react';
import TambolaGenerator from '../services/TambolaGenerator';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './TicketGenerationMode.css';

const TicketGenerationMode = ({ onSwitchMode }) => {
  const [mapping, setMapping] = useState(null);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [tickets, setTickets] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [numberOfTickets, setNumberOfTickets] = useState(1);
  const [allGeneratedTickets, setAllGeneratedTickets] = useState([]);
  const [currentTicketIndex, setCurrentTicketIndex] = useState(0);
  
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const generatorRef = useRef(new TambolaGenerator());

  const handleMappingUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const json = JSON.parse(event.target.result);
          setMapping(json);
          alert('Mapping loaded successfully!');
        } catch (error) {
          alert('Invalid JSON file!');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setBackgroundImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (backgroundImage && mapping && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        imageRef.current = img;
        canvas.width = mapping.imageWidth || img.width;
        canvas.height = mapping.imageHeight || img.height;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setImageLoaded(true);
        
        // If tickets already generated, redraw them
        if (tickets) {
          drawTickets(tickets);
        }
      };
      
      img.src = backgroundImage;
    }
  }, [backgroundImage, mapping]);

  const generateTickets = () => {
    if (!mapping) {
      alert('Please upload a mapping JSON file first!');
      return;
    }

    try {
      const generator = generatorRef.current;
      const allTickets = [];
      
      // Generate requested number of ticket pairs (each pair has 2 tickets)
      for (let i = 0; i < numberOfTickets; i++) {
        const generatedTickets = generator.generateTickets(2);
        
        // Validate tickets
        generatedTickets.forEach((ticket, index) => {
          const errors = generator.validateTicket(ticket);
          if (errors.length > 0) {
            console.error(`Set ${i + 1}, Ticket ${index + 1} validation errors:`, errors);
          }
        });
        
        allTickets.push({
          ticket1: generatedTickets[0],
          ticket2: generatedTickets[1]
        });
      }
      
      setAllGeneratedTickets(allTickets);
      setCurrentTicketIndex(0);
      setTickets(allTickets[0]);
      drawTickets(allTickets[0]);
      
      alert(`Successfully generated ${numberOfTickets} ticket set(s) (${numberOfTickets * 2} total tickets)!`);
      
    } catch (error) {
      alert('Error generating tickets: ' + error.message);
      console.error(error);
    }
  };

  const drawTickets = (ticketData) => {
    if (!canvasRef.current || !imageRef.current || !mapping) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Redraw background
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imageRef.current, 0, 0, canvas.width, canvas.height);
    
    // Draw numbers for each ticket
    ['ticket1', 'ticket2'].forEach(ticketName => {
      const grid = ticketData[ticketName];
      const boxes = mapping.tickets[ticketName];
      
      boxes.forEach((box) => {
        const number = grid[box.row][box.col];
        
        if (number !== null) {
          // Calculate optimal font size (70% of box height for better fit)
          const fontSize = Math.floor(box.h * 0.7);
          
          // Set text properties for better rendering
          ctx.fillStyle = '#000000';
          ctx.font = `bold ${fontSize}px Arial, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          
          // Enable smooth text rendering
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          
          // Calculate precise center position
          const centerX = box.x + box.w / 2;
          const centerY = box.y + box.h / 2;
          
          // Add slight shadow for better visibility (optional)
          // ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
          // ctx.shadowBlur = 2;
          // ctx.shadowOffsetX = 1;
          // ctx.shadowOffsetY = 1;
          
          // Draw the number
          ctx.fillText(number.toString(), centerX, centerY);
          
          // Reset shadow
          // ctx.shadowColor = 'transparent';
          // ctx.shadowBlur = 0;
        }
      });
    });
  };

  const downloadPNG = () => {
    if (!canvasRef.current || !tickets) {
      alert('Please generate tickets first!');
      return;
    }
    
    const canvas = canvasRef.current;
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tambola-ticket-set-${currentTicketIndex + 1}-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  const downloadAllPNG = async () => {
    if (allGeneratedTickets.length === 0) {
      alert('Please generate tickets first!');
      return;
    }

    try {
      for (let i = 0; i < allGeneratedTickets.length; i++) {
        // Draw each ticket set
        drawTickets(allGeneratedTickets[i]);
        
        // Wait a bit for canvas to render
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Download
        const canvas = canvasRef.current;
        const blob = await new Promise(resolve => canvas.toBlob(resolve));
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tambola-ticket-set-${i + 1}.png`;
        a.click();
        URL.revokeObjectURL(url);
        
        // Wait between downloads
        await new Promise(resolve => setTimeout(resolve, 300));
      }
      
      // Restore to current view
      drawTickets(allGeneratedTickets[currentTicketIndex]);
      alert(`Downloaded ${allGeneratedTickets.length} ticket set(s) successfully!`);
      
    } catch (error) {
      alert('Error downloading tickets: ' + error.message);
      console.error(error);
    }
  };

  const downloadPDF = async () => {
    if (!canvasRef.current || !tickets) {
      alert('Please generate tickets first!');
      return;
    }
    
    try {
      const canvas = canvasRef.current;
      
      // Create PDF
      const pdf = new jsPDF({
        orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      // Convert canvas to image and add to PDF
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      
      pdf.save(`tambola-ticket-set-${currentTicketIndex + 1}-${Date.now()}.pdf`);
    } catch (error) {
      alert('Error generating PDF: ' + error.message);
      console.error(error);
    }
  };

  const downloadAllPDF = async () => {
    if (allGeneratedTickets.length === 0) {
      alert('Please generate tickets first!');
      return;
    }

    try {
      const canvas = canvasRef.current;
      
      // Create PDF with first page
      const pdf = new jsPDF({
        orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      for (let i = 0; i < allGeneratedTickets.length; i++) {
        if (i > 0) {
          pdf.addPage();
        }
        
        // Draw ticket set
        drawTickets(allGeneratedTickets[i]);
        
        // Wait for canvas to render
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Add to PDF
        const imgData = canvas.toDataURL('image/png');
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      }
      
      pdf.save(`tambola-all-tickets-${Date.now()}.pdf`);
      
      // Restore to current view
      drawTickets(allGeneratedTickets[currentTicketIndex]);
      alert(`Created PDF with ${allGeneratedTickets.length} ticket set(s)!`);
      
    } catch (error) {
      alert('Error generating PDF: ' + error.message);
      console.error(error);
    }
  };

  const navigateTickets = (direction) => {
    const newIndex = currentTicketIndex + direction;
    if (newIndex >= 0 && newIndex < allGeneratedTickets.length) {
      setCurrentTicketIndex(newIndex);
      drawTickets(allGeneratedTickets[newIndex]);
    }
  };

  const viewTicketData = () => {
    if (!tickets) {
      alert('No tickets generated yet!');
      return;
    }
    
    console.log('Generated Tickets:', tickets);
    
    let output = '=== Generated Tambola Tickets ===\n\n';
    
    ['ticket1', 'ticket2'].forEach(ticketName => {
      output += `${ticketName.toUpperCase()}:\n`;
      const grid = tickets[ticketName];
      
      grid.forEach((row, rowIdx) => {
        output += `Row ${rowIdx}: `;
        row.forEach((cell, colIdx) => {
          output += cell !== null ? `${cell}`.padStart(3) : '  -';
          output += '  ';
        });
        output += '\n';
      });
      output += '\n';
    });
    
    alert(output);
  };

  return (
    <div className="generation-mode">
      <div className="card">
        <div className="header">
          <h1>🟡 Tambola Generation Mode</h1>
          <button className="btn-secondary" onClick={onSwitchMode}>
            Switch to Mapping Mode
          </button>
        </div>

        <div className="controls">
          <div className="control-row">
            <div className="control-group">
              <label>1. Upload Mapping JSON:</label>
              <input type="file" accept=".json" onChange={handleMappingUpload} />
              {mapping && <span className="success-msg">✅ Mapping loaded</span>}
            </div>

            <div className="control-group">
              <label>2. Upload Background Image:</label>
              <input type="file" accept="image/*" onChange={handleImageUpload} />
              {imageLoaded && <span className="success-msg">✅ Image loaded</span>}
            </div>

            <div className="control-group">
              <label>3. Number of Ticket Sets:</label>
              <input 
                type="number" 
                value={numberOfTickets} 
                onChange={(e) => setNumberOfTickets(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                max="100"
                placeholder="Enter number"
              />
              <small>Each set has 2 tickets. Total: {numberOfTickets * 2} tickets</small>
            </div>
          </div>

          <div className="action-buttons">
            <button 
              className="btn-primary" 
              onClick={generateTickets}
              disabled={!mapping || !imageLoaded}
            >
              🎲 Generate {numberOfTickets} Set{numberOfTickets > 1 ? 's' : ''}
            </button>
            
            <button 
              className="btn-success" 
              onClick={downloadPNG}
              disabled={!tickets}
            >
              📥 Download Current PNG
            </button>
            
            <button 
              className="btn-success" 
              onClick={downloadPDF}
              disabled={!tickets}
            >
              📄 Download Current PDF
            </button>

            <button 
              className="btn-primary" 
              onClick={downloadAllPNG}
              disabled={allGeneratedTickets.length === 0}
            >
              💾 Download All PNG ({allGeneratedTickets.length} sets)
            </button>

            <button 
              className="btn-primary" 
              onClick={downloadAllPDF}
              disabled={allGeneratedTickets.length === 0}
            >
              📚 Download All PDF (1 file)
            </button>
            
            <button 
              className="btn-secondary" 
              onClick={viewTicketData}
              disabled={!tickets}
            >
              👁️ View Data
            </button>
          </div>

          {tickets && (
            <div className="info-box">
              <h3>✅ Tickets Generated Successfully!</h3>
              <p>
                Generated {allGeneratedTickets.length} ticket set(s) ({allGeneratedTickets.length * 2} total tickets).
                {allGeneratedTickets.length > 1 && ' Use navigation buttons to preview each set.'}
              </p>
            </div>
          )}

          {allGeneratedTickets.length > 1 && (
            <div className="navigation-controls">
              <button 
                className="btn-secondary" 
                onClick={() => navigateTickets(-1)}
                disabled={currentTicketIndex === 0}
              >
                ⬅️ Previous Set
              </button>
              <span className="nav-info">
                Viewing Set {currentTicketIndex + 1} of {allGeneratedTickets.length}
              </span>
              <button 
                className="btn-secondary" 
                onClick={() => navigateTickets(1)}
                disabled={currentTicketIndex === allGeneratedTickets.length - 1}
              >
                Next Set ➡️
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="canvas-container">
        {!imageLoaded && (
          <div className="placeholder">
            <p>👆 Upload mapping JSON and background image to start</p>
          </div>
        )}
        <canvas 
          ref={canvasRef}
          style={{ display: imageLoaded ? 'block' : 'none' }}
        />
      </div>

      {tickets && (
        <div className="card">
          <h3>Ticket Preview</h3>
          <div className="ticket-grid">
            {['ticket1', 'ticket2'].map((ticketName, tIdx) => (
              <div key={ticketName} className="ticket-preview">
                <h4>{ticketName.toUpperCase()}</h4>
                <table>
                  <tbody>
                    {tickets[ticketName].map((row, rowIdx) => (
                      <tr key={rowIdx}>
                        {row.map((cell, colIdx) => (
                          <td key={colIdx} className={cell === null ? 'blank' : 'number'}>
                            {cell !== null ? cell : ''}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketGenerationMode;
