import { Component } from '@angular/core';
import { Card } from '../card/card';
import { ProductCard } from '../product-card/product-card';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-product',
  imports: [ProductCard],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  cardData: any[]=[{id:1,title:"AI Automation Engine",description:"Automates repetitive business tasks using AI, reducing manual work and improving efficiency across workflows."},{id:2,title:"Smart Analytics Dashboard",description:"Real-time analytics system that visualizes data, tracks performance, and helps businesses make faster decisions."},{id:3,title:"Cloud Integration Platform",description:"Seamlessly connects multiple cloud services and applications into one unified ecosystem for smooth operations."},{id:4,title:"Cybersecurity Shield",description:"Advanced security system that detects threats in real-time, prevents cyber attacks, and protects sensitive business data with intelligent monitoring."},{id:5,title:"AI Chat Assistant",description:"Smart conversational assistant that handles customer queries, provides instant support, and improves user engagement through AI-driven responses."},{id:6,title:"Workflow Automation Suite",description:"Streamlines business operations by automating repetitive workflows, task assignments, and approval processes for higher productivity."},{id:7,title:'Business Intelligence Engine',description:'Transforms raw data into actionable insights using advanced analytics, predictive models, and interactive dashboards.'},{id:8,title:"Smart Cloud Orchestrator",description:"Manages multiple cloud services efficiently, balancing load, optimizing performance, and ensuring seamless scalability."}]
}
