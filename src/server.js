const express = require('express');
const path = require('node:path');

const app = express();
const PORT = 1008;

app.use(express.static(`${__dirname}/../dist`));

app.get('/{*spaPath}', (req, res, next) => {
    if (req.path === '/api' || req.path.startsWith('/api/') || path.extname(req.path) || !req.accepts('html')) {
        return next();
    }

    res.sendFile('index.html', { root: `${__dirname}/../dist/` });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${process.env.PORT || PORT}`);
});
