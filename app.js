require("express-async-error");
const cors = require("cors");
const axios = require("axios");
const express = require("express");

const app = express();

app.use(cors({ origin: "*" }));

app.get("/api/classify", async (req, res) => {
  const { name } = req.query;

  // 400 - missing or empty
  if (!name || name.trim() === "") {
    return res.status(400).json({
      status: "error",
      message: "Name query parameter is required",
    });
  }

  // 422 - invalid type
  if (typeof name !== "string") {
    return res.status(422).json({
      status: "error",
      message: "Name must be a string",
    });
  }

  let response;

  try {
    response = await axios.get(`https://api.genderize.io?name=${name}`);
  } catch (error) {
    return res.status(502).json({
      status: "error",
      message: "Failed to fetch data from Genderize API",
    });
  }

  const { gender, probability, count } = response.data;

  // Edge case
  if (gender === null || count === 0) {
    return res.status(422).json({
      status: "error",
      message: "No prediction available for the provided name",
    });
  }

  const sample_size = count;
  const is_confident = probability >= 0.7 && sample_size >= 100;

  const processed_at = new Date().toISOString();

  return res.status(200).json({
    status: "success",
    data: {
      name,
      gender,
      probability,
      sample_size,
      is_confident,
      processed_at,
    },
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// require("express-async-error");
// const cors = require("cors");
// const axios = require("axios");
// const express = require("express");
// const app = express();

// app.use(cors({
//     origin: "*",
// }));

// app.get("/api/classify", async (req, res) => {
//   // Validate the presence of the 'name' query parameter
//   const { name } = req.query;
// // Check if 'name' is provided and is not an empty string
//   if (!name || name.trim() === "") {
//     return res
//       .status(400)
//       .json({ status: "error", message: "Name query parameter is required" });
//   }
//   // Validate that 'name' is a string
//   if (typeof name !== "string") {
//     return res
//       .status(400)
//       .json({ status: "error", message: "Name must be a string" });
//   }
//   // Call the Genderize API to classify the gender based on the provided name

//   const respose = await axios.get(`https://api.genderize.io?name=${name}`);

//   if (respose.status !== 200) {
//     return res
//       .status(500)
//       .json({ status: "error", message: "Failed to classify gender" });
//   }

//   const { gender, probability, count } = respose.data;

//   if (gender === null || count === 0) {
//     return res.status(404).json({
//       status: "error",
//       message: "Could not determine gender for the provided name",
//     });
//   }
//   const sample_size = count;
//   // Determine if the classification is confident based on the probability and sample size
//   const is_confident = probability >= 0.7 && sample_size >= 100;
//   // Get the current timestamp in ISO format
//   const processed_at = new Date().toISOString();
//   // Return the classification result in the specified format
//   return res.status(200).json({
//     status: "success",
//     data: {
//       name,
//       gender,
//       probability,
//       sample_size,
//       is_confident,
//       processed_at,
//     },
//   });
// });
// // Define the port to listen on, using an environment variable or defaulting to 5000
// const PORT = process.env.PORT || 5000;
// // Start the server and listen on the specified port
// const start = () => {
//   app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
//   });
// };

// start();
