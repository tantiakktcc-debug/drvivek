const fs = require('fs');
const path = require('path');

// The HTML to be added
const quickNavHTML = `
    <!-- Quick Navigation -->
    <div id="quick-navigation-placeholder"></div>
    <script>
        // Load quick navigation
        fetch('../_includes/quick-navigation.html')
            .then(response => response.text())
            .then(html => {
                document.getElementById('quick-navigation-placeholder').outerHTML = html;
            });
    </script>
`;

// Function to update a single HTML file
function updateFile(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Check if quick navigation is already added
        if (content.includes('quick-navigation-placeholder')) {
            console.log(`Skipping ${filePath} - already has quick navigation`);
            return;
        }
        
        // Insert before the closing body tag
        const updatedContent = content.replace('</body>', `${quickNavHTML}</body>`);
        
        // Write the updated content back to the file
        fs.writeFileSync(filePath, updatedContent, 'utf8');
        console.log(`Updated ${filePath}`);
    } catch (error) {
        console.error(`Error updating ${filePath}:`, error.message);
    }
}

// Get all HTML files in the pages directory
const pagesDir = path.join(__dirname, 'pages');
const files = fs.readdirSync(pagesDir).filter(file => file.endsWith('.html'));

// Update each file
files.forEach(file => {
    const filePath = path.join(pagesDir, file);
    updateFile(filePath);
});

console.log('Quick navigation has been added to all pages.');
