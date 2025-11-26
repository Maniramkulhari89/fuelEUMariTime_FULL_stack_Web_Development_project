# AGENT_WORKFLOW.md  
# AI Agent Workflow Log

This document explains how AI tools were used during the development of this project, the prompts involved, the outputs generated, and how these outputs were validated or corrected.

---

# 🧠 AI Agents Used

## **1. GitHub Copilot**
- Provided inline suggestions inside VS Code  
- Helped generate TypeScript interfaces and repetitive boilerplate  
- Assisted in quick function completion and React JSX blocks  

## **2. Cursor AI**
- Used for generating file structures and initial architecture layout  
- Helped create boilerplate backend modules (controllers, ports, and adapters)  
- Assisted in refactoring folders according to Hexagonal Architecture  
- Useful for faster navigation and modification of large codebases  

## **3. Claude Code (Anthropic)**
- Helped refine backend logic and identify errors  
- Provided suggestions for correcting modularity violations  
- Assisted in separating domain/application logic from infrastructure  
- Improved CB formulas and pooling logic clarity  

## **4. ChatGPT**
- Primary tool for writing documentation (README, Reflection, Workflow)  
- Helped generate frontend React components  
- Assisted with explanations of business logic and calculation validation  
- Helped debug TypeScript strict mode issues  

---

# 🔧 Major Prompts & Outputs

## **1. Architecture Design**
**Prompt:**  
“Generate a clean hexagonal architecture structure for a FuelEU Maritime TypeScript backend with domain, application, ports, and adapters.”

**AI Output:**  

**Manual Fixes:**  
- Added PostgreSQL adapter folder  
- Created banking & pooling services  
- Split inbound/outbound adapters  

---

## **2. Backend Logic Prompts**
### **Compute CB Formula**
**Prompt:**  
“Write a TypeScript function to compute Compliance Balance (CB) using target intensity and energy-in-scope formula.”

**AI Output:**  
- Provided correct structure, CB = (target - actual) * energy  
- Missing input validation  
- No error handling  

**Manual Refinements:**  
- Added year/ship validation  
- Ensured correct fallback values  
- Confirmed units (gCO2eq)  

---

### **Comparison Logic**
**Prompt:**  
“Calculate percent difference between a baseline route and comparison routes.”

**AI Output:**  
- Provided correct formula:  
  `percentDiff = ((comparison / baseline) - 1) * 100`

**Manual Refinements:**  
- Added 2% compliance margin  
- Ensured sorting and clean output  

---

## **3. UI Components with React**
**Prompt:**  
“Create a React component using TailwindCSS to display a route table with baseline selection.”

**AI Output:**  
- Basic table UI  
- Missing API integration  
- No styling consistency  

**Manual Refinements:**  
- Added API calls  
- Added routing  
- Added refresh on baseline update  

---

## **4. Banking Logic**
**Prompt:**  
“Implement CB banking and apply functions.”

**AI Output Issues:**  
- Suggested non-existing database fields  
- Proposed imaginary API endpoints  

**Manual Fixes:**  
- Rewrote all raw SQL queries  
- Added validation (surplus must be positive, apply cannot exceed banked amount)  
- Aligned API with assignment spec  

---

## **5. Pooling Logic**
**Prompt:**  
“Distribute surplus CB across deficit ships while ensuring total adjusted CB ≥ 0.”

**AI Output:**  
- Gave a base greedy algorithm approach  

**Manual Fixes:**  
- Ensured no deficit ship becomes worse  
- Ensured surplus never goes negative  
- Ensured sum(adjustedCB) >= 0  

---

# ✔️ Validation Steps

To ensure correctness:

- Manually tested all endpoints with Postman  
- Verified all SQL queries executed correctly  
- Disabled hallucinated suggestions and rebuilt correct logic  
- Ensured clean separation between:  
  - domain  
  - application  
  - inbound/outbound adapters  
- Manually verified comparison percentages with real values  
- Confirmed all UI components reflected backend values accurately  

---

# 📌 Observations

## 👍 AI Strengths
- Faster code scaffolding  
- Quick generation of UI components  
- Helpful architectural suggestions  
- Major reduction in boilerplate writing time  

## 👎 AI Weaknesses
- Sometimes hallucinated API endpoints  
- Sometimes gave invalid Tailwind classes  
- Produced incompatible folder structures  
- Needed continuous human validation  

---

# 🧰 Summary

AI significantly accelerated development, especially in creating boilerplate components, typing, documentation, and architectural scaffolding.  
However, human verification and correction were essential to maintain accuracy, especially in business logic like CB formulas, banking operations, and pooling calculations.

This document fulfills the assignment requirements for AI agent usage tracking.
