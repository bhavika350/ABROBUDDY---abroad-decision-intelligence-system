# EduCompass — Complete Project Specification

## 1. Project Overview

**Product Name:** EduCompass

**Tagline:**  
"Don't just choose a university. Understand your future there."

**Description:**  
"Analyze education costs, lifestyle, safety, country conditions and changing global events before making your study-abroad plan."

EduCompass is a personalized study-abroad decision-intelligence platform. It is designed to help students understand what studying at a foreign university would actually look like **for them**, rather than acting only as a university search or ranking website.

The platform combines:

1. University and course information
2. Personalized student profile
3. Detailed estimated financial planning
4. Affordability analysis
5. Life and lifestyle compatibility information
6. Country risk and environmental information
7. Dynamic geopolitical/current information
8. India–destination-country relationship information
9. Natural disaster and safety information
10. A large personalized final report with transparent sources

The product should feel like a premium student decision-intelligence platform.

---

## 2. Core Product Journey

The primary user journey is:

**Landing → Country → Course Category → University → Student Profile → Study Duration → Financial Inputs → Generate Report → Interactive Report**

The complete flow must be functional. Buttons should perform real actions and navigation should work.

---

## 3. Landing Page

Display:

### EduCompass

**Headline:**
> Don't just choose a university. Understand your future there.

**Description:**
> Analyze education costs, lifestyle, safety, country conditions and changing global events before making your study-abroad plan.

**CTA:**
> Start Your Assessment

The landing page should have a premium, modern, polished appearance.

Use where appropriate:

- Modern typography
- Clean spacing
- Cards
- Subtle animations
- Glassmorphism
- Data-visualization inspired design
- World/study-abroad visual language
- Country flags
- Responsive design
- Clear visual hierarchy

---

## 4. Country Selection

Allow the user to select a destination country.

The architecture should support multiple countries.

The presentation/demo flow must work particularly well for:

**USA**

Show available country information from the supplied datasets.

Do not fabricate information.

If information does not exist:

**Data unavailable**

Country names must be normalized so equivalent names refer to the same country.

Examples:

- USA
- United States
- United States of America

should map to one common country identifier.

---

## 5. Course Category Selection

Allow the user to select a course/category.

The presentation/demo flow must work for:

**Computer Science**

The architecture should allow additional course categories.

---

## 6. University Selection

Show university cards based on available data.

Where data exists, university cards may display:

- University name
- Country
- City
- Course/category
- Tuition
- Accommodation
- Relevant available indicators
- Ranking information where present in the dataset

Do not invent university information.

If a value is unavailable, display:

**Data unavailable**

At least one complete university path should work for the presentation demo using the available datasets.

---

## 7. Student Profile

Collect a concise but useful student profile.

### Academic Profile

Include relevant academic information such as:

- Current/previous academic background
- Academic performance
- Relevant field/interests

### Financial Profile

Collect relevant financial information required by the financial engine.

### Lifestyle Profile

Collect relevant preferences such as:

- Climate preference
- Lifestyle preferences
- City preferences
- Public transport preference
- Other relevant lifestyle factors

Keep the form simple enough for a presentation demo.

Do not create unnecessary questions.

---

## 8. Study Duration

The user must select the study duration.

Supported options:

- 1 Year
- 2 Years
- 3 Years
- 4 Years
- Custom

The selected duration must dynamically affect financial calculations.

The presentation demo should specifically test:

**2 Years**

Changing the duration must update relevant totals and charts.

---

# 9. Financial Planning Engine

The financial engine is a major feature of EduCompass.

It should calculate estimated study-abroad costs using recurring and one-time expenses.

## Education Costs

Where available:

- Tuition per year
- Tuition for selected duration
- Application fee
- Other academic expenses

## Accommodation

Where available:

- Hostel/dorm
- Annual accommodation
- Selected-duration accommodation

## Living Expenses

Include:

- Food
- Local transportation
- Utilities
- Personal expenses
- Study/material expenses

## Travel

Include:

- Initial flight
- Return/other travel
- Other travel expenses

## Other Expenses

Include where available:

