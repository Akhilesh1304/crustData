const fetch = require('node-fetch');
const fs = require('fs');

const url = "https://api.crustdata.com/screener/person/search";

const payload = {
  filters: [
    {
      filter_type: "YEARS_OF_EXPERIENCE",
      type: "in",
      value: ["3 to 5 years"]
    }
  ],
  page: 1
};

const headers = {
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_API_KEY"
};

fetch(url, {
  method: "POST",
  headers: headers,
  body: JSON.stringify(payload)
})
  .then(response => {
    if (!response.ok) throw new Error(`Error: ${response.status}`);
    return response.json();
  })
  .then(data => {
    fs.writeFileSync('profiles.json', JSON.stringify(data.profiles, null, 2));
    console.log("Profiles saved to profiles.json");
  })
  .catch(error => console.error(error));
