import { Injectable } from '@angular/core';
import { Student } from '../Models/student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students : Student[]=[
    new Student("Chandler Bing", 7, "Male", "Cracking Jokes", "Mathematics"),
    new Student("Rachel Green", 9, "Female", "No Hobby", "English")
  ];

  getStudent():Student[]{
    return this.students;
  }

  addStudent(s: any){
    const student= new Student(
      s.name,
      s.cLass,
      s.gender,
      s.hobby || false,
      s.favouriteSubject
    );

    this.students.push(student);
  }
}
