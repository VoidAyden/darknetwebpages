const express = require('express');
const axios = require('axios');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 8080;

let darknetInfo = [];
const DATA_FILE = 'darknet_data.json';

// Function to fetch darknet info from a public source
async function fetchDarknetInfo() {
    // Example: Replace this with a real public API or scraping logic
    try {
        const res = await axios.get('https://darknetlive.com/api/posts'); // Example API
        darknetInfo = res.data;
        fs.writeFileSync(DATA_FILE, JSON.stringify(darknetInfo));
    } catch (error) {
        console.error('Error fetching darknet info:', error.message);
    }
}

// Load existing data if available
if (fs.existsSync(DATA_FILE)) {
    darknetInfo = JSON.parse(fs.readFileSync(DATA_FILE));
}

// Fetch info at server start and every 24 hours
fetchDarknetInfo();
setInterval(fetchDarknetInfo, 1000 * 60 * 60 * 24);

app.use(express.static('public'));

app.get('/api/darknet', (req, res) => {
    res.json(darknetInfo);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});