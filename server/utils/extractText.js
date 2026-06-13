const fs = require("fs");
const pdfParse = require("pdf-parse");

const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    console.log("PDF SIZE:", dataBuffer.length);

    const data = await pdfParse(dataBuffer);

    return data.text;
  } catch (error) {
  console.log("PDF Extraction Error:");
  console.log(error);
  console.log(error.message);
}
};

module.exports = extractTextFromPDF;