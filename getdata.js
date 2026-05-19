05.19 11.03
export default async (req, context) => {
  const SHEET_ID = process.env.SHEET_ID;
  const API_KEY = process.env.API_KEY;
  
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Sheet1!A1:Z1000?key=${API_KEY}`;
  
  const res = await fetch(url);
  const data = await res.json();
  
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" }
  });
}
