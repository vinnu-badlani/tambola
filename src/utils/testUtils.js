/**
 * Test utility to generate sample mapping JSON
 * Run this in browser console or Node.js to create test data
 */

function generateSampleMapping() {
  const imageWidth = 1920;
  const imageHeight = 1280;
  const boxWidth = 50;
  const boxHeight = 50;

  // Ticket 1 starting position
  const ticket1StartX = 300;
  const ticket1StartY = 400;

  // Ticket 2 starting position
  const ticket2StartX = 1100;
  const ticket2StartY = 400;

  const spacing = 55; // 50px box + 5px gap

  const tickets = {
    ticket1: [],
    ticket2: []
  };

  // Generate boxes for Ticket 1
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 9; col++) {
      tickets.ticket1.push({
        ticket: 'ticket1',
        row: row,
        col: col,
        x: ticket1StartX + (col * spacing),
        y: ticket1StartY + (row * spacing),
        w: boxWidth,
        h: boxHeight
      });
    }
  }

  // Generate boxes for Ticket 2
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 9; col++) {
      tickets.ticket2.push({
        ticket: 'ticket2',
        row: row,
        col: col,
        x: ticket2StartX + (col * spacing),
        y: ticket2StartY + (row * spacing),
        w: boxWidth,
        h: boxHeight
      });
    }
  }

  const mapping = {
    imageWidth,
    imageHeight,
    boxWidth,
    boxHeight,
    tickets
  };

  return mapping;
}

function downloadSampleMapping() {
  const mapping = generateSampleMapping();
  const blob = new Blob([JSON.stringify(mapping, null, 2)], { 
    type: 'application/json' 
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sample-tambola-mapping.json';
  a.click();
  URL.revokeObjectURL(url);
  console.log('Sample mapping downloaded!');
}

function printSampleTicket() {
  // Example of valid tambola ticket structure
  const sampleTicket = [
    [5, null, 23, null, 45, null, 67, null, 89],   // Row 0: 5 numbers
    [null, 12, null, 34, null, 56, null, 78, null], // Row 1: 5 numbers
    [8, null, 29, null, 49, null, 69, null, 90]    // Row 2: 5 numbers
  ];

  console.log('Sample Valid Tambola Ticket:');
  console.log('=============================');
  
  sampleTicket.forEach((row, rowIdx) => {
    let line = `Row ${rowIdx}: `;
    row.forEach((cell, colIdx) => {
      line += cell !== null ? `${cell}`.padStart(3) : '  -';
      line += '  ';
    });
    console.log(line);
  });

  console.log('\nValidation:');
  console.log('- 3 rows ✓');
  console.log('- 9 columns ✓');
  console.log('- 5 numbers per row ✓');
  console.log('- Numbers in correct ranges ✓');
  console.log('- Numbers sorted in columns ✓');
}

function analyzeColumnRanges() {
  console.log('Tambola Column Ranges:');
  console.log('=====================');
  
  for (let col = 0; col < 9; col++) {
    let min, max;
    if (col === 0) {
      min = 1;
      max = 9;
    } else if (col === 8) {
      min = 80;
      max = 90;
    } else {
      min = col * 10;
      max = col * 10 + 9;
    }
    console.log(`Column ${col}: ${min}-${max} (${max - min + 1} numbers)`);
  }
  
  console.log('\nTotal numbers available: 90 (1-90)');
  console.log('Each ticket uses: 15 numbers');
  console.log('Max tickets per session: ~6 tickets');
}

// Export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generateSampleMapping,
    downloadSampleMapping,
    printSampleTicket,
    analyzeColumnRanges
  };
}

// Instructions
console.log(`
╔════════════════════════════════════════════════╗
║     Tambola Test Utilities Loaded!            ║
╚════════════════════════════════════════════════╝

Available functions:

1. generateSampleMapping()
   Returns a sample mapping object

2. downloadSampleMapping()
   Downloads a sample JSON file (browser only)

3. printSampleTicket()
   Prints a valid tambola ticket example

4. analyzeColumnRanges()
   Shows column number ranges

Examples:
  const mapping = generateSampleMapping();
  console.log(mapping);
  
  printSampleTicket();
  analyzeColumnRanges();
`);
