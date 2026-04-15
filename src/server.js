const { createApp } = require('./app');
const { connectDatabase } = require('./config/database');

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  try {
    await connectDatabase();
    const app = createApp();
    app.listen(port, () => {
      console.log(`Backend escuchando en http://localhost:${port}`);
    });
  } catch (error) {
    console.error('No fue posible iniciar el backend:', error.message);
    process.exit(1);
  }
}

module.exports = { startServer };
