const puppeteer = require('puppeteer');
const path = require('path');

async function generatePDF() {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    // Load the HTML file
    const htmlPath = path.resolve(__dirname, 'nicol-day-edict.html');
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
    
    // Generate PDF with custom settings
    await page.pdf({
        path: 'Nicol-Day-Edict.pdf',
        format: 'Letter',
        printBackground: true,
        margin: {
            top: '0.5in',
            right: '0.5in',
            bottom: '0.5in',
            left: '0.5in'
        }
    });
    
    console.log('PDF generated successfully: Nicol-Day-Edict.pdf');
    
    await browser.close();
}

generatePDF().catch(console.error);