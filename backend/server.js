const { app, ensureDatabase } = require('./app');

const port = process.env.PORT || 5000;

ensureDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`API server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  });
