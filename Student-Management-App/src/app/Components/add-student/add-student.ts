import { StudentService } from './../../Services/student-service';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-student',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent {
  classList: number[]=[6,7,8,9];
  subjects : string[]=["Science","Mathematics","English","Computer","Social Studies"];


  constructor(private studService: StudentService, private router: Router ){}

  onSubmit(form:any){
    if(!form.valid) return;
  

  const newStudent = {
    ...form.value
  };

  this.studService.addStudent(newStudent);
  alert("Student added successfully!");
  form.reset();

  this.router.navigate(['/students']);

}


}
