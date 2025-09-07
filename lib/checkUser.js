// Client-side function to ensure user exists in DB via API
export async function ensureUserInDbClient() {
  const axios = (await import("axios")).default;
  try {
    const res = await axios.get("/api/ensure-user-in-db");
    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || error.message);
  }
}
