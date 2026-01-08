const express = require('express');
const app = express();
const cors = require('cors');

// Enable CORS so that your API is remotely testable by fCC
app.use(cors({ optionsSuccessStatus: 200 }));

// Root endpoint: return current time
app.get("/api/", (req, res) => {
  const now = new Date();
  res.json({
    unix: now.getTime(),
    utc: now.toUTCString()
  });
});

// Parameterized endpoint
app.get("/api/:date", (req, res) => {
  const dateParam = req.params.date;
  let date;

  // 1. Check if the param is a Unix timestamp (all numbers)
  // We multiply by 1 to convert the string to a number
  if (/^\d+$/.test(dateParam)) {
    date = new Date(parseInt(dateParam));
  } else {
    // 2. Otherwise, treat it as a date string
    date = new Date(dateParam);
  }

  // 3. Check for "Invalid Date"
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // 4. Return valid JSON
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Listen for requests
const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});