- Setup/deposit
- Emergency/contingency
- Known additional expenses

---

## 10. Recurring vs One-Time Expenses

The system must distinguish between:

### Recurring expenses

Expenses that repeat each year.

Examples:

- Annual tuition
- Annual accommodation
- Food
- Local transportation
- Utilities
- Personal expenses

### One-time expenses

Expenses that occur once.

Examples:

- Application fee
- Initial flight
- Setup/deposit
- Other known one-time expenses

### Core Formula

**Estimated Total Cost = Annual Recurring Cost × Selected Years + One-Time Costs**

IMPORTANT:

One-time expenses must NOT be multiplied by the number of years.

---

## 11. Financial Report Display

Show:

- Tuition
- Accommodation
- Food
- Transportation
- Travel
- Other expenses
- Annual cost
- Monthly estimate
- Selected-duration total
- Recurring expenses
- One-time expenses

Use visualizations where useful:

- Donut chart
- Bar chart
- Year-by-year/timeline visualization
- Category breakdown

Charts must update when the user changes the study duration.

---

# 12. "Can I Actually Afford It?"

The system should compare estimated total cost with the student's available funding.

Collect:

- Savings
- Family contribution
- Other available funds
- Expected personal contribution where relevant

### Total Available Funding

**Total Available Funding = Savings + Family Contribution + Other Funding**

### Funding Difference

**Funding Difference = Available Funding − Estimated Total Cost**

If the result is negative:

**Funding Gap**

If the result is positive:

**Remaining Buffer**

Display the calculation clearly.

Do not make the decision for the student.

The application must NOT say:

- "You should choose this university."
- "You should not choose this university."
- "This university is best for you."

It should only present factual calculations and indicators.

---

# 13. Life Compatibility

EduCompass should help the student understand what life in the destination may be like.

Where actual data exists, show indicators such as:

- Climate
- Cost of living
- Crime
- Happiness
- Quality of life
- Public transport
- Pollution
- Water quality
- City characteristics
- Other lifestyle indicators

Do not fabricate compatibility data.

If enough data exists to calculate a compatibility indicator, the rules used should be explicit and data-based.

If sufficient information does not exist, show the actual indicators without inventing a score.

Unavailable information must show:

**Data unavailable**

---

# 14. Existing Datasets

The application should use the datasets supplied with the project.

The datasets may include information related to:

- International education costs
- Student migration/higher education trends
- Tuition and education trends
- QS university rankings
- City information
- Happiness
- Crime/safety
- Quality of life
- Stability
- Conflict/war
- Environmental indicators
- Other country/city information

The original dataset files must not be overwritten or modified.

Create a simple ingestion/import and normalization layer.

---

# 15. Data Normalization

Normalize country names so equivalent names map to a common identifier.

Examples:

- USA
- United States
- United States of America

→ Common country ID

Also normalize relevant city and university identifiers where required.

The normalization layer should allow different datasets to be joined without modifying the original source files.

---

# 16. Dataset Import System

Support importing:

- CSV
- Excel
- JSON

Basic ingestion process:

**Read → Clean → Normalize → Validate → Store/Use**

Normalize:

- Country
- City
- University
- Relevant identifiers

Validate values before displaying them.

Do not replace missing values with invented values.

---

# 17. Dynamic Country Risk

The report should include country risk information.

Where available, include:

- India–destination relations
- Recent diplomatic developments
- Government announcements
- Major policy changes
- Crime
- Political stability
- Conflict/war-zone information
- Security alerts
- Natural disasters
- Environmental conditions
- Travel/aviation disruptions

Distinguish clearly between:

### Static information
Information obtained from datasets and relatively stable sources.

### Dynamic information
Current or recently retrieved information.

Dynamic items should display:

- Source
- Date retrieved/last updated

---

# 18. Natural Disaster Information

Include relevant current or recent natural-disaster information.

Possible categories:

- Earthquakes
- Floods
- Cyclones/hurricanes
- Wildfires
- Volcanic activity

Potential live source:

**GDACS — Global Disaster Alert and Coordination System**

For earthquakes, a potential source is:

