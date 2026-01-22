/**
 * TambolaGenerator - Pure JavaScript module for generating valid Tambola tickets
 * 
 * Rules:
 * - Each ticket: 3 rows × 9 columns
 * - Each row: exactly 5 numbers, 4 blanks
 * - Column ranges: 0→[1-9], 1→[10-19], ..., 8→[80-90]
 * - Numbers sorted ascending within each column
 * - No duplicates within ticket or across tickets in same session
 */

class TambolaGenerator {
  constructor() {
    this.usedNumbers = new Set(); // Global pool to track used numbers across tickets
  }

  /**
   * Reset the used numbers pool (for new generation session)
   */
  reset() {
    this.usedNumbers.clear();
  }

  /**
   * Get the number range for a specific column
   */
  getColumnRange(col) {
    if (col === 0) return [1, 9];
    if (col === 8) return [80, 90];
    return [col * 10, col * 10 + 9];
  }

  /**
   * Generate blank positions for a ticket
   * Ensures: 4 blanks per row, each column has at least 1 number across all rows
   */
  generateBlankPositions() {
    const blanks = Array(3).fill(null).map(() => []);
    const columnUsage = Array(9).fill(0); // Track numbers per column

    // For each row, select 4 random columns for blanks
    for (let row = 0; row < 3; row++) {
      const columns = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      const blankCols = [];

      // Randomly select 4 columns for blanks
      while (blankCols.length < 4) {
        const idx = Math.floor(Math.random() * columns.length);
        const col = columns[idx];
        
        // Check if this column can afford to have a blank here
        // (must have at least 1 number across all 3 rows)
        const currentUsage = columnUsage[col];
        const remainingRows = 3 - row - 1;
        
        if (currentUsage + remainingRows > 0) {
          blankCols.push(col);
          columns.splice(idx, 1);
        } else {
          // This column needs a number here
          columns.splice(idx, 1);
        }
      }

      blanks[row] = blankCols;

      // Update column usage
      for (let col = 0; col < 9; col++) {
        if (!blankCols.includes(col)) {
          columnUsage[col]++;
        }
      }
    }

    return blanks;
  }

  /**
   * Get available numbers from a specific column range
   */
  getAvailableNumbers(col) {
    const [min, max] = this.getColumnRange(col);
    const available = [];
    
    for (let num = min; num <= max; num++) {
      if (!this.usedNumbers.has(num)) {
        available.push(num);
      }
    }
    
    return available;
  }

  /**
   * Generate a single ticket
   */
  generateTicket() {
    const grid = Array(3).fill(null).map(() => Array(9).fill(null));
    const blanks = this.generateBlankPositions();
    
    // For each column, generate and assign numbers
    for (let col = 0; col < 9; col++) {
      // Count how many numbers needed in this column
      const numbersNeeded = blanks.reduce((count, rowBlanks) => {
        return count + (rowBlanks.includes(col) ? 0 : 1);
      }, 0);

      if (numbersNeeded === 0) continue;

      // Get available numbers for this column
      const available = this.getAvailableNumbers(col);
      
      if (available.length < numbersNeeded) {
        throw new Error(`Not enough numbers in column ${col}. Need ${numbersNeeded}, have ${available.length}`);
      }

      // Randomly select required numbers
      const selectedNumbers = [];
      const availableCopy = [...available];
      
      for (let i = 0; i < numbersNeeded; i++) {
        const idx = Math.floor(Math.random() * availableCopy.length);
        selectedNumbers.push(availableCopy[idx]);
        availableCopy.splice(idx, 1);
      }

      // Sort numbers ascending
      selectedNumbers.sort((a, b) => a - b);

      // Mark numbers as used
      selectedNumbers.forEach(num => this.usedNumbers.add(num));

      // Assign numbers to non-blank cells (top to bottom)
      let numIdx = 0;
      for (let row = 0; row < 3; row++) {
        if (!blanks[row].includes(col)) {
          grid[row][col] = selectedNumbers[numIdx++];
        }
      }
    }

    return grid;
  }

  /**
   * Generate multiple tickets
   */
  generateTickets(count = 2) {
    this.reset();
    const tickets = [];
    
    for (let i = 0; i < count; i++) {
      try {
        const ticket = this.generateTicket();
        tickets.push(ticket);
      } catch (error) {
        console.error(`Error generating ticket ${i + 1}:`, error);
        throw error;
      }
    }
    
    return tickets;
  }

  /**
   * Validate a generated ticket
   */
  validateTicket(grid) {
    const errors = [];

    // Check dimensions
    if (grid.length !== 3 || grid.some(row => row.length !== 9)) {
      errors.push('Invalid dimensions');
      return errors;
    }

    // Check each row has exactly 5 numbers
    for (let row = 0; row < 3; row++) {
      const numbers = grid[row].filter(cell => cell !== null);
      if (numbers.length !== 5) {
        errors.push(`Row ${row} has ${numbers.length} numbers, expected 5`);
      }
    }

    // Check column ranges and sorting
    for (let col = 0; col < 9; col++) {
      const [min, max] = this.getColumnRange(col);
      const columnNumbers = [];
      
      for (let row = 0; row < 3; row++) {
        const num = grid[row][col];
        if (num !== null) {
          if (num < min || num > max) {
            errors.push(`Number ${num} in column ${col} out of range [${min}, ${max}]`);
          }
          columnNumbers.push(num);
        }
      }

      // Check if sorted
      for (let i = 1; i < columnNumbers.length; i++) {
        if (columnNumbers[i] <= columnNumbers[i - 1]) {
          errors.push(`Column ${col} not sorted: ${columnNumbers}`);
        }
      }
    }

    // Check for duplicates
    const allNumbers = grid.flat().filter(n => n !== null);
    const uniqueNumbers = new Set(allNumbers);
    if (allNumbers.length !== uniqueNumbers.size) {
      errors.push('Duplicate numbers found in ticket');
    }

    return errors;
  }
}

export default TambolaGenerator;
