const https = require('https');
const apiKey = 'AIzaSyDMGNZco6slgje-BBpW9lpT1gC7wqNiFO4';

https.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`, (resp) => {
  let data = '';

  resp.on('data', (chunk) => {
    data += chunk;
  });

  resp.on('end', () => {
    const json = JSON.parse(data);
    if (json.models) {
      json.models.forEach(m => console.log(m.name));
    } else {
      console.log(json);
    }
  });

}).on("error", (err) => {
  console.log("Error: " + err.message);
});
