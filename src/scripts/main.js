'use strict';

// write your code here

const table = document.querySelector('table');

const rows = table.rows;

for (let i = 0; i < rows.length; i++) {
  const row = rows[i];

  // Clone the second cell
  const clonedCell = row.cells[1].cloneNode(true);

  // Insert it before the last cell
  row.insertBefore(clonedCell, row.cells[row.cells.length - 1]);
}
