import process from "node:process";

const allowedServices = new Set([
  "Cinematic AI Ads",
  "UGC Ads",
  "Web & Landing Page Design with SEO",
  "Graphic Design",
  "Branding",
]);
const validString = (value, min, max) =>
  typeof value === "string" &&
  value.trim().length >= min &&
  value.length <= max;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!req.headers["content-type"]?.includes("application/json"))
    return res.status(415).json({ error: "Send a JSON project brief." });
  if (req.headers["sec-fetch-site"] === "cross-site")
    return res.status(403).json({ error: "Please submit from our website." });
  let data;
  try {
    data = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Invalid request." });
  }
  if (!data || typeof data !== "object" || Array.isArray(data))
    return res.status(400).json({ error: "Invalid project brief." });
  if (data.website)
    return res.status(400).json({ error: "Unable to accept this inquiry." });
  if (
    !validString(data.name, 1, 100) ||
    !validString(data.email, 3, 254) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
    /[\r\n]/.test(data.name) ||
    !validString(data.message, 20, 5000) ||
    !Array.isArray(data.services) ||
    data.services.length < 1 ||
    data.services.length > 5 ||
    data.services.some((service) => !allowedServices.has(service)) ||
    (data.company && !validString(data.company, 0, 150)) ||
    (data.budget && !validString(data.budget, 0, 100))
  ) {
    return res.status(400).json({
      error:
        "Please provide valid contact details, at least one service and a project description of 20–5,000 characters.",
    });
  }
  const { RESEND_API_KEY, CRESGROW_FROM_EMAIL, CRESGROW_TO_EMAIL } =
    process.env;
  if (!RESEND_API_KEY || !CRESGROW_FROM_EMAIL || !CRESGROW_TO_EMAIL)
    return res.status(503).json({
      error: "Online delivery is not configured. Please use the email option.",
    });
  const text = `Name: ${data.name.trim()}\nEmail: ${data.email}\nCompany: ${data.company || "Not provided"}\nServices: ${[...new Set(data.services)].join(", ")}\nBudget: ${data.budget || "To be discussed"}\n\n${data.message.trim()}`;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CRESGROW_FROM_EMAIL,
        to: [CRESGROW_TO_EMAIL],
        reply_to: data.email,
        subject: `Project inquiry from ${data.name.trim()}`,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok)
      return res.status(502).json({
        error:
          "Email delivery is temporarily unavailable. Please use the email option.",
      });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({
      error:
        "Email delivery is temporarily unavailable. Please use the email option.",
    });
  }
}
