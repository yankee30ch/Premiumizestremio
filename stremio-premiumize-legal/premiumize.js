const axios = require("axios");

// NOTE: This module interacts **only** with Premiumize Cloud files
// for which you own streaming rights. It does NOT handle torrents/magnets.

async function listFolder({ apiKey, folderId }) {
  const url = "https://www.premiumize.me/api/folder/list";
  const params = { customer_id: apiKey, id: folderId };
  const { data } = await axios.get(url, { params, timeout: 10000 });
  if (!data || data.status !== "success") return [];
  const items = data.content || [];
  // Flatten subfolders one level deep (optional)
  const files = [];
  for (const it of items) {
    if (it.type === "file") files.push(it);
  }
  return files;
}

async function getFileLink({ apiKey, id }) {
  const url = "https://www.premiumize.me/api/item/details";
  const params = { customer_id: apiKey, id };
  const { data } = await axios.get(url, { params, timeout: 10000 });
  if (!data || data.status !== "success") return null;
  // Some responses include a direct link or streamable location
  return data.location || data.stream_link || null;
}

module.exports = { listFolder, getFileLink };
