// api/analyzeContract.ts
export async function analyzeContract(pdfBase64: string) {
  const response = await fetch("http://172.20.10.3:3000/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pdfBase64 }),
  });

  if (!response.ok) throw new Error("Analysis request failed");

  const data = await response.json();
  return data.result;
}
