export async function generatePDF(elementId: string, fileName: string): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Invoice element not found');
  }

  try {
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      throw new Error('Could not open print window. Please allow popups for this site.');
    }

    // Clone the invoice element
    const clonedElement = element.cloneNode(true) as HTMLElement;

    // Get all stylesheets from the parent document
    const styles = Array.from(document.styleSheets)
      .map(styleSheet => {
        try {
          return Array.from(styleSheet.cssRules)
            .map(rule => rule.cssText)
            .join('\n');
        } catch (e) {
          // Handle CORS issues with external stylesheets
          return '';
        }
      })
      .join('\n');

    // Create the print document
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>${fileName}</title>
          <style>
            ${styles}
            
            @media print {
              body {
                margin: 0;
                padding: 20px;
                background: white;
              }
              
              @page {
                size: A4;
                margin: 0;
              }
              
              * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                color-adjust: exact !important;
              }
            }
            
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
              margin: 0;
              padding: 20px;
              background: white;
            }
          </style>
        </head>
        <body>
          ${clonedElement.outerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();

    // Wait for content to load
    await new Promise(resolve => {
      if (printWindow.document.readyState === 'complete') {
        resolve(true);
      } else {
        printWindow.addEventListener('load', () => resolve(true));
      }
    });

    // Small delay to ensure rendering is complete
    await new Promise(resolve => setTimeout(resolve, 250));

    // Trigger print dialog
    printWindow.focus();
    printWindow.print();

    // Close the window after printing (user can cancel)
    setTimeout(() => {
      printWindow.close();
    }, 100);

  } catch (error) {
    console.error('PDF generation error:', error);
    throw new Error('Failed to generate PDF. Please try again.');
  }
}
