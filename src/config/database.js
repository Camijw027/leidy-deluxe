const fs = require('fs/promises');
const path = require('path');

const dataDirectory = path.resolve(__dirname, '..', '..', 'data');
const databaseFilePath =
  process.env.DB_FILE_PATH || path.join(dataDirectory, 'database.json');

async function connectDatabase() {
  await fs.mkdir(dataDirectory, { recursive: true });

  try {
    await fs.access(databaseFilePath);
  } catch (_error) {
    const initialState = {
      clientas: [],
      metadata: {
        initializedAt: new Date().toISOString(),
      },
    };

    await fs.writeFile(databaseFilePath, JSON.stringify(initialState, null, 2));
  }

  console.log(`Base de datos local lista en: ${databaseFilePath}`);
  return { filePath: databaseFilePath };
}

module.exports = { connectDatabase, databaseFilePath };
