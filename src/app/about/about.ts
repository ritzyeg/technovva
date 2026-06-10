import { Component } from '@angular/core';
import { Card } from '../card/card';

@Component({
  selector: 'app-about',
  imports: [Card],//nerathe blank array
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  cardData: any[]=[
   {
    id:1,
    title:"Mission",
    description:"To deliver innovative technology solutions that empower businesses to achieve operational excellence and sustainable growth."
    ,image:"https://media.istockphoto.com/id/1161949872/vector/business-planning.jpg?s=612x612&w=0&k=20&c=nTge81NspZfa7Hcw2xDYjXUo5Dizja5DFfvSv_P5f5M="  },
   {
    id:2,
    title:"Vision",
    description:"To become a global leader in digital transformation through cutting-edge technologies and customer-centric innovation.",
    image:"https://images.stockcake.com/public/d/a/6/da64e982-2154-4cc4-a497-cf2fa34cdd0a_medium/cosmic-light-bulb-stockcake.jpg"
   },
   {
    id:3,
    title:"Who We Are",
    description:"A team of passionate developers, analysts, and technology experts dedicated to solving real-world business challenges.",
    image:"https://media.istockphoto.com/id/2114295998/photo/asian-and-indian-developer-devops-team-discussion-about-coding-promgram-with-software.jpg?s=612x612&w=0&k=20&c=LKwTqUnNPgasiwnhKSHfnwxZMxQdD5ziIZRrhGSOlu0="
  },
   {
    id:3,
    title:"What We Believe In",
    description:"Innovation, integrity, collaboration, and continuous learning are the values that guide our work every",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7iEDKFL039Xjgkdl0r3g73g53d4q2MapIcQ&s"
  }
  ]
}
