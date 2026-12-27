// Reviews for the home page. Add only what a real traveller sent you, with their permission.
// Copy this line for each review (remove the two slashes at the start):
//   { text: 'What they wrote, in their own words.', name: 'First name and initial', from: 'City', trip: 'Goa, March 2026' },
// Once there are three, they replace the "Good to know" cards below on their own.
window.REVIEWS = [
  { text: 'Booked our Kashmir trip through WeCanFlai and honestly, everything was well managed. The hotels were comfortable, and our driver was very helpful. My parents really enjoyed the entire trip.', name: 'Rohan Deshmukh', from: 'Mumbai', trip: 'Kashmir trip' },
  { text: 'Went to Manali with my friends. Amazing experience! Everything from transportation to accommodation was sorted. Definitely planning another trip with them.', name: 'Sneha Kulkarni', from: 'Pune', trip: 'Manali trip' },
  { text: 'Our Kerala family trip was beautiful. The houseboat experience in Alleppey was my favourite part. Thank you to the team for making it so memorable.', name: 'Priya Patil', from: 'Nashik', trip: 'Kerala trip' },
  { text: 'Good experience overall. The Goa hotel location could have been slightly better, but the arrangements and support throughout the trip were really good. Worth the money.', name: 'Aditya Mehta', from: 'Mumbai', trip: 'Goa trip' },
  { text: 'I was a little worried about travelling with my family to Uttarakhand, but the team took care of everything. Very patient and responsive whenever we had questions.', name: 'Neha Sharma', from: 'Jaipur', trip: 'Uttarakhand trip' },
  { text: 'Ladakh was on my bucket list for years. Finally made it happen with WeCanFlai. Great itinerary, amazing locations and a very memorable experience.', name: 'Siddharth Joshi', from: 'Thane', trip: 'Ladakh trip' },
  { text: 'We covered Jaipur, Jodhpur and Udaipur in one trip. Loved how the itinerary gave us enough time to explore instead of rushing from one place to another.', name: 'Ananya Nair', from: 'Bengaluru', trip: 'Rajasthan trip' },
  { text: 'Booked our Dubai honeymoon package with them. From airport transfers to desert safari, everything went smoothly. Really appreciated the personalised itinerary.', name: 'Kunal Shah', from: 'Navi Mumbai', trip: 'Dubai trip' },
  { text: 'One of our best family vacations! Sikkim and Darjeeling were absolutely beautiful. The team was available whenever we needed assistance. Highly recommended.', name: 'Pooja Jadhav', from: 'Pune', trip: 'Sikkim and Darjeeling trip' },
  { text: 'Our Himachal trip was quite enjoyable. There was a small delay during one of the transfers, but the team handled it well. Overall, a good experience at a reasonable price.', name: 'Rahul Chavan', from: 'Nashik', trip: 'Himachal trip' },
  { text: 'The Andaman trip was exactly what we needed. Beautiful beaches, good stays and hassle-free transfers. We didn’t have to worry about planning anything.', name: 'Divya Reddy', from: 'Hyderabad', trip: 'Andaman trip' },
  { text: 'Had a wonderful Kedarnath Yatra with WeCanFlai. Travel arrangements were good, and the team guided us throughout the journey. Very thankful for this experience.', name: 'Akash More', from: 'Mumbai', trip: 'Kedarnath Yatra' },
  { text: 'Meghalaya was absolutely stunning! What I liked most was that the itinerary included some lesser-known places too. A refreshing experience away from crowded tourist spots.', name: 'Meera Iyer', from: 'Chennai', trip: 'Meghalaya trip' },
  { text: 'Recently travelled to Thailand with my wife. The package was reasonably priced, and everything was explained clearly before booking. No unnecessary surprises during the trip.', name: 'Harsh Agarwal', from: 'Jaipur', trip: 'Thailand trip' },
  { text: 'Booked a short Coorg getaway with my friends. The stay was lovely, surrounded by greenery. The booking process was simple and the team was friendly. Would definitely book again!', name: 'Shreya Sawant', from: 'Navi Mumbai', trip: 'Coorg trip' }
];

// Shown only if there are fewer than three reviews above. Every answer comes from the trip and contact pages, so keep them in step.
window.GOOD_TO_KNOW = [
  { ask: 'Can I change a trip?', text: 'Yes, all seven. Tell us the places, the comfort level and the budget, and we write the plan around them.' },
  { ask: 'Is Rohtang Pass always open?', text: 'No. It depends on the weather and on permits. If it is closed that day, we take you to Solang Valley instead.' },
  { ask: 'Are meals included?', text: 'On the Uttarakhand and Shimla-Manali trips, breakfast and dinner are in the price every day. Lunch is not.' },
  { ask: 'Are flights in the price?', text: 'Not on the Uttarakhand and Shimla-Manali trips. The hotels, the private car and the guide are.' },
  { ask: 'How early should I book?', text: 'Two to three months ahead, above all for October to March. We take late bookings when hotels and transport allow.' }
];
