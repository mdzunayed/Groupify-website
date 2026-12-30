import type { Lang } from './chrome';

/**
 * Google Play asks for these words where riders decide. They must stay word for word: on Home, in the store description
 * (website/play-console/store-checklist.md) and, before sharing starts, in the app.
 */
export const locationStatement =
  'Groupify collects location data to show you to the riders on your ride, even when the app is in the background or your screen is off. ' +
  'Sharing starts only when you tap On my way, I\'m here, Start Ride, Join Ride or Share. You can stop at any time, and it ends when the ride ends.';

type Item = { title: string; text: string };
export type Home = {
  title: string; description: string;
  hero: { title: string; text: string; how: string; practice: string };
  how: { title: string; steps: [Item, Item, Item]; end: string };
  features: { title: string; live: Item; meet: Item; route: Item; chat: Item; maps: Item; talk: Item };
  safety: { title: string; text: string; open: string; warning: string; link: string };
  location: { title: string; statement: string; more: string; link: string };
  questions: { title: string; items: { q: string; a: string }[] };
  download: { title: string; text: string };
  alt: { home: string; homeDark: string; create: string; route: string; gathering: string; onTheWay: string; liveDay: string; liveNight: string; details: string };
};

export const home: Record<Lang, Home> = {
  en: {
    title: 'Groupify: ride as one group',
    description: 'Plan a motorcycle or bicycle ride, meet up, and see every rider live on one map. An Android app for riding groups, starting in Bangladesh.',
    hero: {
      title: 'Ride as one group.',
      text: 'Plan the ride, meet up, and see every rider live on one map.',
      how: 'How it works',
      practice: 'App screens shown with practice riders.',
    },
    how: {
      title: 'How it works',
      steps: [
        { title: 'Plan the ride', text: 'Pick motorcycle or bicycle, a meeting point, the time to meet and the time to roll out. Everyone in your community sees the ride.' },
        { title: 'Gather', text: 'Riders tap “On my way” and “I\'m here”. You see who has arrived, who is late and who is still on the road.' },
        { title: 'Ride together', text: 'Start the ride and the whole group is on one live map, with the route, the next stop and the distance left.' },
      ],
      end: 'Everyone gets there',
    },
    features: {
      title: 'Made for the road',
      live: { title: 'See who is ahead and who has stopped', text: 'Every rider who shares moves on the same map. Tap one to see how far away they are, and follow them. The map has a day look for strong sun and a night look for dark roads.' },
      meet: { title: 'Nobody asks “where are you?”', text: 'Tap “On my way” and riders who are going see you coming, with about how many minutes are left. Your phone sends no place within 300 metres of where you tapped, so your home stays private.' },
      route: { title: 'One route, with every stop', text: 'Set the meeting point, the tea stop and the destination. The line follows the road and shows the distance between stops. If a leader changes a stop during the ride, everyone\'s map changes too.' },
      chat: { title: 'Ride chat', text: 'Messages stay with the ride. Leaders can send an announcement that stands out.' },
      maps: { title: 'Maps without signal', text: 'Save the map along your route before you leave. It opens when the network does not.' },
      talk: { title: 'Push-to-talk', text: 'Tap to talk to the riders who have the talk screen open. One rider speaks at a time.' },
    },
    safety: {
      title: 'Ask your group for help',
      text: 'SOS alerts the riders on your ride and shows them your last shared location, if you share one. It stays active until a Leader or Co-leader marks it as resolved.',
      open: 'Riders see it when Groupify is open on their phone.',
      warning: 'Groupify is not an emergency service. In an emergency in Bangladesh, call 999.',
      link: 'What SOS can and cannot do',
    },
    location: {
      title: 'Your location, your choice',
      statement: locationStatement,
      more: 'Before the start, “On my way” shows you to the riders who are going and to the ride\'s Leaders and Co-leaders.',
      link: 'Read how Groupify uses location',
    },
    questions: {
      title: 'Questions',
      items: [
        { q: 'Is it free?', a: 'The live map, chat and SOS are free.' },
        { q: 'Which phones does it work on?', a: 'Android comes first. Your phone needs Android 7 or newer.' },
        { q: 'Does it need internet?', a: 'Yes, for live positions, chat and SOS. Without signal, your phone keeps your positions and sends them when the connection is back. You can save the map of a ride before you go.' },
        { q: 'Who sees me?', a: 'During a ride, the riders on that ride. On the way to the meeting point, the riders who are going and the ride\'s Leaders and Co-leaders. Never the public.' },
        { q: 'Is SOS an emergency service?', a: 'No. It alerts riders on your ride through the app and may not arrive without signal. In an emergency in Bangladesh, call 999.' },
      ],
    },
    download: { title: 'Bring your group', text: 'Groupify is for motorcycle and bicycle groups, starting in Bangladesh.' },
    alt: {
      home: 'Groupify home screen in the light theme. The next ride is Mawa Ghat Breakfast, meeting at 6:30 AM at Dhanmondi.',
      homeDark: 'Groupify home screen in the dark theme. The next ride is Mawa Ghat Breakfast, meeting at 6:30 AM at Dhanmondi.',
      create: 'Create Ride screen with the ride type Motorcycle, the meeting point Dhanmondi, meeting at 6:30 AM and rolling out at 7:00 AM.',
      route: 'Route planner with a blue line along the road from Shahbag Circle through a tea stop in Narsingdi to Bhairab Bridge, 91 km.',
      gathering: 'Ride screen while the group gathers. 5 of 8 riders are here, one is running late and two are not here yet.',
      onTheWay: 'Night map with seven riders on the way to the meeting point in Banasree, each with about how many minutes are left.',
      liveDay: 'Live ride map by day. Seven riders are on the map along a blue route, with the next stop 3.7 km away and an SOS button.',
      liveNight: 'Live ride map at night, following one rider who is 740 metres ahead.',
      details: 'Planned ride to Bhairab with the meeting point Shahbag Circle at 6:30 AM and three riders in formation.',
    },
  },
  bn: {
    title: 'Groupify: এক দল হয়ে রাইড করুন',
    description: 'মোটরসাইকেল বা সাইকেল রাইডের পরিকল্পনা করুন, এক জায়গায় জড়ো হোন, আর এক ম্যাপে সব রাইডারকে লাইভ দেখুন। রাইডিং গ্রুপের জন্য Android অ্যাপ, শুরু বাংলাদেশ থেকে।',
    hero: {
      title: 'এক দল হয়ে রাইড করুন।',
      text: 'রাইডের পরিকল্পনা করুন, এক জায়গায় জড়ো হোন, আর এক ম্যাপে সব রাইডারকে লাইভ দেখুন।',
      how: 'কীভাবে কাজ করে',
      practice: 'অ্যাপের স্ক্রিনে অনুশীলনের রাইডার দেখানো হয়েছে।',
    },
    how: {
      title: 'কীভাবে কাজ করে',
      steps: [
        { title: 'রাইডের পরিকল্পনা', text: 'মোটরসাইকেল না সাইকেল, কোথায় ও কখন দেখা হবে আর কখন রওনা, ঠিক করুন। আপনার কমিউনিটির সবাই রাইডটি দেখতে পাবেন।' },
        { title: 'জড়ো হোন', text: 'রাইডাররা “On my way” আর “I\'m here” চাপেন। কে পৌঁছেছেন, কার দেরি হচ্ছে আর কে এখনো পথে, সব দেখতে পাবেন।' },
        { title: 'একসঙ্গে চলুন', text: 'রাইড শুরু করুন। পুরো দল এক লাইভ ম্যাপে, সঙ্গে রুট, পরের স্টপ আর বাকি দূরত্ব।' },
      ],
      end: 'সবাই পৌঁছে যান',
    },
    features: {
      title: 'পথের জন্যই তৈরি',
      live: { title: 'কে সামনে, কে থেমেছেন, দেখে নিন', text: 'যাঁরা লোকেশন শেয়ার করেন, সবাই একই ম্যাপে চলেন। কারও ওপর চাপ দিলে দেখবেন তিনি কত দূরে, চাইলে ম্যাপ তাঁকে অনুসরণ করবে। কড়া রোদের জন্য দিনের ম্যাপ, অন্ধকার রাস্তার জন্য রাতের ম্যাপ।' },
      meet: { title: '“কোথায় তুমি?” আর জিজ্ঞেস করতে হবে না', text: '“On my way” চাপলে যাঁরা যাচ্ছেন তাঁরা দেখবেন আপনি আসছেন, আর আনুমানিক কত মিনিট বাকি। যেখানে চাপ দিয়েছেন তার ৩০০ মিটারের মধ্যে ফোন কোনো অবস্থান পাঠায় না, তাই আপনার বাসা গোপন থাকে।' },
      route: { title: 'এক রুট, সব স্টপসহ', text: 'মিটিং পয়েন্ট, চায়ের বিরতি আর গন্তব্য ঠিক করুন। লাইনটি রাস্তা ধরে চলে আর স্টপের মধ্যের দূরত্ব দেখায়। রাইডের মাঝে লিডার স্টপ বদলালে সবার ম্যাপও বদলে যায়।' },
      chat: { title: 'রাইড চ্যাট', text: 'বার্তা রাইডের সঙ্গেই থাকে। লিডার আলাদা করে চোখে পড়ার মতো ঘোষণা দিতে পারেন।' },
      maps: { title: 'নেটওয়ার্ক ছাড়াও ম্যাপ', text: 'রওনা হওয়ার আগে রুটের ম্যাপ ফোনে রেখে দিন। নেটওয়ার্ক না থাকলেও খুলবে।' },
      talk: { title: 'পুশ-টু-টক', text: 'যাঁদের কথা বলার স্ক্রিন খোলা আছে, চাপ দিয়ে তাঁদের সঙ্গে কথা বলুন। একবারে একজন কথা বলেন।' },
    },
    safety: {
      title: 'দলের কাছে সাহায্য চান',
      text: 'SOS আপনার রাইডের রাইডারদের সতর্ক করে। আপনি লোকেশন শেয়ার করলে আপনার শেষ শেয়ার করা অবস্থানও দেখায়। কোনো লিডার বা কো-লিডার সমাধান হয়েছে বলে চিহ্নিত না করা পর্যন্ত এটি চালু থাকে।',
      open: 'রাইডাররা এটি দেখেন যখন তাঁদের ফোনে Groupify খোলা থাকে।',
      warning: 'Groupify কোনো জরুরি সেবা নয়। বাংলাদেশে জরুরি অবস্থায় ৯৯৯ নম্বরে কল করুন।',
      link: 'SOS কী পারে, কী পারে না',
    },
    location: {
      title: 'আপনার লোকেশন, আপনার সিদ্ধান্ত',
      statement: 'আপনাকে আপনার রাইডের রাইডারদের দেখানোর জন্য Groupify লোকেশন ডেটা সংগ্রহ করে, অ্যাপ ব্যাকগ্রাউন্ডে থাকলে বা স্ক্রিন বন্ধ থাকলেও। শেয়ার শুরু হয় কেবল আপনি On my way, I\'m here, Start Ride, Join Ride বা Share চাপলে। যেকোনো সময় বন্ধ করতে পারেন, আর রাইড শেষ হলে শেয়ারও শেষ হয়।',
      more: 'রাইড শুরুর আগে “On my way” আপনাকে দেখায় যাঁরা যাচ্ছেন তাঁদের এবং রাইডের লিডার ও কো-লিডারদের।',
      link: 'Groupify কীভাবে লোকেশন ব্যবহার করে (ইংরেজি)',
    },
    questions: {
      title: 'প্রশ্ন ও উত্তর',
      items: [
        { q: 'এটা কি ফ্রি?', a: 'লাইভ ম্যাপ, চ্যাট আর SOS ফ্রি।' },
        { q: 'কোন ফোনে চলে?', a: 'প্রথমে Android। ফোনে Android 7 বা তার নতুন সংস্করণ লাগবে।' },
        { q: 'ইন্টারনেট লাগে?', a: 'হ্যাঁ, লাইভ অবস্থান, চ্যাট আর SOS-এর জন্য লাগে। নেটওয়ার্ক না থাকলে ফোন আপনার অবস্থান জমা রাখে, সংযোগ ফিরলে পাঠায়। রওনা হওয়ার আগে রাইডের ম্যাপ ফোনে রেখে দিতে পারেন।' },
        { q: 'আমাকে কারা দেখতে পান?', a: 'রাইডের সময় সেই রাইডের রাইডাররা। মিটিং পয়েন্টে আসার পথে যাঁরা যাচ্ছেন তাঁরা এবং রাইডের লিডার ও কো-লিডাররা। সাধারণ মানুষ কখনোই নয়।' },
        { q: 'SOS কি জরুরি সেবা?', a: 'না। এটি অ্যাপের মাধ্যমে আপনার রাইডের রাইডারদের সতর্ক করে, নেটওয়ার্ক না থাকলে নাও পৌঁছাতে পারে। বাংলাদেশে জরুরি অবস্থায় ৯৯৯ নম্বরে কল করুন।' },
      ],
    },
    download: { title: 'আপনার দলকে নিয়ে আসুন', text: 'মোটরসাইকেল ও সাইকেল গ্রুপের জন্য Groupify, শুরু বাংলাদেশ থেকে।' },
    alt: {
      home: 'হালকা থিমে Groupify-এর হোম স্ক্রিন। পরের রাইড Mawa Ghat Breakfast, সকাল ৬:৩০-এ ধানমন্ডিতে দেখা।',
      homeDark: 'গাঢ় থিমে Groupify-এর হোম স্ক্রিন। পরের রাইড Mawa Ghat Breakfast, সকাল ৬:৩০-এ ধানমন্ডিতে দেখা।',
      create: 'রাইড তৈরির স্ক্রিন। ধরন মোটরসাইকেল, মিটিং পয়েন্ট ধানমন্ডি, দেখা সকাল ৬:৩০-এ, রওনা ৭:০০-টায়।',
      route: 'রুট পরিকল্পনার স্ক্রিন। শাহবাগ থেকে নরসিংদীর চায়ের বিরতি হয়ে ভৈরব সেতু পর্যন্ত রাস্তা ধরে নীল লাইন, ৯১ কিলোমিটার।',
      gathering: 'দল জড়ো হওয়ার সময়ের স্ক্রিন। ৮ জনের মধ্যে ৫ জন পৌঁছেছেন, একজনের দেরি হচ্ছে, দুজন এখনো আসেননি।',
      onTheWay: 'রাতের ম্যাপে সাতজন রাইডার বনশ্রীর মিটিং পয়েন্টে আসছেন, প্রত্যেকের পাশে আনুমানিক কত মিনিট বাকি।',
      liveDay: 'দিনের লাইভ রাইড ম্যাপ। নীল রুট ধরে সাতজন রাইডার, পরের স্টপ ৩.৭ কিলোমিটার দূরে, সঙ্গে SOS বোতাম।',
      liveNight: 'রাতের লাইভ রাইড ম্যাপ, ৭৪০ মিটার সামনে থাকা একজন রাইডারকে অনুসরণ করছে।',
      details: 'ভৈরব যাওয়ার পরিকল্পিত রাইড। মিটিং পয়েন্ট শাহবাগ, সকাল ৬:৩০, তিনজন রাইডার।',
    },
  },
};
