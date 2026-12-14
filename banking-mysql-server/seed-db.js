
// THIS WAS A TEST SEEDING JAVASCRIPT FILE WE CAN RUN WITH NODE, BUT IT'S NOT NECESSARY HERE. 4/14/2025.


const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('banking.db');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY,
    date TEXT,
    vendor TEXT,
    amount REAL
  )`);

  const insert = `
    INSERT INTO transactions (date, vendor, amount) VALUES
    ('2025-04-01', 'TEST TRANSACTION I', -50.00),
    ('2025-04-03', 'TEST TRANSACTION II', -100.00),
    ('2025-04-05', 'TEST TRANSACTION III', 150.00)
  `;

  db.run(insert, (err) => {
    if (err) {
      console.error('Seeding failed:', err.message);
    } else {
      console.log('Database seeded successfully.');
    }
    db.close();
  });
});
