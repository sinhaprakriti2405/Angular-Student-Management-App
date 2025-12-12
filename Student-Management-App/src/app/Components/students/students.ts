import { Component, OnInit } from '@angular/core';
import { Student } from '../../Models/student';
import { StudentService } from '../../Services/student-service';
import { Router } from '@angular/router';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-students',
  imports: [TitleCasePipe, CommonModule, FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
    studList : Student[]=[];

    constructor(private StudService: StudentService, private router : Router){
      
    }

    ngOnInit(){
      this.studList=this.StudService.getStudent();
    }
}
