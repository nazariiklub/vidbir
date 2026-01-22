
function validateInput(input) {
    let val = parseInt(input.value);
    if (isNaN(val) || val < -1 || val > 10) {
        input.value = 0;
    }
    saveTable(); 
    calculateScores();
}


function calculateScores() {
    const table = document.getElementById('scoreTable');
    const rows = table.getElementsByTagName('tr');
    for (let i = 1; i < rows.length; i++) {
        const cells = rows[i].getElementsByTagName('td');
        const inputs = rows[i].getElementsByTagName('input');
        let sum = 0;
        for (let j = 0; j < inputs.length; j++) {
            const score = parseInt(inputs[j].value) || 0;
            sum += score;
        }
        cells[5].innerText = sum;
    }
}


function saveTable() {
    const table = document.getElementById('scoreTable');
    const rows = table.getElementsByTagName('tr');
    const data = [];

    for (let i = 1; i < rows.length; i++) {
        const cells = rows[i].getElementsByTagName('td');
        const rowData = {
            name: cells[0].innerText,
            scores: []
        };
        for (let j = 0; j < 4; j++) { 
            const input = cells[j + 1].querySelector('input');
            rowData.scores.push(input ? input.value : "0");
        }
        data.push(rowData);
    }

    localStorage.setItem('vidbir2026', JSON.stringify(data));
}


function loadTable() {
    const data = JSON.parse(localStorage.getItem('vidbir2026'));
    if (!data) return;

    const table = document.getElementById('scoreTable');
    const rows = table.getElementsByTagName('tr');

    for (let i = 0; i < data.length; i++) {
        const rowData = data[i];
        const cells = rows[i + 1].getElementsByTagName('td');
        cells[0].innerText = rowData.name;
        for (let j = 0; j < 4; j++) {
            const input = cells[j + 1].querySelector('input');
            if (input) input.value = rowData.scores[j];
        }
    }

    calculateScores();
}


function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('Оцінка Vidbir 2026 (фінал 7 лютого 2026)', 14, 20);

    const table = document.getElementById('scoreTable');
    const data = [];
    const headers = [];

    const headerCells = table.querySelectorAll('thead tr th');
    headerCells.forEach(cell => headers.push(cell.innerText));

    const bodyRows = table.querySelectorAll('tbody tr');
    bodyRows.forEach(row => {
        const rowData = [];
        const cells = row.querySelectorAll('td');
        cells.forEach((cell, index) => {
            if (index === 5) {
                rowData.push(cell.innerText);
            } else if (index < 5) {
                const input = cell.querySelector('input');
                rowData.push(input ? input.value : cell.innerText);
            } else {
                rowData.push(cell.innerText);
            }
        });
        data.push(rowData);
    });

    doc.autoTable({
        head: [headers],
        body: data,
        startY: 30,
        theme: 'grid',
        styles: { fontSize: 10, cellPadding: 5, textColor: [0,0,0], lineColor: [0,0,0], lineWidth: 0.5 },
        headStyles: { fillColor: [74,43,43], textColor: [255,255,255], fontStyle: 'bold' },
        columnStyles: { 0: { cellWidth: 60 } },
        margin: { top: 30, left: 14, right: 14 }
    });

    doc.save('vidbir_2026_my_scores.pdf');
}


window.addEventListener('DOMContentLoaded', () => {
    loadTable();


    const inputs = document.querySelectorAll('#scoreTable input');
    inputs.forEach(input => input.addEventListener('input', () => {
        validateInput(input);
    }));


    const names = document.querySelectorAll('#scoreTable td[contenteditable="true"]');
    names.forEach(td => td.addEventListener('input', saveTable));
});

function clearTable() {
    const table = document.getElementById('scoreTable');
    const rows = table.getElementsByTagName('tr');

    for (let i = 1; i < rows.length; i++) {
        const cells = rows[i].getElementsByTagName('td');


        for (let j = 1; j <= 4; j++) {
            const input = cells[j].querySelector('input');
            if (input) input.value = 0;
        }


        cells[5].innerText = 0;
    }

    localStorage.removeItem('vidbir2026');
}
