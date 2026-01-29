export interface Event {
  id: string;
  titleEn: string;
  titleAm: string;
  descriptionEn: string;
  descriptionAm: string;
  date: string;
  time: string;
  location: 'in-person' | 'online';
  locationDetails?: string;
  language: 'english' | 'amharic' | 'both';
  recurring?: boolean;
  recurringPattern?: string;
}

// Edit this array to add, update, or remove events
export const events: Event[] = [
  {
    id: '1',
    titleEn: 'Sunday Worship Service',
    titleAm: 'የእሁድ አምልኮ አገልግሎት',
    descriptionEn: 'Join us for our weekly worship service with prayer, praise, and the Word of God.',
    descriptionAm: 'በጸሎት፣ ምስጋና እና በእግዚአብሔር ቃል ለሳምንታዊ አምልኮ አገልግሎታችን ይቀላቀሉን።',
    date: 'Every Sunday',
    time: '10:00 AM - 12:30 PM',
    location: 'in-person',
    locationDetails: '822 Lincoln Ave, Prospect Park, PA 19076',
    language: 'both',
    recurring: true,
    recurringPattern: 'Weekly',
  },
  {
    id: '2',
    titleEn: 'Young Adults Bible Study',
    titleAm: 'የወጣቶች መጽሐፍ ቅዱስ ጥናት',
    descriptionEn: 'A time for young adults to study the Word together and grow in faith.',
    descriptionAm: 'ወጣቶች ቃሉን አብረው ለማጥናት እና በእምነት ለማደግ።',
    date: 'Every Tuesday',
    time: '7:00 PM - 9:30 PM',
    location: 'in-person',
    locationDetails: '822 Lincoln Ave, Prospect Park, PA 19076',
    language: 'both',
    recurring: true,
    recurringPattern: 'Weekly',
  },
  {
    id: '3',
    titleEn: 'Morning Bible Study',
    titleAm: 'የጠዋት መጽሐፍ ቅዱስ ጥናት',
    descriptionEn: 'Start your day with the Word of God. Join us on Zoom for morning devotions.',
    descriptionAm: 'ቀንዎን በእግዚአብሔር ቃል ይጀምሩ። ለጠዋት ጸሎት በዙም ይቀላቀሉን።',
    date: 'Monday - Friday',
    time: '6:00 AM - 10:00 AM',
    location: 'online',
    language: 'amharic',
    recurring: true,
    recurringPattern: 'Daily (Mon-Fri)',
  },
  {
    id: '4',
    titleEn: 'Midweek Service',
    titleAm: 'የሳምንቱ አጋማሽ አገልግሎት',
    descriptionEn: 'Recharge your spirit midweek with worship and teaching.',
    descriptionAm: 'በአምልኮ እና ትምህርት መንፈስዎን በሳምንቱ አጋማሽ ያድሱ።',
    date: 'Every Wednesday',
    time: '6:30 PM - 8:00 PM',
    location: 'online',
    language: 'amharic',
    recurring: true,
    recurringPattern: 'Weekly',
  },
  {
    id: '5',
    titleEn: 'Friday Prayer Night',
    titleAm: 'የአርብ ጸሎት ምሽት',
    descriptionEn: 'An extended time of corporate prayer and intercession.',
    descriptionAm: 'የተራዘመ የቡድን ጸሎት እና ምልጃ ጊዜ።',
    date: 'Every Friday',
    time: '6:00 PM - 11:00 PM',
    location: 'in-person',
    locationDetails: '822 Lincoln Ave, Prospect Park, PA 19076',
    language: 'both',
    recurring: true,
    recurringPattern: 'Weekly',
  },
];

// Helper function to get localized event data
export function getLocalizedEvent(event: Event, locale: string) {
  return {
    id: event.id,
    title: locale === 'am' ? event.titleAm : event.titleEn,
    description: locale === 'am' ? event.descriptionAm : event.descriptionEn,
    date: event.date,
    time: event.time,
    location: event.location,
    locationDetails: event.locationDetails,
    language: event.language,
    recurring: event.recurring,
    recurringPattern: event.recurringPattern,
  };
}
