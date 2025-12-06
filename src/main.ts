import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { importProvidersFrom } from '@angular/core';
import { BuilderComponent } from './app/components/builder/builder';
import { FormsModule } from '@angular/forms';

bootstrapApplication(BuilderComponent, {
  providers: [provideRouter(routes), importProvidersFrom(FormsModule)]
});
