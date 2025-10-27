const raw = window.__CONFIG__?.API_BASE || '';
if (!raw) throw new Error('API_BASE is missing in config.js');

const base = raw.replace(/\/+$/, '');

const API_URL = `${base.startsWith('http') ? base : `https://${base}`}/api/trader`;

const handleResponse = (response) => {
  return response.json();
}

export const getData = () => {
  return fetch(API_URL, {
    method: "GET",
  })
    .then(handleResponse)
    .then(data => {
        return data;
    })
    .catch(error => {
      console.error("Error fetching data:", error);
      return 0;
    });
};