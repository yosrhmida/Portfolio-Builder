import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Portfolio, Education, ProjectItem } from '../../models/portfolio.model';
import { StorageService } from '../../services/storage';
import { ExportService } from '../../services/export';

@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './builder.html',
  styleUrls: ['./builder.css']
})
export class BuilderComponent implements OnInit {
  model: Portfolio = { 
    name: '', 
    title: '', 
    about: '', 
    email: '', 
    phone: '', 
    skills: [], 
    education: [], 
    projects: [] 
  };
  versions: Portfolio[] = [];
  activeTab = 'edit';

  skillName = '';
  edu: Partial<Education> = {};
  proj: Partial<ProjectItem> = {};

  constructor(
    private storage: StorageService, 
    private exporter: ExportService
  ) {}

  ngOnInit() {
    this.versions = this.storage.loadAll();
  }

  addSkill() { 
    if (!this.skillName.trim()) return; 
    this.model.skills.push({ name: this.skillName }); 
    this.skillName = ''; 
  }

  removeSkill(i: number) { 
    this.model.skills.splice(i, 1); 
  }

  addEducation() { 
    const e: Education = { 
      id: 'e_' + Math.random().toString(36).slice(2, 8), 
      school: this.edu.school || '', 
      degree: this.edu.degree || '', 
      from: this.edu.from, 
      to: this.edu.to 
    }; 
    this.model.education.push(e); 
    this.edu = {}; 
  }

  removeEducation(i: number) { 
    this.model.education.splice(i, 1); 
  }

  addProject() { 
    const p: ProjectItem = { 
      id: 'p_' + Math.random().toString(36).slice(2, 8), 
      title: this.proj.title || '', 
      description: this.proj.description || '', 
      link: this.proj.link 
    }; 
    this.model.projects.push(p); 
    this.proj = {}; 
  }

  removeProject(i: number) { 
    this.model.projects.splice(i, 1); 
  }

  saveVersion() { 
    this.storage.save(this.model); 
    this.versions = this.storage.loadAll(); 
    alert('Saved locally'); 
  }

  onPhotoSelected(event: any) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    this.model.photo = reader.result as string;
  };
  reader.readAsDataURL(file);
}


  loadVersion(v: Portfolio) { 
    this.model = JSON.parse(JSON.stringify(v)); 
  }

  deleteVersion(id?: string) { 
    if (!id) return; 
    this.storage.delete(id); 
    this.versions = this.storage.loadAll(); 
  }

  export() { 
    this.exporter.download(this.model); 
  }
}