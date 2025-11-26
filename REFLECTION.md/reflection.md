# REFLECTION.md  
# Project Reflection – FuelEU Maritime Full-Stack Web Development

This document summarizes my learnings, challenges, and insights from developing the FuelEU Maritime full-stack project. It also reflects on my use of AI tools throughout the assignment.

---

# 🌱 What I Learned

This project gave me hands-on experience with:

### **1. Hexagonal Architecture**
- Separating **domain**, **application logic**, and **infrastructure**
- Designing clean inbound/outbound ports  
- Avoiding direct dependency between core logic and database/UI  

### **2. TypeScript in Full-Stack Development**
- Strong typing with interfaces & DTOs  
- Using TypeScript with Express.js  
- Type-safe React components  

### **3. PostgreSQL with Raw SQL (pg)**
- Writing SQL directly  
- Designing tables for real business rules  
- Managing migrations and seed data manually  

### **4. Frontend UI Development**
- Creating modular React components  
- Using TailwindCSS for styling  
- Fetching data via Axios and displaying charts with Recharts  

### **5. Maritime Compliance Concepts**
- GHG Intensity  
- Baseline comparison  
- CB calculation logic  
- Banking surplus CB  
- Pooling logic with surplus distribution  

---

# 🤖 Reflection on Using AI Agents

AI helped speed up development in several areas:

### **Where AI Helped**
- Generating boilerplate code quickly  
- Suggesting component structures  
- Helping with TypeScript errors  
- Drafting documentation (README, workflow, reflection)  
- Explaining formulas and verifying logic  
- Creating initial backend/architecture scaffolding  

### **Where Human Work Was Required**
- Fixing hallucinated endpoints and incorrect logic  
- Ensuring CB formulas matched assignment rules  
- Implementing pooling logic safely and accurately  
- Ensuring architecture integrity (core domain should not import infrastructure)  
- Validating SQL queries manually  
- Cleaning up UI behavior and reactivity  

AI accelerated the process, but **code correctness and design clarity required manual control**.

---

# ⚙️ Efficiency Gains

AI assistance reduced the development time significantly:

- Frontend components were created ~3× faster  
- Boilerplate backend code was generated almost instantly  
- Documentation writing time was reduced by ~70%  

Overall productivity increased by **50–60%**.

---

# 🔍 Challenges I Faced

### **1. AI-generated inaccuracies**
- Some endpoints didn’t exist  
- Some PostgreSQL queries were invalid  
- Some TypeScript types were incorrect  
- Tailwind classes sometimes didn’t exist  

### **2. Complex Business Logic**
Implementing pooling required:
- Ensuring **sum(adjustedCB) ≥ 0**  
- Guaranteeing deficit ships do not become worse  
- Preventing surplus from going negative  
- Following assignment specifications strictly  

### **3. Architecture Discipline**
AI sometimes mixed responsibilities across layers, so I had to:
- Reorganize files  
- Move logic from adapters to domain  
- Correct dependency flow  

---

# 🚀 Improvements for Future Versions

If I continue improving this project, I would add:

- Full Jest test coverage (backend & frontend)  
- Docker Compose (PostgreSQL + Backend + Frontend)  
- Authentication (JWT or OAuth)  
- Better UI for Pooling viz  
- Pagination & search in routes table  
- Real maritime compliance dataset  

These improvements would make the project more production-ready.

---

# 📌 Final Thoughts

This assignment helped me understand:
- Clean, maintainable architecture  
- Realistic business logic implementation  
- Separation of concerns  
- How to combine AI assistance effectively with human expertise  

AI made development **faster**, but **human judgment ensured correctness**.  
This project strengthened my full-stack development skills and improved my approach to structured architecture and problem-solving.

This document is part of the mandatory submission.
