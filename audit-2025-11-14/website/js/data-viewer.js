// Data Viewer for CSV/Excel Integration
// Options for embedding data visualization

// Option 1: CSV to HTML Table Converter
function loadCSVData(csvFile, containerId) {
    fetch(csvFile)
        .then(response => response.text())
        .then(data => {
            const table = csvToTable(data);
            document.getElementById(containerId).innerHTML = table;
        })
        .catch(error => {
            console.log('CSV loading not available in current setup');
            showDataRequestMessage(containerId);
        });
}

function csvToTable(csvData) {
    const lines = csvData.split('\n');
    let html = '<div class="csv-table-container"><table class="csv-table">';
    
    lines.forEach((line, index) => {
        if (line.trim()) {
            const cells = line.split(',');
            const tag = index === 0 ? 'th' : 'td';
            html += '<tr>';
            cells.forEach(cell => {
                html += `<${tag}>${cell.trim()}</${tag}>`;
            });
            html += '</tr>';
        }
    });
    
    html += '</table></div>';
    return html;
}

// Option 2: Google Sheets Embed Generator
function generateGoogleSheetsEmbed(spreadsheetId, sheetName) {
    const embedUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit#gid=0`;
    const viewUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/pubhtml?widget=true&headers=false`;
    
    return {
        editLink: embedUrl,
        embedCode: `<iframe src="${viewUrl}" width="100%" height="600" frameborder="0"></iframe>`,
        publicViewUrl: viewUrl
    };
}

// Option 3: Create Data Request Modal
function showDataRequestMessage(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `
            <div class="data-request-card">
                <div class="data-request-icon">
                    <i class="fas fa-table"></i>
                </div>
                <h4>Interactive Data Available</h4>
                <p>Detailed data analysis and interactive spreadsheets available upon request</p>
                <button class="data-request-btn" onclick="requestDataAccess()">
                    <i class="fas fa-envelope"></i> Request Data Access
                </button>
            </div>
        `;
    }
}

// Option 4: Excel/CSV File Viewer Instructions
function createFileViewerInstructions() {
    return `
        <div class="file-viewer-instructions">
            <h4><i class="fas fa-info-circle"></i> Data Access Options</h4>
            
            <div class="viewer-option">
                <h5><i class="fas fa-cloud"></i> Google Sheets Integration</h5>
                <p>Upload Excel files to Google Sheets for collaborative viewing and editing</p>
                <div class="steps">
                    <span class="step">1. Upload Excel file to Google Drive</span>
                    <span class="step">2. Open with Google Sheets</span>
                    <span class="step">3. Share with appropriate permissions</span>
                    <span class="step">4. Embed public link in dashboard</span>
                </div>
            </div>
            
            <div class="viewer-option">
                <h5><i class="fas fa-download"></i> Download & View Locally</h5>
                <p>Download Excel/CSV files for local analysis and manipulation</p>
                <a href="../09-raw-data/original-files/" class="download-btn">
                    <i class="fas fa-folder-open"></i> Access Data Files
                </a>
            </div>
            
            <div class="viewer-option">
                <h5><i class="fas fa-chart-bar"></i> Live Dashboard Request</h5>
                <p>Request customized data dashboards for specific metrics</p>
                <button class="dashboard-request-btn" onclick="requestCustomDashboard()">
                    <i class="fas fa-tachometer-alt"></i> Request Live Dashboard
                </button>
            </div>
        </div>
    `;
}

// Contact functions for data requests
function requestDataAccess() {
    const subject = 'Data Access Request - HotTubStore Audit';
    const body = `Hi OHS Global team,

I would like to request access to the detailed data analysis for the HotTubStore.ca audit.

Specifically interested in:
- [ ] Keyword research spreadsheets
- [ ] Technical issues breakdown
- [ ] Performance metrics data
- [ ] Content audit details

Please provide access or additional information.

Thanks!`;
    
    const mailto = `mailto:contact@ohs.global?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailto);
}

function requestCustomDashboard() {
    const subject = 'Custom Dashboard Request - HotTubStore Audit';
    const body = `Hi OHS Global team,

I would like to request a custom live dashboard for the HotTubStore.ca audit data.

Please include:
- [ ] Real-time traffic monitoring
- [ ] Technical issue tracking
- [ ] Performance score monitoring
- [ ] Keyword ranking updates
- [ ] Implementation progress tracking

Let me know what's possible and any associated costs.

Thanks!`;
    
    const mailto = `mailto:contact@ohs.global?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailto);
}

// Initialize data viewers on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add data viewer instructions to appropriate sections
    const dataContainers = document.querySelectorAll('.data-placeholder');
    dataContainers.forEach(container => {
        container.innerHTML = createFileViewerInstructions();
    });
});