**USGS earthquake data/API**

Do not fabricate disaster information.

If current data cannot be retrieved:

**Data unavailable**

---

# 19. Environmental Information

Where appropriate, include:

- Air pollution
- Water/environment quality
- Other available environmental indicators

Potential sources include:

- AirNow for relevant US air-quality data
- WHO for broader global air-quality information

Use actual available information only.

---

# 20. Other Potential Live Data Sources

Where practical, dynamic data may be obtained from:

- GDACS
- USGS
- AirNow
- WHO
- World Bank APIs
- FBI Crime Data / DOJ for applicable US information
- Official Indian Ministry of External Affairs sources
- Official government pages
- Reputable news sources

Use APIs where practical.

Use web scraping only when there is no suitable API and only where permitted by the source's robots.txt, terms, and usage rules.

Prefer:

- Government sources
- International organizations
- Universities/public datasets
- Reputable news organizations

---

# 21. Hybrid Data Architecture

Do NOT make every piece of information live.

### Database/static datasets should provide:

- University information
- Course information
- Tuition
- Accommodation
- Food/living costs
- Study duration
- Location
- Existing crime data
- Happiness
- Quality of life
- Stability
- Other supplied datasets

### APIs should provide:

- Natural disasters
- Earthquakes
- Air quality
- Other suitable live indicators

### Web/current sources should provide:

- India–destination-country relations
- Current policy updates
- Geopolitical developments
- Government advisories
- Current relevant events

---

# 22. Report Generation

The report should combine:

- Student profile
- Country
- Course category
- University
- Study duration
- Financial inputs
- Dataset indicators
- Dynamic API information
- Current web information

The final report must contain:

## 1. University Overview

University, country, city, course, duration and available academic information.

## 2. Financial Report

Detailed financial breakdown and visualizations.

## 3. Can I Afford It?

Available funding versus estimated total cost.

## 4. Your Financial Profile

Student's entered financial information.

## 5. Life Compatibility

Lifestyle and country/city indicators.

## 6. Dynamic Country Risk

Current safety, conflict, stability, environmental and disaster information.

## 7. India–Country Relations

Current/recent relevant relationship information.

## 8. Dynamic Alerts

Current/recent alerts and disruptions.

---

# 23. Source Transparency

Dynamic information should display:

- Source
- Date retrieved
- Last updated where available

Dataset-derived information should display:

- Dataset/source
- Data year where available

The user should be able to understand where important information came from.

---

# 24. Report UI

The report should feel like a:

**Personalized Digital Study-Abroad Dossier**

Use:

- Summary cards
- Financial charts
- Bar charts
- Donut charts
- Timelines
- Maps where practical
- Expandable sections
- Hover states
- Status indicators
- Country flags
- University cards
- Source labels
- Loading states
- Empty states
- Error states

Use LOW / MODERATE / HIGH indicators only when they are supported by clearly defined rules and actual data.

Do not fabricate risk scores.

---

# 25. Dynamic Data Fallback

Every dynamic source must gracefully handle unavailable data.

Use exactly these concepts:

### LIVE DATA AVAILABLE

When current data was successfully retrieved.

### LATEST CACHED DATA

When the latest stored data is available but a live request failed.

### DATA UNAVAILABLE

When neither live nor cached information is available.

Never invent a value to fill a missing field.

The application must not crash because an API is unavailable.

---

# 26. Technology Stack

Preferred stack:

### Frontend

- React or Next.js
- Tailwind CSS
- Recharts or another suitable chart library

### Backend

- Python
- FastAPI

### Database

- PostgreSQL

### Data Processing

- pandas
- requests
- BeautifulSoup where required
- Playwright only when genuinely needed

For a presentation prototype, PostgreSQL may be replaced temporarily with a clean local JSON/data layer if database setup would significantly delay completion.

The architecture should remain easy to migrate to PostgreSQL later.

---

# 27. Suggested Backend Structure

