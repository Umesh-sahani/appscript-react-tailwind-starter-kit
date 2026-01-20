/* backend/Code.js */

// 1. Serve the React App
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index.html')
    .setTitle('Team Task Tracker')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// 2. Database Connection (The Active Sheet)
function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  // Ensure we have a sheet named 'Tasks'
  let sheet = ss.getSheetByName('Tasks');
  if (!sheet) {
    sheet = ss.insertSheet('Tasks');
    // Add Headers if new
    sheet.appendRow(['ID', 'Task', 'Status', 'CreatedAt']);
  }
  return sheet;
}

// --- CRUD API ---

// READ: Get all tasks
function getTasks() {
  const sheet = getSheet();
  const data = sheet.getDataRange().getValues();
  const headers = data.shift(); // Remove headers

  // Convert array of arrays to array of objects
  return data.map(row => ({
    id: row[0],
    title: row[1],
    status: row[2],
    createdAt: row[3]
  }));
}

// CREATE: Add a new task
function addTask(taskData) {
  const sheet = getSheet();
  const id = Utilities.getUuid(); // Unique ID
  const date = new Date().toISOString();

  sheet.appendRow([id, taskData.title, 'Pending', date]);
  return { id, title: taskData.title, status: 'Pending', createdAt: date };
}

// UPDATE: Change status
function updateTaskStatus(id, newStatus) {
  const sheet = getSheet();
  const data = sheet.getDataRange().getValues();

  // Find row by ID (skip header, so index + 1 matches row number)
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      // Row index is i+1 because sheet rows are 1-based
      sheet.getRange(i + 1, 3).setValue(newStatus);
      return true;
    }
  }
  return false;
}

// DELETE: Remove a task
function deleteTask(id) {
  const sheet = getSheet();
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.deleteRow(i + 1);
      return true;
    }
  }
  return false;
}
