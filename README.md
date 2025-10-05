# PM Standards Comparison Platform

A comprehensive web application for comparing project management standards (PMBOK 7, PRINCE2, ISO 21500/21502) and generating tailored project processes.

## Features

- **Standards Repository**: Searchable access to three major PM standards
- **Comparison Engine**: Side-by-side comparison with deep linking
- **Insights Dashboard**: Visual analysis of similarities and differences
- **Process Generator**: Tailored recommendations based on project scenarios

## Quick Start

```bash
npm install
npm start
```

Open http://localhost:3000

## Technology Stack

- React 18
- Tailwind CSS
- Lucide React Icons

## Project Structure

```
src/
├── App.js              # Main application component
├── index.js            # Entry point
└── data/
    └── standards.json  # Standards metadata
```

## Usage

### Search Standards
1. Select a standard from the sidebar
2. Use the search bar to find specific topics
3. Click sections to expand and read content
4. Bookmark important sections

### Compare Standards
1. Navigate to "Compare" tab
2. Select two standards to compare
3. Choose a comparison topic (Risk, Stakeholder, Governance)
4. View side-by-side analysis

### View Insights
1. Navigate to "Insights" tab
2. Select a topic
3. Review similarities (green), differences (orange), and unique points (purple)

### Generate Process
1. Navigate to "Process Generator"
2. Fill in all project details:
   - Project Type
   - Industry
   - Size
   - Complexity
3. Click "Generate Tailored Process"
4. Review recommendations and export

## References

- PMBOK® Guide – Seventh Edition (PMI, 2021)
- Managing Successful Projects with PRINCE2® (Axelos, 2023)
- ISO 21500:2021 & ISO 21502:2020

## License

MIT License - Academic Project

## Team

[Your Team Names]

## Submission

Academic project for Project Management course
Deadline: Before September 25, 2025