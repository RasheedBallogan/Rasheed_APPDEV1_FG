import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product {
  protected readonly searchTerm = signal('');
  protected readonly products = [
    { id: 1, name: "Intel Core i5-12400F", price: 8500, location: "SM Baguio", details: "Brand-New, 6-Core CPU" },
    { id: 2, name: "AMD Ryzen 5 5600X", price: 9800, location: "SM Rosales", details: "Excellent Condition, Unlocked" },
    { id: 3, name: "NVIDIA RTX 3060 12GB", price: 18500, location: "SM Tarlac", details: "Used, Great Performance" },
    { id: 4, name: "ASUS TUF B550M-Plus", price: 6200, location: "SM San Fernando", details: "Brand-New, AM4 Socket" },
    { id: 5, name: "Corsair Vengeance 16GB DDR4", price: 3200, location: "SM Davao", details: "Excellent Condition, 3200MHz" },
  ];

  protected readonly filteredProducts = computed(() =>
    this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm().toLowerCase())
    )
  );

}
