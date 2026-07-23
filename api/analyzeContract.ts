// api/analyzeContract.ts
export async function analyzeContract(pdfBase64: string) {
  const response = await fetch("https://your-backend.com/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pdfBase64 }),
  });

  if (!response.ok) throw new Error("Analysis request failed");

  const data = await response.json();
  return data.result;
}
