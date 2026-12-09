export async function sendContactMessage(fields, fetchRequest = fetch) {
  const response = await fetchRequest("https://formsubmit.co/ajax/park11871247@gmail.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...fields, _template: "table", _captcha: "false" }),
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok || (result.success !== true && result.success !== "true")) {
    throw new Error("The contact service did not accept the message.");
  }
}