```text
backend/
│
├── main.py
│
├── database/
│   ├── models.py
│   └── connection.py
│
├── routes/
│   ├── countries.py
│   ├── universities.py
│   ├── profile.py
│   └── reports.py
│
├── services/
│   ├── finance_engine.py
│   ├── compatibility_engine.py
│   ├── risk_engine.py
│   ├── disaster_service.py
│   ├── air_quality_service.py
│   ├── relations_service.py
│   ├── scraping_service.py
│   └── report_service.py
│
└── data/
    ├── importers.py
    └── normalizers.py
```

The exact structure may be simplified for the prototype if necessary.

Do not create unnecessary microservices.

---

# 28. Large Dataset Handling

The final product may eventually contain several GB of data.

Large datasets should remain outside the frontend bundle.

Use an ingestion/storage layer.

Do not load unnecessarily large datasets directly into the browser.

For the prototype, use only the data required for the demonstrated flow.

---

# 29. Presentation Demo Requirement

The following exact flow must work:

**OPEN**

↓

**USA**

↓

**Computer Science**

↓

**University**

↓

**Student Profile**

↓

**2 Years**

↓

**Financial Profile**

↓

**Generate Report**

↓

**Interactive Report**

The report should show, where actual data is available:

- University
- Course
- Duration
- Tuition
- Accommodation
- Living expenses
- Travel
- Total cost
- Affordability
- Student financial profile
- Crime
- Happiness
- Quality of life
- Stability
- Environment
- Natural disasters
- Conflict/safety
- India–USA relations
- Dynamic information
- Sources/data dates

At least a few dynamic data sources should work live where practical. The remaining information may use the supplied datasets or cached data.

---

# 30. Scope Restrictions

EduCompass should NOT require:

- Authentication
- Payment systems
- Chatbot
- Admin dashboard
- Unnecessary AI/ML
- Complicated recommendation systems
- Neo4j
- Kafka
- Kubernetes
- Complex microservices
- Loan dependency scoring
- Scholarship dependency scoring
- Visa dependency scoring
- Insurance dependency scoring
- Part-time work dependency scoring

Do not turn EduCompass into a generic university-ranking website.

The focus is:

**What would studying here actually look like for ME?**

---

# 31. Future Architecture

The following are future possibilities, not requirements for the current prototype:

- API gateway
- Multiple FastAPI services
- PostgreSQL
- Knowledge graph
- Event streaming
- AI/RAG
- Impact analysis
- Advanced personalization

Do not implement these unless they are necessary for the current prototype.

---

# 32. Development Priority

Build in this order:

1. Beautiful frontend and navigation
2. Country selection
3. Course category
4. University selection
5. Student profile
6. Study duration
7. Financial engine
8. Dataset ingestion/normalization
9. Life/safety dashboard
10. Dynamic risk information
11. 2–3 working live APIs/sources where practical
12. India–country information
13. Final interactive report
14. Charts, animations, maps and polish
15. Loading/error/empty states

The complete core journey must work before adding optional enhancements.

---

# 33. Product Design Philosophy

EduCompass should NOT simply answer:

**"Which university is ranked higher?"**

It should help the student understand:

**"What would studying there actually look like for me?"**

The platform combines:

**University + Money + Student Profile + Lifestyle + Safety + Environment + Geopolitics + Current Events**

into one transparent interactive report.

The system informs the student but does not make the student's decision for them.

---

# 34. Prototype Success Criteria

The prototype is successful when a presenter can open the website and demonstrate:

1. Landing page
2. Country selection
3. Course selection
4. University selection
5. Student profile
6. Duration selection
7. Financial input
8. Automatic financial calculation
9. Affordability calculation
10. Interactive final report
11. Dataset-backed life/safety indicators
12. Dynamic/current information where available
13. India–destination-country information
14. Natural disaster information where available
15. Source transparency
16. Graceful handling of unavailable data

The prototype should look polished and professional enough for a college presentation.

---

# 35. Final Rule

**Never fabricate data.**

If a value is not supported by a dataset, API, cached source, or reliable current source, display:

**Data unavailable**

EduCompass must prioritize:

**Accuracy → Functionality → Transparency → Presentation Quality**

while keeping the implementation practical for a working prototype.
