require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const DKG = require('dkg.js');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Initialize DKG client
const dkgOptions = {
    endpoint: process.env.DKG_ENDPOINT || 'http://localhost:8900',
    port: process.env.DKG_PORT || 8900,
    blockchain: {
        name: process.env.BLOCKCHAIN_NAME || 'otp:20430',
        publicKey: process.env.PUBLIC_KEY || '',
        privateKey: process.env.PRIVATE_KEY || ''
    }
};

let dkg;

// Initialize DKG connection
async function initializeDKG() {
    try {
        dkg = new DKG(dkgOptions);
        console.log('DKG client initialized successfully');
    } catch (error) {
        console.error('Error initializing DKG client:', error);
    }
}

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'landing.html'));
});

app.get('/app', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'app.html'));
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

app.post('/api/add-item', async (req, res) => {
    try {
        const { item } = req.body;

        if (!item) {
            return res.status(400).json({ error: 'Item is required' });
        }

        if (!dkg) {
            return res.status(500).json({ error: 'DKG client not initialized. Please configure your credentials.' });
        }

        // Create asset in OriginTrail DKG
        const asset = {
            '@context': 'https://schema.org',
            '@type': 'Thing',
            name: item,
            description: `Item added via web app: ${item}`,
            timestamp: new Date().toISOString()
        };

        console.log('Creating asset:', asset);

        // Publish the asset to DKG
        const result = await dkg.asset.create(asset, {
            epochsNum: 2
        });

        console.log('Asset created successfully:', result);

        res.json({
            success: true,
            message: 'Item added to OriginTrail DKG',
            data: {
                UAI: result.UAI,
                item: item,
                timestamp: asset.timestamp
            }
        });

    } catch (error) {
        console.error('Error adding item to DKG:', error);
        res.status(500).json({
            error: 'Failed to add item to DKG',
            message: error.message
        });
    }
});

app.get('/api/config-status', (req, res) => {
    const configured = !!(process.env.PUBLIC_KEY && process.env.PRIVATE_KEY);
    res.json({
        configured: configured,
        endpoint: dkgOptions.endpoint,
        blockchain: dkgOptions.blockchain.name
    });
});

// Start server
app.listen(PORT, async () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Initializing DKG client...');
    await initializeDKG();
});
