import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-course',
  templateUrl: './courses.html',
  imports: [CommonModule],
  standalone: true,
  styleUrls: ['./courses.css']
})
export class CourseComponent {
  courses = [
    {
      title: 'Tajweed & Tuition Classes',
      description: 'Evening sessions focusing on Quran recitation and academic support for children.'
    },
    {
      title: 'Daee Training for Ladies',
      description: 'Morning courses equipping women with Islamic knowledge and leadership skills.'
    },
    {
      title: 'Weekend Islamic Workshops',
      description: 'Interactive sessions for all age groups exploring core principles of Islam.'
    }
  ];

  enroll(courseTitle: string) {
    alert(`You're enrolling in: ${courseTitle}`);
  }
}