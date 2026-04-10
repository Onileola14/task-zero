
# 📌 Gender Classification API

A simple backend API that classifies a given name by gender using the Genderize API, then processes the response based on defined rules.

---

## 🚀 Features

* Accepts a `name` query parameter
* Fetches data from Genderize API
* Processes and transforms the response
* Returns structured JSON output
* Handles edge cases and errors properly
* Fast response time (<500ms excluding external API)
* CORS enabled for public access

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* Axios
* CORS
* Express-async-error

---

## 📡 Endpoint

### `GET /api/classify`

#### ✅ Query Parameters

| Parameter | Type   | Required | Description      |
| --------- | ------ | -------- | ---------------- |
| name      | string | Yes      | Name to classify |

---

## 📥 Example Request

```bash
GET /api/classify?name=John
```

---

## 📤 Example Success Response

```json
{
  "status": "success",
  "data": {
    "name": "John",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-10T12:00:00Z"
  }
}
```

---

## ⚙️ Processing Logic

* Extract:

  * `gender`
  * `probability`
  * `count` → renamed to `sample_size`

* Compute:

  * `is_confident` =
    `true` if:

    * `probability >= 0.7`
    * AND `sample_size >= 100`

* Add:

  * `processed_at` (UTC, ISO 8601 format)

---

## ⚠️ Error Handling

All errors follow this format:

```json
{
  "status": "error",
  "message": "Error message"
}
```

### 🔴 Possible Errors

| Status Code | Scenario                |
| ----------- | ----------------------- |
| 400         | Missing or empty `name` |
| 422         | Invalid `name` type     |
| 422         | No prediction available |
| 500         | Internal server error   |
| 502         | External API failure    |

---

## ❗ Edge Cases

If Genderize returns:

* `gender: null`
* OR `count: 0`

Response:

```json
{
  "status": "error",
  "message": "No prediction available for the provided name"
}
```

---

## 🌐 CORS

CORS is enabled for all origins:

```
Access-Control-Allow-Origin: *
```

---

## 🧪 Running Locally

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
node app.js
```

Server runs on:

```
http://localhost:3000
```

---

## 📈 Performance

* Optimized for quick responses
* Handles multiple requests efficiently
* External API latency excluded from response time requirement

---

 Available at your primary URL -- https://task-zero-1.onrender.com/api/classify?name=john
==> 

## ✨ Author

**Salami Tunde Onileola**
Backend Developer (Node.js)

---

## 📄 License

This project is open-source and available for educational and assessment purposes.

---

