const express = require('express');
const cors = require('cors');
const path = require('path');
const monumentsData = require('./data/data.js');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// DÉSACTIVER le directory listing
app.disable('x-powered-by'); // Optionnel: cache que c'est Express

// Si tu veux servir ton frontend Vue.js :
// app.use(express.static(path.join(__dirname, 'public')));

// Variable pour suivre l'index courant
let currentIndex = 0;

// Helper function pour formater la réponse
const formatResponse = (index) => {
    return {
        currentIndex: index,
        item: monumentsData[index],
        totalItems: monumentsData.length
    };
};

// TES ROUTES API (gardes les mêmes)
app.get('/item', (req, res) => {
    res.json(formatResponse(currentIndex));
});

app.get('/item/next', (req, res) => {
    currentIndex = (currentIndex + 1) % monumentsData.length;
    res.json(formatResponse(currentIndex));
});

app.get('/item/prev', (req, res) => {
    currentIndex = (currentIndex - 1 + monumentsData.length) % monumentsData.length;
    res.json(formatResponse(currentIndex));
});

app.get('/item/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    if (isNaN(id) || id < 0 || id >= monumentsData.length) {
        return res.status(400).json({
            error: `Index invalide. Doit être entre 0 et ${monumentsData.length - 1}`
        });
    }
    
    currentIndex = id;
    res.json(formatResponse(id));
});

// Page d'accueil simple (pas de directory listing)
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>French Monuments API</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                a { color: #007bff; text-decoration: none; }
                a:hover { text-decoration: underline; }
                .container { max-width: 800px; margin: 0 auto; }
                .endpoint { background: #f8f9fa; padding: 15px; margin: 10px 0; border-radius: 5px; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🏛️ French Monuments Backend API</h1>
                <p>API endpoints disponibles :</p>
                
                <div class="endpoint">
                    <h3><a href="/item" target="_blank">GET /item</a></h3>
                    <p>Récupère l'élément courant</p>
                </div>
                
                <div class="endpoint">
                    <h3><a href="/item/next" target="_blank">GET /item/next</a></h3>
                    <p>Passe à l'élément suivant</p>
                </div>
                
                <div class="endpoint">
                    <h3><a href="/item/prev" target="_blank">GET /item/prev</a></h3>
                    <p>Passe à l'élément précédent</p>
                </div>
                
                <div class="endpoint">
                    <h3>GET /item/:id</h3>
                    <p>Récupère un élément par index (ex: <a href="/item/0" target="_blank">/item/0</a>)</p>
                </div>
                
                <p><strong>Note :</strong> Cette API est conçue pour être utilisée avec le frontend French Monuments Explorer.</p>
            </div>
        </body>
        </html>
    `);
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`✅ Serveur backend sécurisé sur http://localhost:${PORT}`);
});