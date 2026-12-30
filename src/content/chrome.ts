export type Lang = 'en' | 'bn';

/** The words around every page: header, footer and buttons. The Bangla is a draft until the owner has read it. */
export const chrome = {
  en: {
    skip: 'Skip to the page', home: 'Groupify home', menu: 'Menu', mainNav: 'Main', language: 'Language',
    features: 'Features', safety: 'Safety', help: 'Help', download: 'Download',
    getOnPlay: 'Get it on Google Play', comingSoon: 'Coming soon to Google Play',
    product: 'Product', helpGroup: 'Help', legal: 'Legal', helpCentre: 'Help centre', deleteAccount: 'Delete account', contact: 'Contact',
    privacy: 'Privacy policy', terms: 'Terms', rules: 'Community rules',
    maps: 'Maps in the screenshots:', mapData: 'data from',
    draft: '',
  },
  bn: {
    skip: 'মূল অংশে যান', home: 'Groupify হোম', menu: 'মেনু', mainNav: 'প্রধান', language: 'ভাষা',
    features: 'ফিচার', safety: 'নিরাপত্তা', help: 'সাহায্য', download: 'ডাউনলোড',
    getOnPlay: 'Google Play থেকে নিন', comingSoon: 'শিগগিরই Google Play-তে আসছে',
    product: 'অ্যাপ', helpGroup: 'সাহায্য', legal: 'আইনি তথ্য', helpCentre: 'সাহায্য কেন্দ্র', deleteAccount: 'অ্যাকাউন্ট মুছুন', contact: 'যোগাযোগ',
    privacy: 'গোপনীয়তা নীতি (ইংরেজি)', terms: 'শর্তাবলি (ইংরেজি)', rules: 'কমিউনিটির নিয়ম (ইংরেজি)',
    maps: 'স্ক্রিনশটের মানচিত্র:', mapData: 'তথ্যসূত্র',
    draft: 'এই বাংলা পাতাটি এখনো খসড়া। কোনো পার্থক্য থাকলে ইংরেজি পাতাটিই ঠিক ধরুন।',
  },
} as const;
