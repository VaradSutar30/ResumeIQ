import { PDFParse } from "pdf-parse";

export async function extractPdfText(file) {
  try {
    if (!file) {
      throw new Error("No PDF file provided.");
    }

    // Convert File → ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();

    // Convert ArrayBuffer → Uint8Array
    const uint8Array = new Uint8Array(arrayBuffer);

    console.log(
      "PDF received:",
      file.name,
      file.type,
      file.size
    );

    // Create PDF parser
    const parser = new PDFParse({
      data: uint8Array,
    });

    // Extract text
    const result = await parser.getText();

    // Destroy parser resources
    await parser.destroy();

    const text = result?.text?.trim() || "";

    console.log(
      "Extracted PDF text length:",
      text.length
    );

    if (!text) {
      throw new Error(
        "Could not extract text from this PDF. The PDF may be scanned or image-based."
      );
    }

    return text;
  } catch (error) {
    console.error("PDF EXTRACTION ERROR:", error);

    throw new Error(
      `PDF text extraction failed: ${
        error?.message || "Unknown PDF error"
      }`
    );
  }
}