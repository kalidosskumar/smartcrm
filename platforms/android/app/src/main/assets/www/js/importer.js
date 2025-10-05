// www/js/importer.js

const Importer = {
    
    COLUMN_MAP: {
        'Name': 'Name',
        'Phone': 'Phone',
        'Activation': 'ActivationDate', // Excel Column Header -> Firestore Field Name
        'LastContactDate': 'LastContactDate' 
    },

    selectExcelFile: function() {
        if (!window.cordova || !window.fileChooser) {
            alert('File Chooser plugin is not ready.');
            return;
        }
        
        window.fileChooser.open(uri => {
            window.FilePath.resolveNativePath(uri, path => {
                this.readExcelFile(path);
            }, e => console.error("Could not resolve file path:", e));
        }, error => {
            console.error('File selection canceled or failed:', error);
        });
    },

    readExcelFile: function(filePath) {
        window.resolveLocalFileSystemURL(filePath, fileEntry => {
            fileEntry.file(file => {
                const reader = new FileReader();
                reader.onload = e => {
                    try {
                        // 1. Parse Excel data using SheetJS (XLSX)
                        const data = new Uint8Array(e.target.result);
                        const workbook = XLSX.read(data, { type: 'array' });
                        const sheetName = workbook.SheetNames[0];
                        const json = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
                        
                        this.processExcelData(json);
                    } catch (error) {
                        alert('Error parsing Excel file: ' + error.message);
                        console.error('Parsing Error:', error);
                    }
                };
                reader.onerror = e => alert('Error reading file: ' + e.target.error.code);
                reader.readAsArrayBuffer(file);
            });
        }, e => alert('Error finding file entry: ' + e.code));
    },

    processExcelData: function(data) {
        if (data.length === 0) {
            alert("No data found in the spreadsheet.");
            return;
        }

        data.forEach(async (row, index) => {
            const customerData = {};
            
            customerData[this.COLUMN_MAP.Name] = row['Name'] || `Imported Customer ${index + 1}`;
            customerData[this.COLUMN_MAP.Phone] = row['Phone'] ? String(row['Phone']) : '';
            
            // Format Dates
            customerData[this.COLUMN_MAP.Activation] = row['Activation'] ? new Date(row['Activation']) : new Date();
            customerData[this.COLUMN_MAP.LastContactDate] = row['LastContactDate'] ? new Date(row['LastContactDate']) : new Date();

            await CustomerManager.saveCustomer(customerData); 
        });

        alert('Excel import complete. Data synced to Firestore.');
        app.switchView('dashboard');
    }
};

window.Importer = Importer;