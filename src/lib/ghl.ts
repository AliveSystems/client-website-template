// GoHighLevel API integration
// Uses GHL_API_KEY and GHL_LOCATION_ID from .env

const GHL_API_KEY = process.env.GHL_API_KEY;
const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID;
const GHL_BASE_URL = "https://rest.gohighlevel.com/v1";

interface ContactPayload {
  firstName: string;
  phone: string;
  tags?: string[];
  source?: string;
}

export async function createContact(data: ContactPayload) {
  const res = await fetch(`${GHL_BASE_URL}/contacts/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GHL_API_KEY}`,
    },
    body: JSON.stringify({ ...data, locationId: GHL_LOCATION_ID }),
  });
  if (!res.ok) throw new Error(`GHL error: ${res.status}`);
  return res.json();
}
