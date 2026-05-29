import * as XLSX from 'xlsx';

export const exportToExcel = (data, fileName = "transactions") => {
    if (!data || data.length === 0) {
        alert("No data to export!");
        return;
    }

    try {
        // 1. Créer le classeur (workbook)
        const workbook = XLSX.utils.book_new();
        
        // 2. Convertir les données JSON en feuille (worksheet)
        const worksheet = XLSX.utils.json_to_sheet(data);
        
        // 3. Ajouter la feuille au classeur
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');

        // 4. Générer le fichier Excel et déclencher le téléchargement
        XLSX.writeFile(workbook, `${fileName}.xlsx`);
        
    } catch (error) {
        console.error("Export error: ", error);
        alert("Error exporting data. Please try again.");
    }
};
