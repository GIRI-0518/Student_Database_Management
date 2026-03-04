// Fetch data directly from the API endpoint
async function fetchStudentsForReport() {
    try {
        const response = await fetch("http://localhost:5000/api/students");
        return await response.json();
    } catch (error) {
        console.error("Error fetching students:", error);
        alert("Failed to load data from the server.");
        return [];
    }
}

// Generate the Comprehensive Student Details PDF
async function downloadStudentReport() {
    const students = await fetchStudentsForReport();
    if (!students.length) return;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Student Details Report", 14, 20);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 27);

    const tableColumn = ["ID", "Name", "Email", "Department", "Attendance Status"];
    const tableRows = students.map((student, index) => [
        index + 1,
        student.full_name,
        student.email,
        student.course,
        student.attendance_status || 'Present'
    ]);

    doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 32,
        theme: 'grid',
        headStyles: { fillColor: [79, 70, 229] },
        alternateRowStyles: { fillColor: [248, 250, 252] },
        styles: { fontSize: 10, cellPadding: 4 }
    });

    doc.save("Student_Details_Report.pdf");
}

// Generate the Attendance specific PDF
async function downloadAttendanceReport() {
    const students = await fetchStudentsForReport();
    if (!students.length) return;

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Attendance Report", 14, 20);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 27);

    const tableColumn = ["ID", "Name", "Department", "Status"];
    const tableRows = students.map((student, index) => [
        index + 1,
        student.full_name,
        student.course,
        student.attendance_status || 'Present'
    ]);

    doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 32,
        theme: 'grid',
        headStyles: { fillColor: [79, 70, 229] }, // Brand primary color
        alternateRowStyles: { fillColor: [248, 250, 252] },
        styles: { fontSize: 10, cellPadding: 4 }
    });

    doc.save("Attendance_Report.pdf");
}
