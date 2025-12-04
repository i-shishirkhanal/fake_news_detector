# Fake News Detection Tool

## 1. Project Overview

Build a full-stack Fake News Detection System consisting of:

* A **multi-page frontend** (Web App + optional Browser Extension UI)
* A **backend API service**
* Integration with **Gemini API** for content analysis

Users can paste a news URL or text. The system extracts the article, analyzes it, and presents a detailed verification report.

---

## 2. Objectives

* Provide an end-to-end fake-news verification workflow.
* Deliver clean, modern UI/UX with multiple pages.
* Use a secure backend to protect the Gemini API key.
* Enable browser-extension compatibility.

---

## 3. System Architecture Overview

```
/project-root
    /frontend
        /public
        /src
            /pages
                Home.jsx
                Analysis.jsx
                History.jsx
                About.jsx
                Error.jsx
            /components
                Navbar.jsx
                Footer.jsx
                AnalysisResultCard.jsx
                URLInputBox.jsx
                LoadingSpinner.jsx
            /services
                apiClient.js
            /styles
                *.css
    /backend
        /src
            /controllers
            /routes
            /services
                geminiService.js
                urlExtractor.js
            /middlewares
            /models   (optional if storing history)
        /config
        /tests
    /docs
    README.md
```

---

## 4. Functional Requirements

### 4.1 Frontend Functional Requirements

#### Pages

**1. Home Page**
* Simple explanation of the tool.
* URL/Text input box.
* “Analyze” button.

**2. Analysis Page**
* Shows progress: loading spinner, extraction steps.
* Displays final results:
  * Authenticity status (Fake / Real / Uncertain)
  * Confidence Score
  * Key Indicators
  * Extracted article preview
  * Citations/Evidence
* Button: “Re-check” or “Try another link.”

**3. History Page**
*(Optional, requires backend database)*
* Shows list of previously analyzed URLs.
* Includes timestamps and results.
* Clickable entries to re-open past reports.

**4. About Page**
* Explains how the tool works.
* API credits (Gemini).
* Terms and disclaimers.

**5. Error Page**
* For invalid URLs, failed extraction, API failures.

### 4.2 Backend Functional Requirements

#### API Endpoints

| METHOD | ENDPOINT            | DESCRIPTION                                            |
| ------ | ------------------- | ------------------------------------------------------ |
| POST   | `/api/analyze-url`  | Accepts a URL → extracts article → analyzes via Gemini |
| POST   | `/api/analyze-text` | Accepts raw text for analysis                          |
| GET    | `/api/history`      | Returns stored analysis results (optional)             |
| GET    | `/api/history/:id`  | Returns details of a specific analysis                 |

### 4.3 Backend Processing Steps

**1. URL Validation**
* Verify that URL is reachable and well-formatted.

**2. Content Extraction**
* Read page content.
* Extract:
  * Title
  * Body text
  * Publisher info
  * Metadata (publish date, author)

**3. Cleaning**
* Remove ads, navigation text, irrelevant script-generated content.

**4. Gemini API Integration**
* Prepare structured payload with text.
* Call Gemini API using a secure server-side key.
* Parse:
  * Fake-News Probability
  * Summary
  * Indicators (sensational language, bias, contradictions)

**5. Aggregation**
Combine API output with internal checks:
* Domain credibility classification
* Text-based linguistic analysis
* Historical reputation list

**6. Response Formatting**
Return JSON:
```json
{
  "status": "fake | real | uncertain",
  "score": 72,
  "summary": "…",
  "evidence": [...],
  "article": {
      "title": "...",
      "text": "...",
      "publisher": "...",
      "published_at": "..."
  }
}
```

---

## 5. Non-Functional Requirements

### **Performance**
* Response time ≤ 5 seconds.
* Frontend loads < 1s on broadband.

### **Security**
* API key stored in backend `.env`, never client-side.
* Input sanitization against XSS/SQL injection.
* HTTPS mandatory.

### **Scalability**
* Stateless backend (load-balancing compatible).
* Optionally store history in MongoDB/PostgreSQL.

---

## 6. Frontend Technologies

* Framework: React (Vite)
* Styling: Tailwind CSS
* Routing: React Router
* State management: Context API

---

## 7. Backend Technologies

* Node.js + Express
* Axios or Fetch for API calls
* Cheerio / Readability for HTML extraction
* Optionally database: MongoDB or PostgreSQL
* Testing: Jest or Mocha

---

## 8. UI/UX Requirements

### **Style Guidelines**
* Clean and modern UI.
* Clear visual indicators:
  * Red = Fake
  * Green = Real
  * Yellow = Uncertain

### **Components Required**
* Responsive Navbar
* Footer
* Result Cards
* Progress Indicator
* Info Modals
* Error Alerts

---

## 9. Browser Extension Requirements (Optional)

### Popup UI
* URL input box.
* “Analyze” button.
* Return summary inside popup.

### Context Menu Integration
* User can right-click → “Analyze with Fake News Detector.”

### Security
* Extension must send requests ONLY to backend, not directly to Gemini.
