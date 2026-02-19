const fs = require('fs');
const path = require('path');

const DATA_PATH = process.env.VERCEL
  ? path.join('/tmp', 'store.json')
  : path.resolve(__dirname, '../data/store.json');

function readData() {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    const data = JSON.parse(raw);
    return {
      members: Array.isArray(data.members) ? data.members : [],
      expenses: Array.isArray(data.expenses) ? data.expenses : [],
    };
  } catch (err) {
    return { members: [], expenses: [] };
  }
}

function writeData(data) {
  const dir = path.dirname(DATA_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const json = JSON.stringify(
    {
      members: Array.isArray(data.members) ? data.members : [],
      expenses: Array.isArray(data.expenses) ? data.expenses : [],
    },
    null,
    2
  );
  fs.writeFileSync(DATA_PATH, json, 'utf8');
}

module.exports = { readData, writeData };
