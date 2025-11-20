# Data Integration Guide - CSV/Excel Viewing Options

## 📊 **Current Data Files Available:**

### **Excel Files (Original Source)**
- `Copy of hottubstore_sem_keywords.xlsx` - 474 keywords across 13 categories
- `HTS- SITE AUDIT CONTENT.xlsx` - Content audit template and blog performance
- `Copy of sitemaps_all Wellness Shop URL Mapping (Q2 2025).xlsx` - URL mapping analysis
- `hottubstore.ca_mega_export_20251113.xlsx` - Complete site data export

### **CSV Files (Converted)**
- Keyword research files by category (14 files)
- Technical issues breakdown (`hottubstore.ca_issues_20251114.csv`)
- Content audit data (2 files)
- URL mapping analysis (4 files)

---

## 🔗 **Integration Options for Client Viewing:**

### **Option 1: Google Sheets Integration** ⭐ **(RECOMMENDED)**

**Steps:**
1. **Upload to Google Drive**
   ```
   1. Go to drive.google.com
   2. Upload Excel files to Google Drive
   3. Right-click → "Open with Google Sheets"
   4. File → Share → Get shareable link
   5. Set permissions (View/Edit as needed)
   ```

2. **Embed in Dashboard**
   ```html
   <iframe src="https://docs.google.com/spreadsheets/d/[SHEET_ID]/pubhtml?widget=true&headers=false" 
           width="100%" height="600" frameborder="0">
   </iframe>
   ```

3. **Benefits:**
   - Real-time collaborative editing
   - Comments and suggestions
   - Easy sharing with team members
   - No software requirements for clients
   - Automatic saving and version control

**Example Implementation:**
```javascript
// Add this to specific sections where you want embedded sheets
const keywordSheetId = 'YOUR_GOOGLE_SHEETS_ID_HERE';
const keywordEmbedUrl = `https://docs.google.com/spreadsheets/d/${keywordSheetId}/pubhtml?widget=true&headers=false`;

document.getElementById('keyword-data').innerHTML = `
    <iframe src="${keywordEmbedUrl}" width="100%" height="600" frameborder="0"></iframe>
`;
```

---

### **Option 2: CSV Table Viewer** 

**Implementation:**
```javascript
// Load and display CSV data as HTML tables
function loadKeywordData() {
    fetch('../09-raw-data/csv-exports/Copy_of_hottubstore_sem_keywords_Summary.csv')
        .then(response => response.text())
        .then(data => {
            const tableHTML = csvToTable(data);
            document.getElementById('keyword-summary').innerHTML = tableHTML;
        });
}
```

**Limitations:**
- Requires local file access (works only with local server)
- No editing capabilities
- Static data only

---

### **Option 3: Third-Party Embed Services**

**Airtable Integration:**
1. Import Excel/CSV to Airtable
2. Create public view
3. Embed using Airtable's embed code

**Microsoft 365 Integration:**
1. Upload to OneDrive/SharePoint
2. Share with view permissions
3. Embed Excel Online viewer

---

### **Option 4: Data Request System** ⭐ **(CURRENT IMPLEMENTATION)**

**Features:**
- Professional "Request Data Access" buttons
- Email templates for specific data requests
- Contact information for live dashboard requests
- Instructions for Google Sheets setup

**Benefits:**
- Maintains data security and control
- Professional client experience
- Allows for customized data presentation
- Enables ongoing client relationship

---

## 🛠️ **Implementation Guide:**

### **For Google Sheets Integration:**

1. **Prepare Sheets:**
   ```bash
   # Upload these files to Google Drive:
   - Copy of hottubstore_sem_keywords.xlsx
   - HTS- SITE AUDIT CONTENT.xlsx
   - hottubstore.ca_mega_export_20251113.xlsx
   ```

2. **Get Embed Links:**
   ```
   Open each sheet → File → Share → Publish to web
   Select "Embed" tab
   Copy the iframe code
   ```

3. **Add to Dashboard:**
   ```html
   <!-- Replace data-access divs with embedded sheets -->
   <div class="data-embed">
       <h3>Keyword Research Data</h3>
       <iframe src="[YOUR_SHEETS_EMBED_URL]" 
               width="100%" height="600" frameborder="0">
       </iframe>
   </div>
   ```

### **For Professional Data Request System (Current):**

**Advantages:**
- Maintains professional agency relationship
- Allows for custom data presentation
- Keeps sensitive data secure
- Enables ongoing support and consultation

**Current Implementation:**
- Request buttons with pre-written email templates
- Contact information for OHS Global
- Instructions for accessing different data types
- Professional styling and clear expectations

---

## 📋 **Recommendations:**

### **For Executive/Client Presentations:**
**Use Current System** - Professional data request approach
- Maintains agency value proposition
- Allows for customized data delivery
- Keeps control over sensitive information

### **For Internal Team Use:**
**Google Sheets Integration** - Full data access
- Upload all Excel files to Google Sheets
- Share with internal team members
- Use for ongoing data analysis and updates

### **For Technical Implementation:**
**Direct File Access** - Original files
- Keep Excel/CSV files in organized structure
- Use for detailed technical analysis
- Reference for implementation teams

---

## 🚀 **Next Steps:**

1. **Decide on Integration Level:**
   - Client presentation (current request system)
   - Internal collaboration (Google Sheets)
   - Technical implementation (direct files)

2. **If Using Google Sheets:**
   - Upload Excel files to Google Drive
   - Create shareable links with appropriate permissions
   - Update dashboard with embed codes

3. **If Keeping Current System:**
   - Dashboard is ready for client presentation
   - Data available upon request through professional channels
   - Maintains agency service value

**Current system is professional and appropriate for client-facing presentations while keeping detailed data available through proper channels.**