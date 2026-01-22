import React, { useState, useRef, useEffect } from 'react';
import './BoxMappingMode.css';

const BoxMappingMode = ({ onSwitchMode }) => {
  const [image, setImage] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [boxes, setBoxes] = useState([]);
  const [boxWidth, setBoxWidth] = useState(50);
  const [boxHeight, setBoxHeight] = useState(50);
  const [currentTicket, setCurrentTicket] = useState('ticket1');
  const [currentRow, setCurrentRow] = useState(0);
  const [currentCol, setCurrentCol] = useState(0);
  const [canvasSize, setCanvasSize] = useState({ width: 1200, height: 800 });
  
  // Grid mapping mode
  const [mappingMode, setMappingMode] = useState('single'); // 'single' or 'grid'
  const [gridRows, setGridRows] = useState(3);
  const [gridCols, setGridCols] = useState(9);
  const [gridSpacingX, setGridSpacingX] = useState(0);
  const [gridSpacingY, setGridSpacingY] = useState(0);
  
  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  // Load and draw image on canvas
  useEffect(() => {
    if (image && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        imageRef.current = img;
        canvas.width = img.width;
        canvas.height = img.height;
        setCanvasSize({ width: img.width, height: img.height });
        ctx.drawImage(img, 0, 0);
        setImageLoaded(true);
        redrawCanvas();
      };
      
      img.src = image;
    }
  }, [image]);

  // Redraw canvas with boxes
  useEffect(() => {
    if (imageLoaded) {
      redrawCanvas();
    }
  }, [boxes, imageLoaded]);

  const redrawCanvas = () => {
    if (!canvasRef.current || !imageRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Clear and redraw image
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imageRef.current, 0, 0);
    
    // Draw all boxes
    boxes.forEach((box, index) => {
      const color = box.ticket === 'ticket1' ? 'rgba(0, 255, 0, 0.3)' : 'rgba(0, 150, 255, 0.3)';
      const borderColor = box.ticket === 'ticket1' ? '#00ff00' : '#0096ff';
      
      ctx.fillStyle = color;
      ctx.fillRect(box.x, box.y, box.w, box.h);
      
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2;
      ctx.strokeRect(box.x, box.y, box.w, box.h);
      
      // Draw box number
      ctx.fillStyle = '#000';
      ctx.font = 'bold 12px Arial';
      ctx.fillText(`${index + 1}`, box.x + 5, box.y + 15);
      
      // Draw row/col info
      ctx.font = '10px Arial';
      ctx.fillText(`R${box.row}C${box.col}`, box.x + 5, box.y + box.h - 5);
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
        setBoxes([]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCanvasClick = (e) => {
    if (!imageLoaded) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    if (mappingMode === 'single') {
      // Single box mode - original behavior
      const boxX = Math.round(x - boxWidth / 2);
      const boxY = Math.round(y - boxHeight / 2);
      
      const newBox = {
        ticket: currentTicket,
        row: currentRow,
        col: currentCol,
        x: boxX,
        y: boxY,
        w: boxWidth,
        h: boxHeight
      };
      
      setBoxes([...boxes, newBox]);
      
      // Auto-increment column, then row
      if (currentCol < 8) {
        setCurrentCol(currentCol + 1);
      } else if (currentRow < 2) {
        setCurrentCol(0);
        setCurrentRow(currentRow + 1);
      } else {
        // Reset to ticket2 if we're done with ticket1
        if (currentTicket === 'ticket1') {
          setCurrentTicket('ticket2');
          setCurrentRow(0);
          setCurrentCol(0);
        }
      }
    } else {
      // Grid mode - create multiple boxes at once
      const startX = Math.round(x);
      const startY = Math.round(y);
      
      const newBoxes = [];
      
      for (let row = 0; row < gridRows; row++) {
        for (let col = 0; col < gridCols; col++) {
          const boxX = startX + col * (boxWidth + gridSpacingX);
          const boxY = startY + row * (boxHeight + gridSpacingY);
          
          newBoxes.push({
            ticket: currentTicket,
            row: row,
            col: col,
            x: boxX,
            y: boxY,
            w: boxWidth,
            h: boxHeight
          });
        }
      }
      
      setBoxes([...boxes, ...newBoxes]);
      
      // After creating a grid, auto-switch to next ticket
      if (currentTicket === 'ticket1' && gridRows === 3 && gridCols === 9) {
        setCurrentTicket('ticket2');
        alert('Ticket 1 mapped! Click to map Ticket 2 (or switch to single mode for adjustments)');
      } else if (currentTicket === 'ticket2' && gridRows === 3 && gridCols === 9) {
        alert('Both tickets mapped! You can now export the mapping.');
      }
    }
  };

  const handleUndo = () => {
    if (boxes.length === 0) return;
    
    const lastBox = boxes[boxes.length - 1];
    setBoxes(boxes.slice(0, -1));
    
    // Restore the last position
    setCurrentTicket(lastBox.ticket);
    setCurrentRow(lastBox.row);
    setCurrentCol(lastBox.col);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all boxes?')) {
      setBoxes([]);
      setCurrentTicket('ticket1');
      setCurrentRow(0);
      setCurrentCol(0);
    }
  };

  const exportMapping = () => {
    if (boxes.length !== 54) {
      alert(`Please map all 54 boxes (27 per ticket). Current: ${boxes.length}`);
      return;
    }
    
    const ticket1Boxes = boxes.filter(b => b.ticket === 'ticket1');
    const ticket2Boxes = boxes.filter(b => b.ticket === 'ticket2');
    
    if (ticket1Boxes.length !== 27 || ticket2Boxes.length !== 27) {
      alert('Each ticket must have exactly 27 boxes!');
      return;
    }
    
    const mapping = {
      imageWidth: canvasSize.width,
      imageHeight: canvasSize.height,
      boxWidth,
      boxHeight,
      tickets: {
        ticket1: ticket1Boxes,
        ticket2: ticket2Boxes
      }
    };
    
    // Download JSON
    const blob = new Blob([JSON.stringify(mapping, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tambola-mapping.json';
    a.click();
    URL.revokeObjectURL(url);
    
    alert('Mapping exported successfully! You can now switch to Generation Mode.');
  };

  const ticket1Count = boxes.filter(b => b.ticket === 'ticket1').length;
  const ticket2Count = boxes.filter(b => b.ticket === 'ticket2').length;

  return (
    <div className="mapping-mode">
      <div className="card">
        <div className="header">
          <h1>🟢 Box Mapping Mode (Admin)</h1>
          <button className="btn-secondary" onClick={onSwitchMode}>
            Switch to Generation Mode
          </button>
        </div>

        <div className="controls">
          <div className="control-group">
            <label>Upload Background Image:</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
          </div>

          <div className="control-row">
            <div className="control-group">
              <label>Box Width:</label>
              <input 
                type="number" 
                value={boxWidth} 
                onChange={(e) => setBoxWidth(Number(e.target.value))}
                min="10"
                max="200"
              />
            </div>

            <div className="control-group">
              <label>Box Height:</label>
              <input 
                type="number" 
                value={boxHeight} 
                onChange={(e) => setBoxHeight(Number(e.target.value))}
                min="10"
                max="200"
              />
            </div>
          </div>

          <div className="control-row">
            <div className="control-group">
              <label>Mapping Mode:</label>
              <select value={mappingMode} onChange={(e) => setMappingMode(e.target.value)}>
                <option value="single">Single Box (click one by one)</option>
                <option value="grid">Grid Mode (map multiple boxes)</option>
              </select>
            </div>
          </div>

          {mappingMode === 'grid' && (
            <div className="grid-config">
              <h3>📐 Grid Configuration</h3>
              <div className="control-row">
                <div className="control-group">
                  <label>Grid Rows:</label>
                  <input 
                    type="number" 
                    value={gridRows} 
                    onChange={(e) => setGridRows(Number(e.target.value))}
                    min="1"
                    max="10"
                  />
                </div>

                <div className="control-group">
                  <label>Grid Columns:</label>
                  <input 
                    type="number" 
                    value={gridCols} 
                    onChange={(e) => setGridCols(Number(e.target.value))}
                    min="1"
                    max="15"
                  />
                </div>
              </div>

              <div className="control-row">
                <div className="control-group">
                  <label>Horizontal Spacing:</label>
                  <input 
                    type="number" 
                    value={gridSpacingX} 
                    onChange={(e) => setGridSpacingX(Number(e.target.value))}
                    min="0"
                    max="50"
                  />
                  <small>Gap between columns</small>
                </div>

                <div className="control-group">
                  <label>Vertical Spacing:</label>
                  <input 
                    type="number" 
                    value={gridSpacingY} 
                    onChange={(e) => setGridSpacingY(Number(e.target.value))}
                    min="0"
                    max="50"
                  />
                  <small>Gap between rows</small>
                </div>
              </div>

              <div className="grid-info">
                <strong>Grid Preview:</strong> {gridRows} rows × {gridCols} columns = {gridRows * gridCols} boxes
                <br />
                <em>Click on the image where you want the TOP-LEFT corner of the grid to start.</em>
              </div>
            </div>
          )}

          <div className="control-row">
            <div className="control-group">
              <label>Current Ticket:</label>
              <select value={currentTicket} onChange={(e) => setCurrentTicket(e.target.value)}>
                <option value="ticket1">Ticket 1</option>
                <option value="ticket2">Ticket 2</option>
              </select>
            </div>

            {mappingMode === 'single' && (
              <>
                <div className="control-group">
                  <label>Row:</label>
                  <input 
                    type="number" 
                    value={currentRow} 
                    onChange={(e) => setCurrentRow(Number(e.target.value))}
                    min="0"
                    max="2"
                  />
                </div>

                <div className="control-group">
                  <label>Column:</label>
                  <input 
                    type="number" 
                    value={currentCol} 
                    onChange={(e) => setCurrentCol(Number(e.target.value))}
                    min="0"
                    max="8"
                  />
                </div>
              </>
            )}
          </div>

          <div className="action-buttons">
            <button className="btn-warning" onClick={handleUndo} disabled={boxes.length === 0}>
              ⬅️ Undo Last Box
            </button>
            <button className="btn-danger" onClick={handleReset} disabled={boxes.length === 0}>
              🔄 Reset All
            </button>
            <button className="btn-success" onClick={exportMapping} disabled={boxes.length !== 54}>
              💾 Export Mapping (54/54)
            </button>
          </div>

          <div className="status">
            <div className="status-item">
              <span className="ticket1-label">Ticket 1:</span> {ticket1Count}/27 boxes
            </div>
            <div className="status-item">
              <span className="ticket2-label">Ticket 2:</span> {ticket2Count}/27 boxes
            </div>
            <div className="status-item">
              <strong>Total:</strong> {boxes.length}/54 boxes
            </div>
          </div>
        </div>
      </div>

      <div className="canvas-container">
        {!imageLoaded && (
          <div className="placeholder">
            <p>👆 Upload a background image to start mapping</p>
          </div>
        )}
        <canvas 
          ref={canvasRef} 
          onClick={handleCanvasClick}
          style={{ display: imageLoaded ? 'block' : 'none' }}
        />
      </div>

      {boxes.length > 0 && (
        <div className="card">
          <h3>Mapped Boxes ({boxes.length})</h3>
          <div className="box-list">
            {boxes.map((box, index) => (
              <div key={index} className="box-item">
                <span className={box.ticket === 'ticket1' ? 'ticket1-label' : 'ticket2-label'}>
                  #{index + 1}
                </span>
                {box.ticket} - Row {box.row}, Col {box.col} - 
                ({box.x}, {box.y}) - {box.w}×{box.h}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BoxMappingMode;
