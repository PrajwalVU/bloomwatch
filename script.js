// ////////////////////////////////////////////////
// BloomWatch Console Version (Node.js compatible)
// ////////////////////////////////////////////////

function generateSampleNDVIData(status) {
    const baseData = [];
    const now = new Date();

    for (let i = 11; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        let ndviValue;

        switch(status) {
            case "no-bloom": ndviValue = 0.3 + Math.random() * 0.1; break;
            case "starting": ndviValue = i <= 2 ? 0.5 + Math.random() * 0.15 : 0.3 + Math.random() * 0.1; break;
            case "peak": 
                if (i <= 1) ndviValue = 0.7 + Math.random() * 0.1;
                else if (i <= 3) ndviValue = 0.6 + Math.random() * 0.1;
                else ndviValue = 0.4 + Math.random() * 0.1;
                break;
            case "past-bloom": ndviValue = (i >= 3 && i <= 5) ? 0.7 + Math.random() * 0.1 : 0.5 + Math.random() * 0.1; break;
        }

        baseData.push({
            date: date.toISOString().split('T')[0],
            ndvi: parseFloat(ndviValue.toFixed(3))
        });
    }

    return baseData;
}

const sampleSites = [
    { id: 1, name: "Washington D.C. - Cherry Blossoms", lat: 38.8895, lng: -77.0353, bloomStatus: "starting", currentNDVI: 0.65, baselineNDVI: 0.45, description: "Famous cherry blossom trees around the Tidal Basin. Peak bloom typically occurs in late March to early April.", ndviData: generateSampleNDVIData("starting") },
    { id: 2, name: "Netherlands - Tulip Fields", lat: 52.2755, lng: 4.6425, bloomStatus: "peak", currentNDVI: 0.78, baselineNDVI: 0.52, description: "Vibrant tulip fields in the flower strip region. Peak season is mid-April to early May.", ndviData: generateSampleNDVIData("peak") },
    { id: 3, name: "California - Poppy Reserve", lat: 34.7256, lng: -118.3654, bloomStatus: "no-bloom", currentNDVI: 0.38, baselineNDVI: 0.35, description: "Antelope Valley California Poppy Reserve. Bloom depends on winter rainfall patterns.", ndviData: generateSampleNDVIData("no-bloom") },
    { id: 4, name: "Japan - Ashikaga Flower Park", lat: 36.3158, lng: 139.5267, bloomStatus: "past-bloom", currentNDVI: 0.58, baselineNDVI: 0.72, description: "Famous wisteria gardens. Peak wisteria bloom typically occurs in late April to mid-May.", ndviData: generateSampleNDVIData("past-bloom") },
    { id: 5, name: "India - Valley of Flowers", lat: 30.7333, lng: 79.6333, bloomStatus: "starting", currentNDVI: 0.62, baselineNDVI: 0.48, description: "UNESCO World Heritage site with diverse alpine flowers. Bloom season is June to September.", ndviData: generateSampleNDVIData("starting") }
];

function getStatusText(status) {
    return {
        'no-bloom': 'No Bloom',
        'starting': 'Bloom Starting',
        'peak': 'Peak Bloom',
        'past-bloom': 'Past Bloom'
    }[status] || status;
}

function getStatusClass(status) {
    return {
        'no-bloom': 'RED',
        'starting': 'YELLOW',
        'peak': 'GREEN',
        'past-bloom': 'GRAY'
    }[status] || 'BLUE';
}

function showSiteDetails(site) {
    const statusText = getStatusText(site.bloomStatus);
    const statusClass = getStatusClass(site.bloomStatus);
    const change = ((site.currentNDVI - site.baselineNDVI) / site.baselineNDVI * 100).toFixed(1);
    const changeIndicator = change >= 0 ? '⬆' : '⬇';
    const changeClass = change >= 0 ? 'Positive' : 'Negative';

    console.log("\n-----------------------------------------");
    console.log(📍 Site: ${site.name});
    console.log(Status: ${statusText} (${statusClass}));
    console.log(Description: ${site.description});
    console.log(Current NDVI: ${site.currentNDVI});
    console.log(Baseline NDVI: ${site.baselineNDVI});
    console.log(NDVI Change: ${changeIndicator} ${change}% (${changeClass}));
    console.log("NDVI History (12 Months):");
    site.ndviData.forEach(d => {
        const month = new Date(d.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        console.log(` - ${month}: ${d.ndvi}`);
    });
    console.log("-----------------------------------------\n");
}

function initializeApp() {
    console.log("=== BloomWatch Console App ===\n");
    console.log("Available Bloom Sites:");
    sampleSites.forEach(site => {
        console.log(- ID: ${site.id} | ${site.name} (${getStatusText(site.bloomStatus)}));
    });

    // Automatically show first site
    console.log("\nShowing default site (first in list):");
    showSiteDetails(sampleSites[0]);

    // Optional: allow user input via readline (if desired)
    // For now, just simulate viewing site by ID
    console.log("To view a specific site, call: viewSiteById(ID)\n");
}

// Exportable in Node REPL or browser console
function viewSiteById(id) {
    const site = sampleSites.find(s => s.id === id);
    if (site) {
        showSiteDetails(site);
    } else {
        console.log(❌ Site with ID ${id} not found.);
    }
}

// Run it
initializeApp();

// Uncomment this line to auto-show a specific site by ID (e.g., ID 3)
// viewSiteById(3);