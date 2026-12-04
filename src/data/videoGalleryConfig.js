import vizagCityDiscoveryVideo from '../assets/videos/vizag-city-discovery.mp4';
import tasteOfVizagVideo from '../assets/videos/taste-of-vizag.mp4';
import waltairShoppingComedyVideo from '../assets/videos/waltair-shopping-comedy.mp4';
import coastalStyleHaulVideo from '../assets/videos/coastal-style-haul.mp4';

import cityDiscoveryThumb from '../assets/thumbnails/city-discovery.jpg';
import foodLifestyleThumb from '../assets/thumbnails/food-lifestyle.jpg';
import shoppingComedyThumb from '../assets/thumbnails/shopping-comedy.jpg';
import fashionRetailThumb from '../assets/thumbnails/fashion-retail.jpg';

/**
 * FEATURED CREATOR GALLERY — OFFICIAL MY CITY COUPONS VIDEO CAMPAIGN
 * ---------------------------------------------------------------------------
 * Single source of truth: https://mycitycoupons.in/
 * All participating businesses, published offers, consumer app screens, and
 * branding in these videos come directly from the official platform.
 */

export const GALLERY_CATEGORIES = [
  'All',
  'City Discovery',
  'Food & Lifestyle',
  'Comedy & Shopping',
  'Fashion & Retail',
];

export const VIDEO_GALLERY_ITEMS = [
  {
    id: 'vizag-city-discovery',
    creator: '@vizag.frames',
    title: 'Your City. Your Offers.',
    category: 'City Discovery',
    duration: '0:36',
    videoUrl: vizagCityDiscoveryVideo,
    poster: cityDiscoveryThumb,
    description:
      'Introduces My City Coupons, location-based nearby offer discovery, 12+ local categories, and verified offers across Visakhapatnam.',
    offers: ['Location-Based Nearby Discovery', 'Verified Offers Before Publication'],
  },
  {
    id: 'taste-of-vizag',
    creator: '@tasteofvizag',
    title: 'Your Next Food Stop Comes with a Deal',
    category: 'Food & Lifestyle',
    duration: '0:36',
    videoUrl: tasteOfVizagVideo,
    poster: foodLifestyleThumb,
    description:
      'Showcases verified local cafe and dining discounts published on My City Coupons for Vizag food lovers.',
    offers: [
      'Sweet Vintage — ₹200 OFF on ₹1,000+',
      'Hotel Ambicas Grand — 15% OFF Dining Bill',
    ],
  },
  {
    id: 'waltair-shopping-comedy',
    creator: '@waltair.skits',
    title: 'Why Pay Full Price Without Checking?',
    category: 'Comedy & Shopping',
    duration: '0:36',
    videoUrl: waltairShoppingComedyVideo,
    poster: shoppingComedyThumb,
    description:
      'Two friends plan a shopping trip — one skips checking coupons while the other unlocks verified store deals on My City Coupons.',
    offers: [
      'M&S — ₹1,500 OFF on ₹5,999',
      'APCO Fabrics — ₹300 OFF on ₹2,000+',
      'Shree Jewellery — 10% OFF Making Charges',
    ],
  },
  {
    id: 'coastal-style-haul',
    creator: '@coastal.edits',
    title: 'Discover Local Brands. Unlock Better Deals.',
    category: 'Fashion & Retail',
    duration: '0:36',
    videoUrl: coastalStyleHaulVideo,
    poster: fashionRetailThumb,
    description:
      'Highlights Vizag boutiques, fashion stores, and textile partners offering verified savings on My City Coupons.',
    offers: [
      "Arshi's Design Studio — 20% OFF Boutique Collection",
      'NUA — ₹500 OFF on ₹2,500+',
      'Sri Ravindra Textiles — ₹500 OFF on ₹3,000+',
    ],
  },
];
