import type { CmsContent } from "./types";

export const APP_CONFIG = {
  slug: "hotel",
  brand: "thrumble.hotel",
  defaultApiUrl: "http://127.0.0.1:8006",
  frontendPort: 3006,
  navShowcaseLabel: "Rooms & Suites",
  theme: {
  "heroBg": "from-[#1C1917] via-[#292524] to-[#44403C]",
  "accentBg": "bg-amber-600 hover:bg-amber-700 text-white",
  "accentText": "text-amber-700",
  "accentSoft": "bg-amber-50 text-amber-900 border-amber-200",
  "badgeDark": "bg-amber-400/15 text-amber-200 border-amber-400/30",
  "surfaceTint": "bg-[#FAF7F2]",
  "primaryHex": "#1C1917",
  "accentHex": "#B45309"
},
  inquiryTypes: [
  {
    "value": "room_reservation",
    "label": "Room / Suite Reservation Inquiry"
  },
  {
    "value": "corporate_stay",
    "label": "Corporate Account & Extended Stay"
  },
  {
    "value": "banquet_events",
    "label": "Banquets, Dining & Retreats"
  },
  {
    "value": "airport_concierge",
    "label": "Concierge & Airport Transfer"
  },
  {
    "value": "general",
    "label": "General Guest Inquiry"
  }
],
  extraFields: [
  {
    "key": "stay_dates",
    "label": "Check-In & Check-Out Dates",
    "placeholder": "e.g., 20 Dec \u2013 23 Dec 2026"
  },
  {
    "key": "room_preference",
    "label": "Preferred Room Category & Guests",
    "placeholder": "e.g., Executive Balcony Suite, 2 Adults"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Explore Live Inventory",
    "desc": "Inspect curated room categories, floor views, amenities, and live nightly tariffs."
  },
  {
    "step": "02",
    "title": "Direct Reservation Inquiry",
    "desc": "Submit stay dates and preferences directly into our Hotel Admin Panel for best direct rates."
  },
  {
    "step": "03",
    "title": "Express Check-In & Concierge",
    "desc": "Enjoy prepared rooms, airport pickups, and seamless in-room dining throughout your stay."
  },
  {
    "step": "04",
    "title": "Transparent Digital Folio",
    "desc": "Automated tax calculation and instant GST-compliant checkout invoicing."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": "thrumble.hotel",
  "tagline": "Luxury Hospitality, Boutique Stays & Property Management ERP",
  "logo_text": "thrumble.hotel",
  "announcement_bar": "Direct Booking Privilege: Complimentary Breakfast & Flexible Late Check-Out on Suite Reservations",
  "announcement_active": true,
  "hero_badge": "Signature Hospitality \u2022 Live Room Inventory ERP",
  "hero_title": "Timeless Comfort, Curated Suites & Effortless Hospitality",
  "hero_subtitle": "Explore our properties, inspect real-time room categories, amenities, and nightly tariffs, and send direct reservation inquiries \u2014 powered straight from thrumble.hotel ERP.",
  "hero_cta_text": "Inquire / Reserve Stay",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Explore Rooms & Suites",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Luxury Rooms & Suites",
      "value": "140",
      "suffix": "+"
    },
    {
      "label": "Guest Rating",
      "value": "4.9",
      "suffix": "/5"
    },
    {
      "label": "Concierge Service",
      "value": "24\u00d77",
      "suffix": ""
    },
    {
      "label": "Happy Guests Hosted",
      "value": "45K",
      "suffix": "+"
    }
  ],
  "features_section_title": "Elevated Hospitality at Every Moment of Your Stay",
  "features_section_subtitle": "Behind every serene guest experience is our real-time Property Management ERP ensuring spotless readiness.",
  "features_json": [
    {
      "title": "Curated Rooms & Suites",
      "description": "Thoughtfully designed rooms with climate control, private balconies, plush bedding, and high-speed Wi-Fi.",
      "icon": "bed-double",
      "badge": "Stay"
    },
    {
      "title": "Instant Front-Desk Readiness",
      "description": "Live room availability, effortless room transfers, and express digital check-in & check-out.",
      "icon": "key-round",
      "badge": "Seamless"
    },
    {
      "title": "Fine Dining & Room Service",
      "description": "Artisanal breakfast buffets, regional specialties, and round-the-clock in-room dining.",
      "icon": "coffee",
      "badge": "Culinary"
    },
    {
      "title": "Business & Executive Suites",
      "description": "Ergonomic workspaces, fiber internet, conference lounges, and corporate GST invoicing.",
      "icon": "briefcase",
      "badge": "Business"
    },
    {
      "title": "Transparent Tax & Billing",
      "description": "Clear room tariffs, live applicable tax breakdowns, and instant itemized folios.",
      "icon": "receipt",
      "badge": "Clarity"
    },
    {
      "title": "24\u00d77 Concierge & Transfers",
      "description": "Airport pickups, curated local experiences, and personalized guest assistance anytime.",
      "icon": "concierge-bell",
      "badge": "Concierge"
    }
  ],
  "showcase_title": "Live Rooms, Suites & Property Availability",
  "showcase_subtitle": "Fetched directly from our thrumble.hotel Laravel ERP \u2014 filter by room type, compare AC, balcony, bathtub, and Wi-Fi amenities, and check live status.",
  "testimonials_json": [
    {
      "name": "Eleanor & Marcus Vance",
      "role": "Leisure Guests",
      "organization": "Executive Balcony Suite",
      "quote": "Immaculate rooms, warm unobtrusive service, and the smoothest check-in we have experienced anywhere.",
      "rating": 5
    },
    {
      "name": "Devendra Singh",
      "role": "Regional Sales Head",
      "organization": "Corporate Stay Partner",
      "quote": "Consistent Wi-Fi, quiet workspaces, and instant GST-compliant corporate invoices make this our go-to hotel.",
      "rating": 5
    },
    {
      "name": "Aditi Gokhale",
      "role": "Weekend Retreat",
      "organization": "Deluxe King Room",
      "quote": "Loved the private balcony view and attentive front desk \u2014 every detail felt thoughtfully curated.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the rooms, amenities, and tariffs shown live from your hotel system?",
      "answer": "Yes! Every property, room number, floor, category, amenity badge, tariff, and availability status loads live from thrumble.hotel ERP."
    },
    {
      "question": "How do I request a group booking or suite reservation?",
      "answer": "Submit your check-in/check-out dates and room preferences via our Contact page; our Reservations Desk sees it immediately in the Hotel Admin Panel."
    },
    {
      "question": "What are your standard check-in and check-out timings?",
      "answer": "Standard check-in is 2:00 PM and check-out is 11:00 AM, with early/late options subject to live room availability."
    },
    {
      "question": "Do you provide GST invoices for corporate travelers?",
      "answer": "Yes, our hotel ERP generates itemized tax invoices automatically upon checkout."
    }
  ],
  "cta_banner_title": "Plan Your Next Unforgettable Stay",
  "cta_banner_subtitle": "Reach our Reservations & Concierge team for direct rates, executive stays, and event blocks.",
  "cta_banner_button_text": "Contact Reservations",
  "cta_banner_button_link": "/contact",
  "about_title": "About thrumble.hotel",
  "about_subtitle": "Refined boutique hospitality crafted around warmth, architectural calm, and effortless service.",
  "about_story": "thrumble.hotel blends contemporary comfort with timeless hospitality traditions. Every suite, dining table, and front-desk touchpoint is harmonized through our Property Management ERP \u2014 ensuring accurate room availability, rapid guest requests, seamless room transfers, and transparent invoicing for leisure and corporate travelers alike.",
  "mission": "To deliver restorative, memorable stays defined by genuine warmth, spotless design, and frictionless service.",
  "vision": "To be every discerning traveler's preferred sanctuary for both business journeys and celebratory getaways.",
  "values_json": [
    {
      "title": "Warmth & Presence",
      "description": "Genuine hospitality that anticipates guest needs without intrusion."
    },
    {
      "title": "Immaculate Standards",
      "description": "Uncompromising housekeeping, linen quality, and room maintenance."
    },
    {
      "title": "Effortless Transparency",
      "description": "Clear room tariffs, direct booking value, and seamless billing."
    }
  ],
  "team_json": [
    {
      "name": "Siddhartha Oberoi",
      "role": "General Manager",
      "bio": "20 years leading luxury boutique properties and guest-experience teams."
    },
    {
      "name": "Anjali Nair",
      "role": "Director of Rooms & Concierge",
      "bio": "Oversees guest relations, housekeeping excellence, and VIP stays."
    },
    {
      "name": "Chef Kabir Kapoor",
      "role": "Executive Chef",
      "bio": "Curates seasonal local menus, artisanal breakfasts, and bespoke banquet dining."
    }
  ],
  "contact_email": "reservations@thrumble-hotel.com",
  "contact_phone": "+91 832 245 8900",
  "contact_address": "18 Palms Boulevard, Miramar Promenade, Panaji, Goa 403001",
  "business_hours": "Front Desk & Reservations: Open 24\u00d77",
  "map_embed_url": "",
  "privacy_policy_content": "## 1. Guest Information We Collect\nWhen you submit a reservation inquiry or stay with thrumble.hotel, we collect your name, email address, phone number, stay dates, room preferences, and (at check-in) government-issued identification as required by local hospitality regulations.\n\n## 2. Use of Guest Information\nWe use your data to confirm bookings, personalize room preferences, process folios and tax invoices, and fulfill statutory guest register obligations.\n\n## 3. Data Protection\nGuest records, contact inquiries, and billing folios are stored inside our secure property management ERP with restricted staff access.\n\n## 4. Third-Party Sharing\nWe do not sell guest profiles. Data is shared only with payment processors or law-enforcement/regulatory agencies when mandated by law.\n\n## 5. Contact\nFor privacy inquiries or to update your guest preferences, contact reservations@thrumble-hotel.com.",
  "terms_of_service_content": "## 1. Room Rates & Availability\nRoom categories, amenities, and nightly tariffs displayed on this site are fetched live from thrumble.hotel ERP and exclude applicable taxes unless explicitly stated.\n\n## 2. Reservations & Cancellations\nInquiries submitted online are confirmed once our Reservations Desk issues a Booking Confirmation. Free cancellation applies up to 48 hours prior to check-in unless booked under a special non-refundable rate.\n\n## 3. Check-In Requirements\nValid government-issued photo ID (Passport / Aadhaar / Driving License) is mandatory for all adult guests at check-in.\n\n## 4. Property Guidelines\nGuests are expected to respect quiet hours, non-smoking room designations, and property amenities.\n\n## 5. Governing Law\nThese terms are governed by the laws of India, subject to courts in Panaji, Goa.",
  "footer_description": "Boutique luxury hospitality & live property management powered by thrumble.hotel ERP.",
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/hotel-erp",
    "twitter": "https://x.com/hotel_erp",
    "instagram": "https://instagram.com/hotel.erp"
  },
  "primary_color": "#1C1917",
  "accent_color": "#B45309"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "hotel",
  "stats": {
    "hotels_count": 3,
    "rooms_count": 142,
    "bookings_count": 3890,
    "guests_count": 6210,
    "employees_count": 95
  },
  "hotels": [
    {
      "id": 1,
      "Name": "thrumble.hotel Miramar Grand",
      "Title": "Flagship Beachfront Sanctuary",
      "Email": "reservations@thrumble-hotel.com",
      "Address": "18 Palms Boulevard, Miramar Promenade, Panaji, Goa",
      "Phone": "+91 832 245 8900"
    }
  ],
  "rooms": [
    {
      "id": 1,
      "RoomNo": "501",
      "Floor": "5th Floor",
      "Type": "Presidential Ocean Suite",
      "AC": 1,
      "Balcony": 1,
      "Bathtub": 1,
      "Internet": 1,
      "TV": 1,
      "Locker": 1,
      "Geyser": 1,
      "Price": 14500,
      "AdditionalFeatures": "Private plunge terrace, butler pantry & complimentary airport sedan",
      "Status": "Available"
    },
    {
      "id": 2,
      "RoomNo": "404",
      "Floor": "4th Floor",
      "Type": "Executive Balcony Suite",
      "AC": 1,
      "Balcony": 1,
      "Bathtub": 1,
      "Internet": 1,
      "TV": 1,
      "Locker": 1,
      "Geyser": 1,
      "Price": 9200,
      "AdditionalFeatures": "Panoramic promenade view, lounge seating & espresso bar",
      "Status": "Available"
    },
    {
      "id": 3,
      "RoomNo": "308",
      "Floor": "3rd Floor",
      "Type": "Deluxe King Room",
      "AC": 1,
      "Balcony": 1,
      "Bathtub": 0,
      "Internet": 1,
      "TV": 1,
      "Locker": 1,
      "Geyser": 1,
      "Price": 6400,
      "AdditionalFeatures": "King featherbed, ergonomic desk & rain shower",
      "Status": "Available"
    },
    {
      "id": 4,
      "RoomNo": "212",
      "Floor": "2nd Floor",
      "Type": "Premier Twin Room",
      "AC": 1,
      "Balcony": 0,
      "Bathtub": 0,
      "Internet": 1,
      "TV": 1,
      "Locker": 1,
      "Geyser": 1,
      "Price": 5200,
      "AdditionalFeatures": "Twin plush beds, garden view & high-speed fiber Wi-Fi",
      "Status": "Available"
    }
  ],
  "tax_settings": [
    {
      "id": 1,
      "Name": "GST Hospitality (Rooms <= \u20b97,500)",
      "Parcent": 12,
      "Status": "Active"
    },
    {
      "id": 2,
      "Name": "GST Luxury Suites (> \u20b97,500)",
      "Parcent": 18,
      "Status": "Active"
    }
  ]
};
