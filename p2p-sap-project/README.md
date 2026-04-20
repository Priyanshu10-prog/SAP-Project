# SAP Procure-to-Pay (P2P) Process Simulator

A web-based interactive simulator demonstrating the end-to-end **SAP MM Procure-to-Pay (P2P)** cycle — from Purchase Requisition to Invoice Verification.

## Project Info

| Field        | Details                          |
|--------------|----------------------------------|
| Module       | SAP MM (Materials Management)    |
| Topic        | Procure-to-Pay (P2P) Full Cycle  |
| Tech Stack   | HTML5, CSS3, Vanilla JavaScript  |
| Institution  | KIIT / Capstone Project 2026     |

---

## P2P Cycle Covered

| Step | Process               | SAP T-Code     | Document Generated |
|------|-----------------------|----------------|--------------------|
| 1    | Purchase Requisition  | ME51N          | PR Number          |
| 2    | PR Approval           | ME54N          | Release            |
| 3    | Request for Quotation | ME41 / ME49    | RFQ / Comparison   |
| 4    | Purchase Order        | ME21N          | PO Number          |
| 5    | Goods Receipt         | MIGO (MT 101)  | GR / Material Doc  |
| 6    | Invoice Verification  | MIRO           | Invoice / LIV Doc  |

---

## How to Run

1. Clone or download this repository
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox)
3. No server or installation required — pure HTML/CSS/JS

```bash
git clone https://github.com/swayam-padhy-1621/p2p-sap-project.git
cd p2p-sap-project
# Open index.html in your browser
```

---

## Features

- Interactive step-by-step P2P cycle simulation
- Auto-generated SAP-style document numbers (PR, PO, GR, Invoice)
- 3-way match verification (PO × GR × Invoice)
- GST calculation (18%)
- Vendor quotation comparison (RFQ)
- SAP accounting entries display (FI integration)
- Responsive design — works on desktop and mobile

---

## File Structure

```
p2p-sap-project/
├── index.html        # Main application page
├── css/
│   └── style.css     # All styles
├── js/
│   └── app.js        # Application logic
└── README.md
```

---

## Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, Grid, Flexbox, responsive design
- **JavaScript (ES5)** — DOM manipulation, state management, form handling

---

## SAP Concepts Demonstrated

- Purchase Requisition (PR) creation and release strategy
- Vendor evaluation via RFQ and price comparison (ME49)
- Purchase Order with GST and Incoterms
- Goods Receipt with Movement Type 101 and quality check
- 3-Way Match: PO × GR × Vendor Invoice
- SAP FI accounting entries on GR and Invoice posting
