import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { IslamicContentComponent } from './islamic-content/islamic-content';
import { CourseComponent } from './courses/courses';
import { ContactComponent } from './contact/contact';


export const routes: Routes = [
     { path: '', component: HomeComponent },
     { path: 'islamic-content', component: IslamicContentComponent },
     {path:'courses', component: CourseComponent },
     {path:'contact',component: ContactComponent },

];
