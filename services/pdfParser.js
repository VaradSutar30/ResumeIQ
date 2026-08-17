import { PDFParse } from "pdf-parse";

export async function extractPdfText(file) {
  try {
    if (!file) {
      throw new Error("No PDF file provided.");
    }

    console.log("PDF received:", file.name, file.size);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const parser = new PDFParse({
      data: buffer,
    });

    const result = await parser.getText();

    await parser.destroy();

    const text = result?.text || "";

    console.log("Extracted PDF text length:", text.length);

    if (!text.trim()) {
      throw new Error(
        "Could not extract text from this PDF. Please upload a text-based PDF."
      );
    }

    return text;
  } catch (error) {
    console.error("PDF EXTRACTION ERROR:", error);

    throw new Error(
      `PDF text extraction failed: ${
        error?.message || "Unknown PDF extraction error"
      }`
    );
  }
}