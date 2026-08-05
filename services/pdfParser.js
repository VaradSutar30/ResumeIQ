import { extractText } from "unpdf";

export async function extractPdfText(file) {
  const arrayBuffer = await file.arrayBuffer();

  const uint8Array = new Uint8Array(arrayBuffer);

  const result = await extractText(uint8Array);

  return result.text;
}