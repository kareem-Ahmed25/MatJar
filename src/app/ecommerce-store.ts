import { computed, inject, ɵclearResolutionOfComponentResourcesQueue } from '@angular/core';
import { Product } from './models/product';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { produce } from 'immer';
import { Toaster } from './services/toaster';
import { CartItem } from './models/cart';
import { MatDialog } from '@angular/material/dialog';
import { SignInDialog } from './components/sign-in-dialog/sign-in-dialog';
import { SignInParams, SignUpParams, User } from './models/user';
import { email } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Order } from './models/Order';
import { withStorageSync } from '@ngrx-toolkit/core';
import { AddReviewParams, UserReview } from './models/user-review';
import { SeoManager } from './services/seo-manager';

export type EcommerceState = {
  products: Product[];
  category: string;
  wishlistItems: Product[];
  cartItems: CartItem[];
  user: User | undefined;
  loading: boolean;
  selectedProductId: string | undefined;
  writeReview: boolean;
};

export const EcommerceStore = signalStore(
  {
    providedIn: 'root',
  },
  withState({
    products: [
      // ==================== FASHION ====================
      {
        id: '1',
        name: 'Classic Denim Jacket',
        description: 'Premium denim jacket with a modern fit, perfect for everyday casual outfits.',
        price: 79.99,
        imageUrl: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400',
        rating: 4.7,
        reviewCount: 2,
        inStock: true,
        category: 'fashion',
        reviews: [
          {
            id: '1-1',
            productId: '1',
            userName: 'Ahmed Hassan',
            userImageUrl: 'https://randomuser.me/api/portraits/men/11.jpg',
            rating: 5,
            title: 'Great quality!',
            comment: 'The jacket looks amazing and fits perfectly. Definitely worth the price.',
            reviewDate: new Date('2024-05-10'),
          },
          {
            id: '1-2',
            productId: '1',
            userName: 'Sarah Wilson',
            userImageUrl: 'https://randomuser.me/api/portraits/women/12.jpg',
            rating: 4,
            title: 'Really nice jacket',
            comment: 'Good material and comfortable, but the sleeves are slightly long.',
            reviewDate: new Date('2024-06-15'),
          },
        ],
      },
      {
        id: '2',
        name: 'Leather Handbag',
        description:
          'Elegant leather handbag with spacious compartments and a stylish minimalist design.',
        price: 119.99,
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
        rating: 4.8,
        reviewCount: 2,
        inStock: true,
        category: 'fashion',
        reviews: [
          {
            id: '2-1',
            productId: '2',
            userName: 'Emily Brown',
            userImageUrl: 'https://randomuser.me/api/portraits/women/23.jpg',
            rating: 5,
            title: 'Absolutely beautiful',
            comment: 'The design is elegant and the quality is better than expected.',
            reviewDate: new Date('2024-07-12'),
          },
          {
            id: '2-2',
            productId: '2',
            userName: 'Mona Adel',
            userImageUrl: 'https://randomuser.me/api/portraits/women/24.jpg',
            rating: 4,
            title: 'Good purchase',
            comment: 'Beautiful bag with plenty of space. Very happy with it.',
            reviewDate: new Date('2024-08-03'),
          },
        ],
      },
      {
        id: '3',
        name: 'Running Sneakers',
        description: 'Lightweight sneakers featuring breathable fabric and comfortable cushioning.',
        price: 89.99,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        rating: 4.9,
        reviewCount: 2,
        inStock: true,
        category: 'fashion',
        reviews: [
          {
            id: '3-1',
            productId: '3',
            userName: 'David Miller',
            userImageUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
            rating: 5,
            title: 'Super comfortable',
            comment: 'Perfect for walking and running. Very lightweight.',
            reviewDate: new Date('2024-04-18'),
          },
          {
            id: '3-2',
            productId: '3',
            userName: 'Omar Ali',
            userImageUrl: 'https://randomuser.me/api/portraits/men/33.jpg',
            rating: 5,
            title: 'Worth every penny',
            comment: 'Excellent shoes with great quality and attractive colors.',
            reviewDate: new Date('2024-05-22'),
          },
        ],
      },
      {
        id: '4',
        name: 'Classic Sunglasses',
        description: 'Stylish sunglasses with UV400 protection and a lightweight durable frame.',
        price: 34.99,
        imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
        rating: 4.5,
        reviewCount: 2,
        inStock: true,
        category: 'fashion',
        reviews: [
          {
            id: '4-1',
            productId: '4',
            userName: 'James Taylor',
            userImageUrl: 'https://randomuser.me/api/portraits/men/45.jpg',
            rating: 5,
            title: 'Stylish and affordable',
            comment: 'They look great and feel comfortable. Highly recommended.',
            reviewDate: new Date('2024-03-15'),
          },
          {
            id: '4-2',
            productId: '4',
            userName: 'Lina Samir',
            userImageUrl: 'https://randomuser.me/api/portraits/women/46.jpg',
            rating: 4,
            title: 'Nice sunglasses',
            comment: 'Good design and protection. The frame could be stronger.',
            reviewDate: new Date('2024-04-20'),
          },
        ],
      },
      {
        id: '5',
        name: 'Casual Cotton T-Shirt',
        description: 'Soft premium cotton T-shirt with a relaxed fit for everyday comfort.',
        price: 24.99,
        imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        rating: 4.6,
        reviewCount: 2,
        inStock: true,
        category: 'fashion',
        reviews: [
          {
            id: '5-1',
            productId: '5',
            userName: 'Michael Scott',
            userImageUrl: 'https://randomuser.me/api/portraits/men/51.jpg',
            rating: 5,
            title: 'Very comfortable',
            comment: 'Soft fabric and perfect fit. I will order more colors.',
            reviewDate: new Date('2024-06-11'),
          },
          {
            id: '5-2',
            productId: '5',
            userName: 'Daniel King',
            userImageUrl: 'https://randomuser.me/api/portraits/men/52.jpg',
            rating: 4,
            title: 'Good basic shirt',
            comment: 'Nice quality for the price and easy to wash.',
            reviewDate: new Date('2024-07-19'),
          },
        ],
      },
      {
        id: '6',
        name: 'Premium Wrist Watch',
        description:
          'Elegant wristwatch featuring a stainless steel case and classic leather strap.',
        price: 149.99,
        imageUrl: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400',
        rating: 4.8,
        reviewCount: 2,
        inStock: false,
        category: 'fashion',
        reviews: [
          {
            id: '6-1',
            productId: '6',
            userName: 'William Davis',
            userImageUrl: 'https://randomuser.me/api/portraits/men/61.jpg',
            rating: 5,
            title: 'Elegant watch',
            comment: 'Looks much more expensive than it actually is.',
            reviewDate: new Date('2024-02-10'),
          },
          {
            id: '6-2',
            productId: '6',
            userName: 'Karim Mostafa',
            userImageUrl: 'https://randomuser.me/api/portraits/men/62.jpg',
            rating: 5,
            title: 'Excellent design',
            comment: 'Beautiful watch with a comfortable strap.',
            reviewDate: new Date('2024-03-12'),
          },
        ],
      },

      // ==================== ELECTRONICS ====================
      {
        id: '7',
        name: 'Wireless Headphones',
        description:
          'Over-ear headphones with active noise cancellation and immersive sound quality.',
        price: 129.99,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        rating: 4.5,
        reviewCount: 2,
        inStock: true,
        category: 'electronics',
        reviews: [
          {
            id: '7-1',
            productId: '7',
            userName: 'David Wilson',
            userImageUrl: 'https://randomuser.me/api/portraits/men/4.jpg',
            rating: 5,
            title: 'Best headphones I have owned',
            comment: 'The sound quality is exceptional and the noise cancellation is top-notch.',
            reviewDate: new Date('2024-03-05'),
          },
          {
            id: '7-2',
            productId: '7',
            userName: 'Sara Mohamed',
            userImageUrl: 'https://randomuser.me/api/portraits/women/5.jpg',
            rating: 4,
            title: 'Very comfortable',
            comment: 'Comfortable to wear but a little heavy.',
            reviewDate: new Date('2024-04-02'),
          },
        ],
      },
      {
        id: '8',
        name: 'Smart 4K TV',
        description:
          '65-inch OLED Smart TV with HDR technology and built-in streaming applications.',
        price: 1299.99,
        imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400',
        rating: 4.7,
        reviewCount: 2,
        inStock: true,
        category: 'electronics',
        reviews: [
          {
            id: '8-1',
            productId: '8',
            userName: 'Omar Hassan',
            userImageUrl: 'https://randomuser.me/api/portraits/men/12.jpg',
            rating: 5,
            title: 'Amazing picture quality',
            comment: 'The colors are clear and bright. Great entertainment experience.',
            reviewDate: new Date('2024-05-20'),
          },
          {
            id: '8-2',
            productId: '8',
            userName: 'Nour Adel',
            userImageUrl: 'https://randomuser.me/api/portraits/women/9.jpg',
            rating: 4,
            title: 'Great TV',
            comment: 'Easy to set up and the apps work perfectly.',
            reviewDate: new Date('2024-06-08'),
          },
        ],
      },
      {
        id: '9',
        name: 'Smart Watch Pro',
        description:
          'Advanced smartwatch with fitness tracking, heart rate monitoring and notifications.',
        price: 179.99,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        rating: 4.6,
        reviewCount: 2,
        inStock: true,
        category: 'electronics',
        reviews: [
          {
            id: '9-1',
            productId: '9',
            userName: 'Adam Johnson',
            userImageUrl: 'https://randomuser.me/api/portraits/men/71.jpg',
            rating: 5,
            title: 'Great smartwatch',
            comment: 'Battery life is impressive and the fitness features are useful.',
            reviewDate: new Date('2024-07-01'),
          },
          {
            id: '9-2',
            productId: '9',
            userName: 'Mariam Khaled',
            userImageUrl: 'https://randomuser.me/api/portraits/women/72.jpg',
            rating: 4,
            title: 'Good features',
            comment: 'Works smoothly and looks beautiful on the wrist.',
            reviewDate: new Date('2024-08-10'),
          },
        ],
      },
      {
        id: '10',
        name: 'Mechanical Gaming Keyboard',
        description:
          'RGB mechanical keyboard with responsive switches and customizable lighting effects.',
        price: 99.99,
        imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400',
        rating: 4.8,
        reviewCount: 2,
        inStock: true,
        category: 'electronics',
        reviews: [
          {
            id: '10-1',
            productId: '10',
            userName: 'Chris Evans',
            userImageUrl: 'https://randomuser.me/api/portraits/men/81.jpg',
            rating: 5,
            title: 'Perfect for gaming',
            comment: 'Amazing typing experience and beautiful RGB lighting.',
            reviewDate: new Date('2024-04-15'),
          },
          {
            id: '10-2',
            productId: '10',
            userName: 'Youssef Ahmed',
            userImageUrl: 'https://randomuser.me/api/portraits/men/82.jpg',
            rating: 5,
            title: 'Excellent keyboard',
            comment: 'The switches feel great and the build quality is solid.',
            reviewDate: new Date('2024-05-18'),
          },
        ],
      },
      {
        id: '11',
        name: 'Wireless Gaming Mouse',
        description:
          'High-precision wireless mouse with adjustable DPI and customizable RGB lighting.',
        price: 54.99,
        imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
        rating: 4.7,
        reviewCount: 2,
        inStock: true,
        category: 'electronics',
        reviews: [
          {
            id: '11-1',
            productId: '11',
            userName: 'Ryan Cooper',
            userImageUrl: 'https://randomuser.me/api/portraits/men/91.jpg',
            rating: 5,
            title: 'Very responsive',
            comment: 'Perfect for competitive gaming. No connection issues.',
            reviewDate: new Date('2024-06-14'),
          },
          {
            id: '11-2',
            productId: '11',
            userName: 'Ali Mahmoud',
            userImageUrl: 'https://randomuser.me/api/portraits/men/92.jpg',
            rating: 4,
            title: 'Great mouse',
            comment: 'Comfortable grip and accurate tracking.',
            reviewDate: new Date('2024-07-20'),
          },
        ],
      },
      {
        id: '12',
        name: 'Portable Bluetooth Speaker',
        description:
          'Compact waterproof Bluetooth speaker with powerful sound and long battery life.',
        price: 69.99,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
        rating: 4.4,
        reviewCount: 2,
        inStock: false,
        category: 'electronics',
        reviews: [
          {
            id: '12-1',
            productId: '12',
            userName: 'Tom Anderson',
            userImageUrl: 'https://randomuser.me/api/portraits/men/101.jpg',
            rating: 5,
            title: 'Powerful sound',
            comment: 'Small speaker with surprisingly powerful bass.',
            reviewDate: new Date('2024-03-22'),
          },
          {
            id: '12-2',
            productId: '12',
            userName: 'Hana Mostafa',
            userImageUrl: 'https://randomuser.me/api/portraits/women/102.jpg',
            rating: 4,
            title: 'Great for travel',
            comment: 'Easy to carry and battery lasts a long time.',
            reviewDate: new Date('2024-04-17'),
          },
        ],
      },

      // ==================== HOME ====================
      {
        id: '13',
        name: 'Modern Table Lamp',
        description:
          'Minimalist bedside lamp with warm lighting, perfect for bedrooms and living rooms.',
        price: 44.99,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
        rating: 4.6,
        reviewCount: 2,
        inStock: true,
        category: 'home',
        reviews: [
          {
            id: '13-1',
            productId: '13',
            userName: 'Emma White',
            userImageUrl: 'https://randomuser.me/api/portraits/women/31.jpg',
            rating: 5,
            title: 'Beautiful lamp',
            comment: 'Adds a lovely atmosphere to my bedroom.',
            reviewDate: new Date('2024-05-09'),
          },
          {
            id: '13-2',
            productId: '13',
            userName: 'Mona Ibrahim',
            userImageUrl: 'https://randomuser.me/api/portraits/women/32.jpg',
            rating: 4,
            title: 'Nice design',
            comment: 'Simple and elegant. Works perfectly.',
            reviewDate: new Date('2024-06-12'),
          },
        ],
      },
      {
        id: '14',
        name: 'Ceramic Coffee Mug',
        description: 'Elegant ceramic coffee mug with a comfortable handle and minimalist design.',
        price: 19.99,
        imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
        rating: 4.5,
        reviewCount: 2,
        inStock: true,
        category: 'home',
        reviews: [
          {
            id: '14-1',
            productId: '14',
            userName: 'John Smith',
            userImageUrl: 'https://randomuser.me/api/portraits/men/21.jpg',
            rating: 5,
            title: 'My favorite mug',
            comment: 'Beautiful finish and perfect size for my morning coffee.',
            reviewDate: new Date('2024-02-18'),
          },
          {
            id: '14-2',
            productId: '14',
            userName: 'Salma Ahmed',
            userImageUrl: 'https://randomuser.me/api/portraits/women/22.jpg',
            rating: 4,
            title: 'Simple and elegant',
            comment: 'Good quality ceramic and easy to clean.',
            reviewDate: new Date('2024-03-20'),
          },
        ],
      },
      {
        id: '15',
        name: 'Modern Office Chair',
        description:
          'Ergonomic office chair with adjustable height and comfortable padded seating.',
        price: 189.99,
        imageUrl: 'https://m.media-amazon.com/images/I/51AoV75vNZL.jpg',
        rating: 4.7,
        reviewCount: 2,
        inStock: true,
        category: 'home',
        reviews: [
          {
            id: '15-1',
            productId: '15',
            userName: 'Peter Parker',
            userImageUrl: 'https://randomuser.me/api/portraits/men/41.jpg',
            rating: 5,
            title: 'Very comfortable chair',
            comment: 'I spend hours working and this chair makes a huge difference.',
            reviewDate: new Date('2024-07-14'),
          },
          {
            id: '15-2',
            productId: '15',
            userName: 'Ahmed Samy',
            userImageUrl: 'https://randomuser.me/api/portraits/men/42.jpg',
            rating: 4,
            title: 'Good office chair',
            comment: 'Easy to assemble and comfortable for daily use.',
            reviewDate: new Date('2024-08-19'),
          },
        ],
      },
      {
        id: '16',
        name: 'Decorative Wall Clock',
        description:
          'Contemporary wall clock with a clean design suitable for any modern interior.',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400',
        rating: 4.3,
        reviewCount: 2,
        inStock: true,
        category: 'home',
        reviews: [
          {
            id: '16-1',
            productId: '16',
            userName: 'George Martin',
            userImageUrl: 'https://randomuser.me/api/portraits/men/55.jpg',
            rating: 4,
            title: 'Looks great',
            comment: 'Beautiful addition to my living room.',
            reviewDate: new Date('2024-04-11'),
          },
          {
            id: '16-2',
            productId: '16',
            userName: 'Dina Hassan',
            userImageUrl: 'https://randomuser.me/api/portraits/women/56.jpg',
            rating: 5,
            title: 'Love the design',
            comment: 'Minimalist and elegant. Exactly what I wanted.',
            reviewDate: new Date('2024-05-16'),
          },
        ],
      },
      {
        id: '17',
        name: 'Soft Throw Blanket',
        description: 'Ultra-soft decorative blanket perfect for relaxing on the sofa or bed.',
        price: 32.99,
        imageUrl: 'https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=400',
        rating: 4.8,
        reviewCount: 2,
        inStock: true,
        category: 'home',
        reviews: [
          {
            id: '17-1',
            productId: '17',
            userName: 'Olivia Green',
            userImageUrl: 'https://randomuser.me/api/portraits/women/61.jpg',
            rating: 5,
            title: 'So soft!',
            comment: 'Very comfortable and perfect for cold evenings.',
            reviewDate: new Date('2024-09-01'),
          },
          {
            id: '17-2',
            productId: '17',
            userName: 'Nadia Samir',
            userImageUrl: 'https://randomuser.me/api/portraits/women/62.jpg',
            rating: 5,
            title: 'Great quality',
            comment: 'Beautiful color and feels very soft.',
            reviewDate: new Date('2024-09-10'),
          },
        ],
      },
      {
        id: '18',
        name: 'Stainless Steel Water Bottle',
        description: 'Insulated reusable bottle designed to keep beverages hot or cold for hours.',
        price: 24.99,
        imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
        rating: 4.6,
        reviewCount: 2,
        inStock: false,
        category: 'home',
        reviews: [
          {
            id: '18-1',
            productId: '18',
            userName: 'Mark Lewis',
            userImageUrl: 'https://randomuser.me/api/portraits/men/65.jpg',
            rating: 5,
            title: 'Keeps drinks cold',
            comment: 'Excellent insulation and very convenient to carry.',
            reviewDate: new Date('2024-06-05'),
          },
          {
            id: '18-2',
            productId: '18',
            userName: 'Farah Ali',
            userImageUrl: 'https://randomuser.me/api/portraits/women/66.jpg',
            rating: 4,
            title: 'Very useful',
            comment: 'Good size and beautiful design.',
            reviewDate: new Date('2024-07-08'),
          },
        ],
      },

      // ==================== SPORTS ====================
      {
        id: '19',
        name: 'Professional Football',
        description: 'Durable professional football designed for training and competitive matches.',
        price: 49.99,
        imageUrl:
          'https://assets.adidas.com/images/w_940%2Cf_auto%2Cq_auto/c77d0a64dea1443d853ac80822e8f32e_9366/IN7018_HM8.jpg',
        rating: 4.7,
        reviewCount: 2,
        inStock: true,
        category: 'sports',
        reviews: [
          {
            id: '19-1',
            productId: '19',
            userName: 'Mohamed Salah',
            userImageUrl: 'https://randomuser.me/api/portraits/men/15.jpg',
            rating: 5,
            title: 'Excellent football',
            comment: 'Great grip and durability. Perfect for regular training.',
            reviewDate: new Date('2024-05-12'),
          },
          {
            id: '19-2',
            productId: '19',
            userName: 'Ahmed Fathy',
            userImageUrl: 'https://randomuser.me/api/portraits/men/16.jpg',
            rating: 4,
            title: 'Good quality',
            comment: 'Works perfectly on different playing surfaces.',
            reviewDate: new Date('2024-06-20'),
          },
        ],
      },
      {
        id: '20',
        name: 'Adjustable Dumbbells',
        description: 'Space-saving adjustable dumbbell set suitable for home strength training.',
        price: 149.99,
        imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400',
        rating: 4.8,
        reviewCount: 2,
        inStock: true,
        category: 'sports',
        reviews: [
          {
            id: '20-1',
            productId: '20',
            userName: 'Robert King',
            userImageUrl: 'https://randomuser.me/api/portraits/men/25.jpg',
            rating: 5,
            title: 'Perfect for home workouts',
            comment: 'Easy to adjust and saves a lot of space.',
            reviewDate: new Date('2024-03-19'),
          },
          {
            id: '20-2',
            productId: '20',
            userName: 'Tarek Mahmoud',
            userImageUrl: 'https://randomuser.me/api/portraits/men/26.jpg',
            rating: 5,
            title: 'Solid equipment',
            comment: 'Great build quality and comfortable handles.',
            reviewDate: new Date('2024-04-25'),
          },
        ],
      },
      {
        id: '21',
        name: 'Yoga Exercise Mat',
        description: 'Non-slip yoga mat with extra cushioning for yoga, stretching and fitness.',
        price: 29.99,
        imageUrl: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400',
        rating: 4.5,
        reviewCount: 2,
        inStock: true,
        category: 'sports',
        reviews: [
          {
            id: '21-1',
            productId: '21',
            userName: 'Anna Smith',
            userImageUrl: 'https://randomuser.me/api/portraits/women/35.jpg',
            rating: 5,
            title: 'Great yoga mat',
            comment: 'Comfortable and provides excellent grip.',
            reviewDate: new Date('2024-06-10'),
          },
          {
            id: '21-2',
            productId: '21',
            userName: 'Mariam Omar',
            userImageUrl: 'https://randomuser.me/api/portraits/women/36.jpg',
            rating: 4,
            title: 'Good for beginners',
            comment: 'Perfect thickness and easy to roll up.',
            reviewDate: new Date('2024-07-15'),
          },
        ],
      },
      {
        id: '22',
        name: 'Sports Gym Bag',
        description:
          'Spacious gym bag with separate shoe compartment and adjustable shoulder strap.',
        price: 44.99,
        imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        rating: 4.4,
        reviewCount: 2,
        inStock: true,
        category: 'sports',
        reviews: [
          {
            id: '22-1',
            productId: '22',
            userName: 'Ryan Adams',
            userImageUrl: 'https://randomuser.me/api/portraits/men/75.jpg',
            rating: 5,
            title: 'Very spacious',
            comment: 'Fits all my gym essentials with room to spare.',
            reviewDate: new Date('2024-05-14'),
          },
          {
            id: '22-2',
            productId: '22',
            userName: 'Hassan Ali',
            userImageUrl: 'https://randomuser.me/api/portraits/men/76.jpg',
            rating: 4,
            title: 'Good gym bag',
            comment: 'Durable material and comfortable to carry.',
            reviewDate: new Date('2024-06-18'),
          },
        ],
      },
      {
        id: '23',
        name: 'Fitness Resistance Bands',
        description:
          'Set of resistance bands with multiple resistance levels for full-body workouts.',
        price: 19.99,
        imageUrl: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400',
        rating: 4.6,
        reviewCount: 2,
        inStock: true,
        category: 'sports',
        reviews: [
          {
            id: '23-1',
            productId: '23',
            userName: 'Laura White',
            userImageUrl: 'https://randomuser.me/api/portraits/women/85.jpg',
            rating: 5,
            title: 'Great workout equipment',
            comment: 'Different resistance levels make workouts more effective.',
            reviewDate: new Date('2024-04-05'),
          },
          {
            id: '23-2',
            productId: '23',
            userName: 'Yasmin Adel',
            userImageUrl: 'https://randomuser.me/api/portraits/women/86.jpg',
            rating: 4,
            title: 'Useful and affordable',
            comment: 'Easy to use and perfect for home exercises.',
            reviewDate: new Date('2024-05-07'),
          },
        ],
      },
      {
        id: '24',
        name: 'Cycling Helmet',
        description:
          'Lightweight protective cycling helmet with adjustable straps and ventilation.',
        price: 59.99,
        imageUrl:
          'https://www.segmind.com/_next/image?q=75&url=https%3A%2F%2Fsegmind-inference-inputs.s3.amazonaws.com%2Fbb102290-c418-4333-8cb0-d56214208ebb-3874830c-ee8a-40a6-aa2a-82023bdb391e.jpg&w=1080',
        rating: 4.7,
        reviewCount: 2,
        inStock: false,
        category: 'sports',
        reviews: [
          {
            id: '24-1',
            productId: '24',
            userName: 'Daniel Brown',
            userImageUrl: 'https://randomuser.me/api/portraits/men/87.jpg',
            rating: 5,
            title: 'Comfortable helmet',
            comment: 'Lightweight and fits securely. Great for cycling.',
            reviewDate: new Date('2024-07-09'),
          },
          {
            id: '24-2',
            productId: '24',
            userName: 'Peter Ahmed',
            userImageUrl: 'https://randomuser.me/api/portraits/men/88.jpg',
            rating: 4,
            title: 'Good protection',
            comment: 'Comfortable straps and good ventilation.',
            reviewDate: new Date('2024-08-11'),
          },
        ],
      },

      // ==================== BOOKS ====================
      {
        id: '25',
        name: 'The Psychology of Money',
        description:
          'Timeless lessons about wealth, greed, happiness and making better financial decisions.',
        price: 18.99,
        imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        rating: 4.9,
        reviewCount: 2,
        inStock: true,
        category: 'books',
        reviews: [
          {
            id: '25-1',
            productId: '25',
            userName: 'Jack Wilson',
            userImageUrl: 'https://randomuser.me/api/portraits/men/91.jpg',
            rating: 5,
            title: 'A life-changing book',
            comment: 'Simple lessons that completely changed how I think about money.',
            reviewDate: new Date('2024-03-11'),
          },
          {
            id: '25-2',
            productId: '25',
            userName: 'Omar Khaled',
            userImageUrl: 'https://randomuser.me/api/portraits/men/92.jpg',
            rating: 5,
            title: 'Must read',
            comment: 'Easy to understand and full of valuable financial insights.',
            reviewDate: new Date('2024-04-13'),
          },
        ],
      },
      {
        id: '26',
        name: 'Atomic Habits',
        description:
          'An easy and proven way to build good habits and break bad ones by James Clear.',
        price: 21.99,
        imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
        rating: 4.9,
        reviewCount: 2,
        inStock: true,
        category: 'books',
        reviews: [
          {
            id: '26-1',
            productId: '26',
            userName: 'Emily Davis',
            userImageUrl: 'https://randomuser.me/api/portraits/women/91.jpg',
            rating: 5,
            title: 'Amazing book',
            comment: 'Practical advice that helped me improve my daily routine.',
            reviewDate: new Date('2024-02-08'),
          },
          {
            id: '26-2',
            productId: '26',
            userName: 'Mostafa Adel',
            userImageUrl: 'https://randomuser.me/api/portraits/men/93.jpg',
            rating: 5,
            title: 'Highly recommended',
            comment: 'One of the best books I have read about personal development.',
            reviewDate: new Date('2024-03-17'),
          },
        ],
      },
      {
        id: '27',
        name: 'Clean Code',
        description: 'A handbook of agile software craftsmanship by Robert C. Martin.',
        price: 34.99,
        imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400',
        rating: 4.8,
        reviewCount: 2,
        inStock: true,
        category: 'books',
        reviews: [
          {
            id: '27-1',
            productId: '27',
            userName: 'Alex Johnson',
            userImageUrl: 'https://randomuser.me/api/portraits/men/94.jpg',
            rating: 5,
            title: 'Essential for developers',
            comment: 'Great explanations and practical examples of writing clean code.',
            reviewDate: new Date('2024-05-01'),
          },
          {
            id: '27-2',
            productId: '27',
            userName: 'Karim Ahmed',
            userImageUrl: 'https://randomuser.me/api/portraits/men/95.jpg',
            rating: 4,
            title: 'Very informative',
            comment: 'A valuable reference for every software developer.',
            reviewDate: new Date('2024-06-09'),
          },
        ],
      },
      {
        id: '28',
        name: 'The Alchemist',
        description:
          'An inspiring novel about following your dreams and discovering your personal legend.',
        price: 16.99,
        imageUrl: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400',
        rating: 4.7,
        reviewCount: 2,
        inStock: true,
        category: 'books',
        reviews: [
          {
            id: '28-1',
            productId: '28',
            userName: 'Sophia Miller',
            userImageUrl: 'https://randomuser.me/api/portraits/women/95.jpg',
            rating: 5,
            title: 'Beautiful story',
            comment: 'A wonderful reminder to follow your dreams.',
            reviewDate: new Date('2024-04-21'),
          },
          {
            id: '28-2',
            productId: '28',
            userName: 'Ahmed Nabil',
            userImageUrl: 'https://randomuser.me/api/portraits/men/96.jpg',
            rating: 4,
            title: 'Enjoyable read',
            comment: 'Simple writing with a meaningful message.',
            reviewDate: new Date('2024-05-24'),
          },
        ],
      },
      {
        id: '29',
        name: 'The Pragmatic Programmer',
        description:
          'Your journey to mastery in software development with practical programming techniques.',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400',
        rating: 4.8,
        reviewCount: 2,
        inStock: true,
        category: 'books',
        reviews: [
          {
            id: '29-1',
            productId: '29',
            userName: 'Daniel Wilson',
            userImageUrl: 'https://randomuser.me/api/portraits/men/97.jpg',
            rating: 5,
            title: 'A must-have for programmers',
            comment: 'Packed with useful advice that applies to real software projects.',
            reviewDate: new Date('2024-06-03'),
          },
          {
            id: '29-2',
            productId: '29',
            userName: 'Youssef Hassan',
            userImageUrl: 'https://randomuser.me/api/portraits/men/98.jpg',
            rating: 4,
            title: 'Great technical book',
            comment: 'Helped me improve my approach to software engineering.',
            reviewDate: new Date('2024-07-07'),
          },
        ],
      },
      {
        id: '30',
        name: 'Rich Dad Poor Dad',
        description:
          'A personal finance classic exploring financial education and different approaches to wealth.',
        price: 17.99,
        imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400',
        rating: 4.6,
        reviewCount: 2,
        inStock: false,
        category: 'books',
        reviews: [
          {
            id: '30-1',
            productId: '30',
            userName: 'Robert Davis',
            userImageUrl: 'https://randomuser.me/api/portraits/men/99.jpg',
            rating: 5,
            title: 'Eye-opening book',
            comment: 'Changed my perspective on saving, investing and financial education.',
            reviewDate: new Date('2024-02-14'),
          },
          {
            id: '30-2',
            productId: '30',
            userName: 'Mina George',
            userImageUrl: 'https://randomuser.me/api/portraits/men/100.jpg',
            rating: 4,
            title: 'Worth reading',
            comment: 'Interesting ideas and an easy reading experience.',
            reviewDate: new Date('2024-03-28'),
          },
        ],
      },
    ],

    category: 'all',
    wishlistItems: [],
    cartItems: [],
    user: undefined,
    loading: false,
    selectedProductId: undefined,
    writeReview: false,
  } as EcommerceState),
  // withStorageSync({
  //   key: 'modern-store',
  //   select: ({ wishlistItems, cartItems, user }) => ({ wishlistItems, cartItems, user }),
  // }),
  withComputed(({ category, selectedProductId, products, wishlistItems, cartItems }) => ({
    filteredProducts: computed(() => {
      if (category() === 'all') return products();

      return products().filter((p) => p.category === category().toLocaleLowerCase());
    }),
    wishlistCount: computed(() => wishlistItems().length),
    cartCount: computed(() => cartItems().reduce((acc, item) => acc + item.quantity, 0)),
    selectedProduct: computed(() => products().find((p) => p.id === selectedProductId())),
  })),

  withMethods(
    (
      store,
      router = inject(Router),
      toaster = inject(Toaster),
      matDialog = inject(MatDialog),
      seoManager = inject(SeoManager),
    ) => ({
      setCategory: signalMethod<string>((category: string) => {
        patchState(store, { category });
      }),
      setProductSeoTags: signalMethod<Product | undefined>((product) => {
        if (!product) return;
        seoManager.updateSeoTags({
          title: product.name,
          description: product.description,
          image: product.imageUrl,
          type: 'product',
        });
      }),
      setProductId: signalMethod<string>((productId: string) => {
        patchState(store, { selectedProductId: productId });
      }),
      setProductsListSeoTags: signalMethod<string | undefined>((category) => {
        const categoryName = category
          ? category.charAt(0).toUpperCase() + category.slice(1)
          : 'All Products';
        const description = category
          ? `Browse our collection of ${category} products`
          : 'Browse our collection of products';
        seoManager.updateSeoTags({
          title: categoryName,
          description,
        });
      }),

      addToWishlist: (product: Product) => {
        const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
          if (!draft.find((p) => p.id === product.id)) {
            draft.push(product);
          }
        });

        patchState(store, { wishlistItems: updatedWishlistItems });
        toaster.success('Product added to Wishlist');
      },

      removeFromWishlist: (product: Product) => {
        patchState(store, {
          wishlistItems: store.wishlistItems().filter((p) => p.id !== product.id),
        });
        toaster.success('Product Removed from the Wishlist');
      },

      clearWishlist: () => {
        patchState(store, { wishlistItems: [] });
      },
      addToCart: (product: Product, quantity = 1) => {
        const exisitingItemIndex = store.cartItems().findIndex((i) => i.product.id === product.id);

        const updateCartItems = produce(store.cartItems(), (draft) => {
          if (exisitingItemIndex !== -1) {
            draft[exisitingItemIndex].quantity += quantity;
            return;
          }
          draft.push({
            product,
            quantity,
          });
        });

        patchState(store, { cartItems: updateCartItems });
        toaster.success(
          exisitingItemIndex !== -1 ? 'Product Added Again' : 'Product Added To The Cart',
        );
      },

      setItemQuantity(params: { productId: string; quantity: number }) {
        const index = store.cartItems().findIndex((c) => c.product.id === params.productId);
        const updated = produce(store.cartItems(), (draft) => {
          draft[index].quantity = params.quantity;
        });
        patchState(store, { cartItems: updated });
      },

      addAllWishlistToCart: () => {
        const updatedCartItems = produce(store.cartItems(), (draft) => {
          store.wishlistItems().forEach((p) => {
            if (!draft.find((c) => c.product.id === p.id)) {
              draft.push({ product: p, quantity: 1 });
            }
          });
        });
        patchState(store, { cartItems: updatedCartItems, wishlistItems: [] });
      },

      moveToWishlist: (product: Product) => {
        const updatedCartItems = store.cartItems().filter((p) => p.product.id !== product.id);
        const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
          if (!draft.find((p) => p.id === product.id)) {
            draft.push(product);
          }
        });
        patchState(store, { cartItems: updatedCartItems, wishlistItems: updatedWishlistItems });
      },

      removeFromCart: (product: Product) => {
        patchState(store, {
          cartItems: store.cartItems().filter((c) => c.product.id !== product.id),
        });
      },
      proceedToCheckout: () => {
        if (!store.user()) {
          matDialog.open(SignInDialog, {
            disableClose: true,
            data: {
              checkout: true,
            },
          });
          return;
        }
        router.navigate(['/checkout']);
        toaster.success('Processing to checkout');
      },

      placeOrder: async () => {
        patchState(store, { loading: true });

        const user = store.user();

        if (!user) {
          toaster.error('please login before placing order');
          patchState(store, { loading: false });
          return;
        }

        const order: Order = {
          id: crypto.randomUUID(),
          userId: user.id,
          total: Math.round(
            store.cartItems().reduce((acc, item) => acc + item.quantity * item.product.price, 0),
          ),
          items: store.cartItems(),
          paymentStatus: 'success',
        };

        await new Promise((resolve) => setTimeout(resolve, 1000));
        patchState(store, { loading: false, cartItems: [] });
        router.navigate(['order-success']);
      },

      signIn: ({ email, password, checkout, dialogId }: SignInParams) => {
        patchState(store, {
          user: {
            id: '1',
            email,
            name: 'Kareem Ahmed',
            imageUrl: 'https://randomuser.me/api/portraits/men/7.jpg',
          },
        });
        matDialog.getDialogById(dialogId)?.close();
        if (checkout) {
          router.navigate(['/checkout']);
        }
      },

      signUp: ({ email, password, name, checkout, dialogId }: SignUpParams) => {
        patchState(store, {
          user: {
            id: '1',
            email,
            name: 'Kareem Ahmed',
            imageUrl: 'https://randomuser.me/api/portraits/men/7.jpg',
          },
        });
        matDialog.getDialogById(dialogId)?.close();
        if (checkout) {
          router.navigate(['/checkout']);
        }
      },

      signOut: () => {
        patchState(store, { user: undefined });
      },

      showWriteReview: () => {
        patchState(store, { writeReview: true });
      },

      hideWriteReview: () => {
        patchState(store, { writeReview: false });
      },

      addReview: async ({ title, comment, rating }: AddReviewParams) => {
        patchState(store, { loading: true });
        const product = store.products().find((p) => p.id === store.selectedProductId());
        if (!product) {
          patchState(store, { loading: false });
          return;
        }
        const review: UserReview = {
          id: crypto.randomUUID(),
          title,
          comment,
          rating,
          productId: product.id,
          userName: store.user()?.name || '',
          userImageUrl: store.user()?.imageUrl || '',
          reviewDate: new Date(),
        };

        const updatedProducts = produce(store.products(), (draft) => {
          const index = draft.findIndex((p) => p.id === product.id);
          draft[index].reviews.push(review);
          draft[index].rating =
            Math.round(
              (draft[index].reviews.reduce((acc, r) => acc + r.rating, 0) /
                draft[index].reviews.length) *
                10,
            ) / 10;
          draft[index].reviewCount = draft[index].reviews.length;
        });
        await new Promise((resolve) => setTimeout(resolve, 1000));
        patchState(store, { loading: false, products: updatedProducts, writeReview: false });
      },
    }),
  ),
);
