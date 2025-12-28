const api = async (url, details) => {
  try {
    const res = await fetch(url, details);

    console.log("Status:", res.status);

    const data = await res.json();
    console.log("Response Data:", data);
    return data;
  } catch (err) {
    console.error("API call failed:", err.message);
  }
};

export default api;
