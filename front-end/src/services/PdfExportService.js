// src/services/PdfExportService.js
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default class PdfExportService {
    /**
     * Generates and downloads a styled PDF from a datatable
     * @param {Array<Object>} data - The data table as an array of objects
     * @param {Array<string>} omitColumns - Keys to omit from export
     * @param {Array<{ key: string, label: string }>} headerNames - Column definitions with keys and labels
     * @param {string} fileName - The output file name
     */
    static exportToPdf(data, omitColumns = [], headerNames = [], fileName = "table.pdf", title = "") {
        if (!Array.isArray(data) || data.length === 0) {
            console.warn("No data provided for PDF export.");
            return;
        }

        // Filter headers using omitColumns
        const filteredHeaders = headerNames.filter(h => !omitColumns.includes(h.key));

        // Build rows
        const rows = data.map(row =>
            filteredHeaders.map(col => row[col.key])
        );

        // Create a new PDF document
        const doc = new jsPDF();
        //doc.setAutoPageBreak(true, 10);  // Auto page break if the content goes beyond one page
        //doc.setPa("A4");  // Set the page size to A4 (210mm x 297mm)

        // Add title or any introductory text (optional)
        doc.setFontSize(18);
        if(title.length > 0){
            doc.text(title, 14, 15);
        }


        // Add table to the document with styles
        autoTable(doc, {
            head: [filteredHeaders.map(col => col.label)], // Column headers
            body: rows,  // Data rows
            startY: 30,  // Start position for the table (below the title)
            styles: {
                fontSize: 10,
            },
            headStyles: {
                fillColor: [41, 128, 185], // Blue header background
                textColor: 255,  // White text
                fontStyle: 'bold',
            },
            alternateRowStyles: {
                fillColor: [245, 245, 245], // Light gray for alternate rows
            },
            theme: 'striped',  // Striped rows
            didDrawPage: (data) => {
                // Custom header to repeat on each page
                doc.setFontSize(10);
                doc.text("Page " + doc.internal.getNumberOfPages(), doc.internal.pageSize.width - 30, doc.internal.pageSize.height - 10);
            },
            margin: { top: 30, bottom: 20, left: 14, right: 14 },  // Margin settings
        });

        // Save the document as a PDF
        doc.save(fileName);
    }
}
