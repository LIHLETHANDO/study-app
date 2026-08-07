// Extracts plain text from an uploaded file so it can be summarized,
// embedded, and quizzed on. Swap in real parsers per file type as needed:
//   .pdf  -> pdf-parse
//   .docx -> mammoth
//   .csv  -> papaparse / csv-parse
//   .txt/.md -> read directly

export async function extractText(file) {
  const { mimetype, buffer, originalname } = file;

  if (mimetype === "text/plain" || originalname.endsWith(".md")) {
    return buffer.toString("utf-8");
  }

  if (mimetype === "application/pdf") {
    // TODO: const pdfParse = (await import("pdf-parse")).default;
    // const { text } = await pdfParse(buffer);
    // return text;
    throw new Error("PDF extraction not yet implemented — install pdf-parse");
  }

  if (mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    // TODO: const mammoth = await import("mammoth");
    // const { value } = await mammoth.extractRawText({ buffer });
    // return value;
    throw new Error("DOCX extraction not yet implemented — install mammoth");
  }

  if (mimetype === "text/csv") {
    return buffer.toString("utf-8");
  }

  throw new Error(`Unsupported file type: ${mimetype}`);
}
