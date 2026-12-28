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

export type EcommerceState = {
  products: Product[];
  category: string;
  wishlistItems: Product[];
  cartItems: CartItem[];
  user: User | undefined;
selectedProductId:string |undefined ;
  loading: boolean;
};

export const EcommerceStore = signalStore(
  {
    providedIn: 'root',
  },
  withState({
    products: [
      {
        id: '1',
        name: 'Wireless Noise-Cancelling Headphones',
        description:
          'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
        price: 299.99,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        rating: 4.8,
        reviewCount: 126,
        inStock: true,
        category: 'electronics',
      },
      {
        id: '2',
        name: 'Smart Watch Series 9',
        description: 'Advanced smartwatch with fitness tracking, heart rate monitoring and GPS.',
        price: 199.99,
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        rating: 4.6,
        reviewCount: 89,
        inStock: true,
        category: 'electronics',
      },
      {
        id: '3',
        name: 'Mechanical Gaming Keyboard',
        description: 'RGB mechanical keyboard with customizable lighting and tactile switches.',
        price: 89.99,
        imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
        rating: 4.7,
        reviewCount: 54,
        inStock: true,
        category: 'electronics',
      },
      {
        id: '4',
        name: 'Wireless Gaming Mouse',
        description:
          'Ergonomic gaming mouse with adjustable DPI and ultra-fast wireless connectivity.',
        price: 59.99,
        imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
        rating: 4.5,
        reviewCount: 72,
        inStock: false,
        category: 'electronics',
      },
      {
        id: '5',
        name: 'Portable Bluetooth Speaker',
        description: 'Compact waterproof speaker with powerful bass and 20-hour battery life.',
        price: 74.99,
        imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
        rating: 4.4,
        reviewCount: 38,
        inStock: true,
        category: 'electronics',
      },

      // Fashion
      {
        id: '6',
        name: 'Classic White Sneakers',
        description:
          'Minimalist everyday sneakers featuring comfortable cushioning and durable materials.',
        price: 79.99,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        rating: 4.7,
        reviewCount: 112,
        inStock: true,
        category: 'fashion',
      },
      {
        id: '7',
        name: 'Premium Leather Backpack',
        description:
          'Stylish leather backpack with multiple compartments and a spacious laptop section.',
        price: 119.99,
        imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
        rating: 4.6,
        reviewCount: 45,
        inStock: true,
        category: 'fashion',
      },
      {
        id: '8',
        name: 'Classic Wrist Watch',
        description:
          'Elegant analog wristwatch with a stainless steel case and genuine leather strap.',
        price: 149.99,
        imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500',
        rating: 4.9,
        reviewCount: 67,
        inStock: true,
        category: 'fashion',
      },

      // Home & Living
      {
        id: '9',
        name: 'Modern Table Lamp',
        description:
          'Contemporary bedside lamp providing warm ambient lighting for your living space.',
        price: 49.99,
        imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
        rating: 4.3,
        reviewCount: 29,
        inStock: true,
        category: 'home',
      },
      {
        id: '10',
        name: 'Minimalist Coffee Table',
        description: 'Modern wooden coffee table designed to complement contemporary interiors.',
        price: 189.99,
        imageUrl: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500',
        rating: 4.5,
        reviewCount: 31,
        inStock: false,
        category: 'home',
      },
      {
        id: '11',
        name: 'Ceramic Coffee Mug Set',
        description: 'Set of four elegant ceramic mugs perfect for coffee, tea and everyday use.',
        price: 24.99,
        imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500',
        rating: 4.6,
        reviewCount: 94,
        inStock: true,
        category: 'home',
      },

      // Sports
      {
        id: '12',
        name: 'Professional Running Shoes',
        description:
          'Lightweight running shoes featuring breathable mesh and responsive cushioning.',
        price: 109.99,
        imageUrl: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500',
        rating: 4.8,
        reviewCount: 153,
        inStock: true,
        category: 'sports',
      },
      {
        id: '13',
        name: 'Fitness Training Dumbbells',
        description:
          'Durable adjustable dumbbells suitable for strength training and home workouts.',
        price: 69.99,
        imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500',
        rating: 4.4,
        reviewCount: 41,
        inStock: true,
        category: 'sports',
      },

      // Books
      {
        id: '14',
        name: 'The Psychology of Money',
        description:
          'An insightful book exploring the relationship between money, behavior and financial decisions.',
        price: 15.99,
        imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
        rating: 4.9,
        reviewCount: 215,
        inStock: true,
        category: 'books',
      },
      {
        id: '15',
        name: 'Atomic Habits',
        description:
          'A practical guide to building good habits, breaking bad ones and achieving lasting improvement.',
        price: 18.99,
        imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
        rating: 4.8,
        reviewCount: 187,
        inStock: true,
        category: 'books',
      },
      {
        id: '16',
        name: 'Ultra HD 4K Monitor',
        description:
          '27-inch 4K UHD monitor with vibrant colors, thin bezels and adjustable stand.',
        price: 349.99,
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
        rating: 4.7,
        reviewCount: 83,
        inStock: true,
        category: 'electronics',
      },
      {
        id: '17',
        name: 'Wireless Earbuds Pro',
        description:
          'Compact wireless earbuds with crystal-clear audio, noise cancellation and charging case.',
        price: 129.99,
        imageUrl: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500',
        rating: 4.5,
        reviewCount: 106,
        inStock: true,
        category: 'electronics',
      },
      {
        id: '18',
        name: 'Digital Camera',
        description:
          'High-resolution digital camera with advanced autofocus and professional image quality.',
        price: 599.99,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
        rating: 4.9,
        reviewCount: 48,
        inStock: false,
        category: 'electronics',
      },
      {
        id: '19',
        name: 'Portable Power Bank',
        description: 'High-capacity 20000mAh power bank with fast charging and multiple USB ports.',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500',
        rating: 4.3,
        reviewCount: 61,
        inStock: true,
        category: 'electronics',
      },

      // Fashion
      {
        id: '20',
        name: 'Classic Denim Jacket',
        description:
          'Timeless denim jacket with a comfortable fit, button closure and functional pockets.',
        price: 64.99,
        imageUrl: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500',
        rating: 4.6,
        reviewCount: 78,
        inStock: true,
        category: 'fashion',
      },
      {
        id: '21',
        name: 'Leather Crossbody Bag',
        description:
          'Elegant everyday crossbody bag with adjustable strap and multiple storage compartments.',
        price: 89.99,
        imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500',
        rating: 4.8,
        reviewCount: 92,
        inStock: true,
        category: 'fashion',
      },
      {
        id: '22',
        name: 'Polarized Sunglasses',
        description:
          'Modern polarized sunglasses offering UV protection and a lightweight comfortable frame.',
        price: 34.99,
        imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500',
        rating: 4.4,
        reviewCount: 57,
        inStock: true,
        category: 'fashion',
      },
      {
        id: '23',
        name: 'Casual Cotton Hoodie',
        description:
          'Soft premium cotton hoodie with a relaxed fit, adjustable drawstring and front pocket.',
        price: 44.99,
        imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
        rating: 4.5,
        reviewCount: 119,
        inStock: false,
        category: 'fashion',
      },

      // Home & Living
      {
        id: '24',
        name: 'Modern Office Chair',
        description:
          'Ergonomic office chair with adjustable height, lumbar support and breathable mesh.',
        price: 229.99,
        imageUrl: 'https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=500',
        rating: 4.7,
        reviewCount: 86,
        inStock: true,
        category: 'home',
      },
      {
        id: '25',
        name: 'Stainless Steel Water Bottle',
        description:
          'Insulated reusable water bottle that keeps drinks cold or hot for extended periods.',
        price: 27.99,
        imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
        rating: 4.6,
        reviewCount: 143,
        inStock: true,
        category: 'home',
      },
      {
        id: '26',
        name: 'Decorative Wall Clock',
        description: 'Minimalist wall clock with a silent mechanism and elegant modern design.',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500',
        rating: 4.2,
        reviewCount: 34,
        inStock: false,
        category: 'home',
      },

      // Sports
      {
        id: '27',
        name: 'Professional Yoga Mat',
        description:
          'Non-slip exercise mat with extra cushioning for yoga, stretching and fitness workouts.',
        price: 32.99,
        imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
        rating: 4.8,
        reviewCount: 97,
        inStock: true,
        category: 'sports',
      },
      {
        id: '28',
        name: 'Adjustable Fitness Bench',
        description:
          'Heavy-duty workout bench with multiple incline positions for strength training.',
        price: 159.99,
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500',
        rating: 4.5,
        reviewCount: 42,
        inStock: true,
        category: 'sports',
      },

      // Books
      {
        id: '29',
        name: 'Deep Work',
        description:
          'A practical guide to developing focus and producing meaningful work without distractions.',
        price: 16.99,
        imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500',
        rating: 4.7,
        reviewCount: 132,
        inStock: true,
        category: 'books',
      },
      {
        id: '30',
        name: 'The Alchemist',
        description:
          'An inspiring novel about following your dreams and discovering your personal journey.',
        price: 12.99,
        imageUrl: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500',
        rating: 4.8,
        reviewCount: 201,
        inStock: true,
        category: 'books',
      },
    ],
    category: 'all',
    wishlistItems: [],
    cartItems: [],
    user: undefined,
    loading: false,
    selectedProductId:undefined,
  } as EcommerceState),
  withStorageSync({key:'modern-store',select:({wishlistItems,cartItems,user})=>({wishlistItems,cartItems,user})}),
  withComputed(({ category,selectedProductId, products, wishlistItems, cartItems }) => ({
    filteredProducts: computed(() => {
      if (category() === 'all') return products();

      return products().filter((p) => p.category === category().toLocaleLowerCase());
    }),
    wishlistCount: computed(() => wishlistItems().length),
    cartCount: computed(() => cartItems().reduce((acc, item) => acc + item.quantity, 0)),
    selectedProduct:computed(()=>products().find((p)=>p.id === selectedProductId())),
  })),

  withMethods(
    (store, router = inject(Router), toaster = inject(Toaster), matDialog = inject(MatDialog)) => ({
      setCategory: signalMethod<string>((category: string) => {
        patchState(store, { category });
      }),
      setProductId:signalMethod<string>((productId:string)=>{
        patchState(store,{selectedProductId:productId});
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

      placeOrder:async () => {
        patchState(store, { loading: true });

        const user = store.user();

        if (!user) {
          toaster.error('please login before placing order');
          patchState(store,{loading:false});
          return;
        }

        const order: Order = {
          id: crypto.randomUUID(),
          userId: user.id,
          total: Math.round(store
            .cartItems()
            .reduce((acc, item) => acc + item.quantity * item.product.price, 0)),
          items: store.cartItems(),
          paymentStatus: 'success',
        };

        await new Promise((resolve) => setTimeout(resolve,1000));
        patchState(store,{loading:false,cartItems:[]});
        router.navigate(['order-success']);
      },

      signIn: ({ email, password, checkout, dialogId }: SignInParams) => {
        patchState(store, {
          user: {
            id: '1',
            email,
            name: 'Kareem Ahmed',
            imageUrl: 'https://randomuser.me/api/portraits/men/a.jpg',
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
            imageUrl: 'https://randomuser.me/api/portraits/men/a.jpg',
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
    }),
  ),
);
