import { Injectable } from '@angular/core';
import { Portfolio } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class ExportService {
  private template(p: Portfolio) {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.name || 'Portfolio'}</title>
<style>
/* --- FULL COMPONENT CSS START --- */

/* Host Element - Apply background to component */
body {
  display: block;
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #1e293b 100%);
  background-size: 400% 400%;
  animation: gradientShift 15s ease infinite;
  color: white;
  margin: 0;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

* {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
}

/* Container */
.container {
  max-width: 800px;
  margin: auto;
  padding: 2rem;
}

/* Header Section */
h1 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #fff, #cbd5e1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

h5 {
  font-size: 1.1rem;
  color: #cbd5e1;
  margin-bottom: 1.5rem;
}
h4 {
  font-size: 1.5rem;
  font-weight: 700; 
  }

/* Skills */
.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.skill {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #2563eb, #1e40af);
  color: white;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.3s ease;
}

.skill:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
}

/* Education */
.education-item {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border-radius: 1.5rem;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}

.education-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
}

.education-details {
  color: #cbd5e1;
  margin-bottom: 0.75rem;
  line-height: 1.6;
}

/* Projects */
.project {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border-radius: 1.5rem;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}

.project-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
}

.project-desc {
  color: #cbd5e1;
  margin-bottom: 0.75rem;
  line-height: 1.6;
}

.project a {
  color: #60a5fa;
  text-decoration: none;
  font-weight: 600;
}

.project a:hover {
  color: #93c5fd;
  text-decoration: underline;
}

/* Footer */
footer {
  margin-top: 2rem;
  font-size: 0.875rem;
  color: #94a3b8;
}

/* Responsive Design */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  h1 {
    font-size: 2rem;
  }
}

</style>
</head>
<body>
<div class="container">
  <h1>${p.name || ''}</h1>
  <h5>${p.title || ''}</h5>
  <p>${p.about || ''}</p>

  <h4>Skills</h4>
  <div class="skills">
    ${p.skills.map(s => `<span class="skill">${s.name}</span>`).join('')}
  </div>

  <h4>Education</h4>
  ${p.education.map(e => `
    <div class="education-item">
      <div class="education-title">${e.degree} — ${e.school}</div>
      ${e.from || e.to ? `<div class="education-details">${e.from || ''} - ${e.to || ''}</div>` : ''}
    </div>
  `).join('')}

  <h4>Projects</h4>
  ${p.projects.map(pr => `<div class="project">
    <div class="project-title">${pr.title}</div>
    <div class="project-desc">${pr.description || ''}</div>
    ${pr.link ? `<a href="${pr.link}" target="_blank">View Project →</a>` : ''}
  </div>`).join('')}

  <footer>Contact: ${p.email || ''} ${p.phone || ''}</footer>
</div>
</body>
</html>`;
  }

  download(p: Portfolio) {
    const html = this.template(p);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(p.name || 'portfolio').replace(/\s+/g,'_')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }
}