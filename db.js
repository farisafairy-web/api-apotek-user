const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'sql201.infinityfree.com',
  user: 'if0_40778870',
  password: 'c9MWcpvRyt',
  database: 'if0_40778870_apotek5'
});

db.connect(err => {
  if (err) throw err;
  console.log('Database connected');
});

module.exports = db;
