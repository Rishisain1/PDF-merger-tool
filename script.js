const input = document.getElementById("pdfInput");
const fileList = document.getElementById("fileList");

input.addEventListener("change", () => {
    fileList.innerHTML = "";

    const arr=Array.from(input.files)
    arr.forEach((file, index) => {
        const li = document.createElement("li");
        li.textContent = file.name;
        fileList.appendChild(li);
    });
});

const mergeBtn = document.getElementById("mergeBtn");

mergeBtn.addEventListener("click", async () => {
    const files = input.files;

    if (files.length < 2) {
        alert("Select at least 2 PDFs");
        return;
    }
// PDFLib ia act as a global object because we use cdn link to import the module 
    const { PDFDocument } = PDFLib;

    // PDFDocument is a class in PDFLib
    const mergedPdf = await PDFDocument.create();

    for (let file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        
        const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        pages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfFile = await mergedPdf.save();

    // Download
    const blob = new Blob([mergedPdfFile], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "merged.pdf";
    a.click();
});