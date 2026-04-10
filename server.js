import config from './src/config/config.js';
import app from './app.js';

process.on('unhandledRejection', (err) => {
    console.error('❌ Unhandled rejection:', err.message);
});

app.listen(config.port, (req, res) => {
    console.log(`Server running on port ${config.port}`);
});

process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught exception:', err.message);
    process.exit(1);
});
