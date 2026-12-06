
# React Rsume Builder

A responsive Resume builder application developed using React. Users can enter their personal information, education, skills, projects, and certifications to create a professional resume with a live preview.

## Features

- **Personal Information:** Add contact details and professional title.
- **Professional Summary:** Write and update a personal profile.
- **Education:** Add and remove education entries.
- **Experience:** Add, edit, and remove work experience entries.
- **Skills:** Organize technical and professional skills.
- **Projects:** Add multiple projects with descriptions and links.
- **Certifications:** Add certification details and issuing organizations.
- **Live Preview:** View CV changes as information is entered.
- **Sample Data:** Load pre-filled sample information to explore the layout.
- **PDF Export:** Export the completed Resume as a PDF.
- **Responsive Design:** Layout adapts to different screen sizes.

## Tech Stack

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd <project-folder>
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal to view the application.

## Project Structure

```text
src/
│
├── components/
│   ├── Header.jsx
│   ├── Body.jsx
│   ├── Editor.jsx
│   ├── Preview.jsx
│   ├── PreviewSection.jsx
│   ├── ContactForm.jsx
│   ├── Textfield.jsx
│   ├── Textarea.jsx
│   ├── SectionCard.jsx
│   │
│   └── forms/
│       ├── ExperienceForm.jsx
│       ├── EducationForm.jsx
│       ├── SkillForm.jsx
│       ├── ProjectForm.jsx
│       └── CertificateForm.jsx
│
├── css/
│
├── data/
│   └── sample.js
│
├── App.jsx
└── main.jsx
```

