// All copy is taken from thepeacefulwarriorsyoga.com and shortened. Dates and prices are unchanged.

export const contact = {
  whatsapp: 'https://wa.me/14805820242',
  discoveryCall: 'https://calendly.com/thepeacefulwarriors/discoverycall',
  emailYtt: 'info@thepeacefulwarriorsyoga.com',
  emailOnline: 'online@thepeacefulwarriorsyoga.com',
  onlineSchool: 'https://online-courses.thepeacefulwarriorsyoga.com/',
  instagram: 'https://www.instagram.com/thepeacefulwarriorsyoga/',
  youtube: 'https://www.youtube.com/channel/UC4sIcPD7SNCg5sqcQUPZHlw/videos',
  facebook: 'https://www.facebook.com/thepeacefulwarriorsyoga/',
  registryId: '12580',
};

export const nav = [
  { href: '/bali-yoga-teacher-training', label: 'Bali YTT' },
  { href: '/portugal-yoga-teacher-training', label: 'Portugal YTT' },
  { href: '/hybrid-yoga-teacher-training', label: 'Hybrid YTT' },
  { href: '/about', label: 'Our story' },
  { href: '/meet-the-warriors', label: 'Warriors' },
  { href: '/graduates', label: 'Graduates' },
  { href: '/blog', label: 'Blog' },
  { href: '/faqs', label: 'FAQs' },
];

export const dates = {
  bali: ['27 March – 17 April 2027', '31 July – 21 August 2027'],
  portugal: ['11 July – 1 August 2027'],
};

export const videos = {
  experience: 'xsksuz5arOY',
  testimonials: 'Ky_f0p4oLPc',
  graduates2022: 'R_yIx2OvtK0',
  baliTeaser: 'kuinUvehDa0',
  hybridTeaser: 'ThaRKreaW1w',
};

export const programmes = [
  {
    key: 'bali', title: 'Bali', sub: '200 Hour Yoga Teacher Training', href: '/bali-yoga-teacher-training',
    image: 'bali-hero', line: 'Four weeks of Hatha & Vinyasa in the heart of Canggu.', when: dates.bali,
  },
  {
    key: 'portugal', title: 'Portugal', sub: '200 Hour Yoga Teacher Training', href: '/portugal-yoga-teacher-training',
    image: 'portugal-surf', line: 'All-inclusive, on the Atlantic coast near Ericeira.', when: dates.portugal,
  },
  {
    key: 'hybrid', title: 'Hybrid', sub: 'Online + in-person in Bali', href: '/hybrid-yoga-teacher-training',
    image: 'online-teaser', line: 'Study part online, join us in Bali for 1 to 4 weeks.', when: ['Start online any time'],
  },
];

export const reasons = [
  { icon: 'team-teachers-icon', title: 'Yoga for every body', text: 'Inclusive, non-dogmatic and open to all levels.' },
  { icon: 'learning-environment', title: 'Max 25 students', text: 'Small groups, personal attention, never back to back.' },
  { icon: 'certification-icon', title: 'Yoga Alliance RYS 200', text: 'Credentials to teach all over the world.' },
  { icon: 'course-booklet-icon', title: 'Hatha meets Vinyasa', text: 'Tradition and evolution, East and West.' },
  { icon: 'sign-up-ytt-calendar', title: 'Flexible booking', text: 'Your deposit is never lost. Move it to a future date.' },
  { icon: 'graduates-asana', title: 'Lifelong community', text: 'Over 2000 graduates and support long after you finish.' },
];

export type Teacher = { slug: string; name: string; full: string; role: string; img: string; bio: string; ig?: string };
export const teachers: Teacher[] = [
  { slug: 'bente', name: 'Bente', full: 'Bente Andersen', role: 'Co-founder & co-owner', img: 't-bente', ig: 'guyogini',
    bio: 'Practising since the late 1990s, Bente blends grounding Yin & Restorative with playful, energising Vinyasa. A keen surfer, she calls the ocean her favourite yoga mat.' },
  { slug: 'tao', name: 'Tao', full: 'Tao', role: 'Yin Yoga, E-RYT 500', img: 't-tao', ig: 'yinyogatao',
    bio: 'A student of Yin pioneer Sarah Powers, Tao weaves fascia science, Chinese medicine and functional anatomy into a grounded, trauma-informed practice.' },
  { slug: 'magda', name: 'Magda', full: 'Magdalena Janik', role: 'Mindful Vinyasa', img: 't-magda',
    bio: 'A Peaceful Warriors graduate with over 1000 hours of training, Magdalena blends breath, movement and meditation into flowing, nurturing classes.' },
  { slug: 'victoria', name: 'Victoria', full: 'Victoria Hutchins', role: 'Teacher, Portugal', img: 't-victoria', ig: 'thedailyvictorian',
    bio: 'Trained with us in 2018 after law school. Victoria blends Hatha and Vinyasa with warmth, insight and a love of storytelling.' },
  { slug: 'lala', name: 'Lala', full: 'Latifah', role: 'Ashtanga & Vinyasa', img: 't-lala', ig: 'lala_liveandlearn',
    bio: 'Lala began with Ashtanga in 2015, came back to the basics and never stopped. She now shares the practice she fell in love with.' },
  { slug: 'caroline', name: 'Caroline', full: 'Caroline Layzell', role: 'Anatomy, Portugal', img: 't-caroline',
    bio: 'E-RYT 500 with over 8000 teaching hours. Caroline shares anatomy-informed yoga with a passion for functional movement and injury prevention.' },
  { slug: 'shannon', name: 'Shannon', full: 'Shannon Lacey', role: 'Teacher, Portugal', img: 't-shannon',
    bio: 'Found her dharma on her own Peaceful Warriors YTT. 670+ hours later she teaches energetic, creative classes rooted in philosophy.' },
  { slug: 'michael', name: 'Michael', full: 'Michael Lewis Green', role: 'Ayurveda, Bali', img: 't-michael',
    bio: 'Certified Ayurvedic practitioner and mindfulness teacher (UCLA MARC), practising meditation since his first Vipassana in 2007.' },
  { slug: 'amanda', name: 'Amanda', full: 'Amanda Stephanie', role: 'Hatha, Yin & Aerial', img: 't-amanda', ig: 'stephaniamandabali',
    bio: 'Born and raised in Bali, Amanda trained in Hatha, Vinyasa, Restorative, Yin and Aerial yoga. A surfer who teaches with joy.' },
  { slug: 'diaz', name: 'Diaz', full: 'The Dancing Warrior', role: 'Vinyasa, Budokon & Qigong', img: 't-diaz', ig: 'thedancingwarrior',
    bio: 'A choreographer with 500 hours of YTT, Diaz sequences poses like a dance. Fun, playful, energetic and funky all at once.' },
  { slug: 'avi', name: 'Avi', full: 'Avi Basuki', role: 'Sound healing', img: 't-avi',
    bio: 'Energy worker and sound alchemist. Avi brings music, sound therapy and the tantric lineage into the heart of the training.' },
];

export type Graduate = { name: string; when: string; img: string; story: string; ig?: string };
export const graduates: Graduate[] = [
  { name: 'Cheryl', when: 'January 2018', img: 'g-cheryl', ig: 'etlchezzabelle', story: 'In fitness since 1998, Cheryl now loves guiding pranayama and breaking down poses in mindful Hatha classes.' },
  { name: 'Jessica', when: 'January 2018', img: 'g-jess', ig: 'jessicalee.yoga', story: 'From sales manager to London teacher of prenatal, postnatal and “anti-desk” vinyasa for corporate clients.' },
  { name: 'Karin', when: 'October 2017', img: 'g-karin', ig: 'karindorsey', story: 'Left with new confidence, taught in Thailand and Portugal, and came back to assist our trainings.' },
  { name: 'Malte', when: 'January 2019', img: 'g-malte', ig: 'malte_moves', story: 'A PhD student in Hamburg who teaches privates, subs classes and plays with Acro between his studies.' },
  { name: 'Lala', when: 'August 2017', img: 'g-lala', ig: 'lala_liveandlearn', story: 'Started yoga in a hostel in 2015. Today she teaches with The Peaceful Warriors.' },
  { name: 'Xiao', when: 'October 2018', img: 'g-xiao', ig: 'yogini_wonderer', story: 'Left clinical research to teach in Cambodia, then trained further in Yin and Nidra in India.' },
  { name: 'Magda', when: 'January 2018', img: 'g-magda', ig: 'madalena_yoga', story: 'From the corporate world to full-time yoga teacher in Bali, living her dream.' },
  { name: 'Josh', when: 'January 2018', img: 'g-josh', ig: 'cat_bro', story: 'Six years in the US Army, then climbing, then yoga. Went on to a 300-hour training.' },
  { name: 'Olga', when: 'January 2020', img: 'g-olga', ig: 'olgguuu', story: 'Interior designer turned teacher of dynamic vinyasa, studio classes and retreats in Warsaw.' },
  { name: 'Sarah', when: 'October 2019', img: 'g-sarah', ig: 'sarahfaye_yoga', story: 'High-school teacher and massage therapist who merged yoga with her love of snowboarding.' },
  { name: 'Sami', when: 'January 2019', img: 'g-sami', ig: 'samis_smith', story: 'Physiotherapist and coach bringing yoga to a mental-health focused gym in Newcastle.' },
  { name: 'Julia', when: 'January 2020', img: 'g-julia', story: 'Brought yoga to her village, teaching gymnasts, beginners and elders alike.' },
  { name: 'Nadia', when: 'August 2020', img: 'g-nadia', story: 'Grew up in Bali, trained here, and built a course on the psychology of sticking with health habits.' },
];

export type Quote = { name: string; from: string; when: string; img: string; title: string; text: string };
export const quotes: Quote[] = [
  { name: 'Leticia Debas', from: 'United States & Brazil', when: 'January 2020', img: 'q-leticia',
    title: 'A journey I will be forever grateful for',
    text: 'It forced me to dive into myself and helped me build a relationship between my body, my mind and my soul. I couldn’t have done it without these beautiful souls and some great teachers.' },
  { name: 'Claire Falconer', from: 'Australian living in Dubai', when: 'August 2019', img: 'q-claire',
    title: 'The most incredible group of students',
    text: 'I didn’t expect to open my heart and my mind as much. Thank you to the most incredible group of students and to all my teachers. You’ve changed my life.' },
  { name: 'Ryan Lyons', from: 'United States', when: 'August 2019', img: 'q-ryan',
    title: 'Thank you for sharing this journey with me',
    text: 'Without sounding cliché, this journey was life changing. I found a deeper purpose and I have a light inside that is shining brighter than ever.' },
];

export const videoTestimonials = [
  { name: 'Victoria Hanson', when: 'Graduate 2021', img: 'v-victoria', id: '6a8ZZZKztIs' },
  { name: 'Lindsey Snauwaert', when: 'Graduate 2021', img: 'v-lindsay', id: 'CJ-D3gZgTac' },
  { name: 'Susana Soromenho', when: 'Graduate 2021', img: 'v-susana', id: 'YivEstnSAJs' },
];

export const curriculum = [
  { title: 'The art of teaching', items: ['Teaching techniques', 'The subtle body', 'Teaching ethics', 'The art of skilful adjustment', 'Thai massage and other approaches'] },
  { title: 'Asana', items: ['Daily Hatha & Vinyasa practice', 'Asana lab: alignment and progression', 'Hatha & Vinyasa sequencing', 'AcroYoga, Yin, Restorative, Yoga Nidra', 'Teaching different bodies and levels'] },
  { title: 'Philosophy', items: ['The Eight Limbs of Yoga', 'The Yoga Sutras of Patanjali', 'Classical Tantra and the Chakras', 'Nadis, Prana, Bandhas and Mudras'] },
  { title: 'Other subjects', items: ['Anatomy & physiology', 'Pranayama and meditation', 'Business & marketing of yoga', 'Ayurveda, nutrition and kriyas', 'Prenatal yoga and yoga for kids', 'Mantras and chanting'] },
];

export const reading = [
  ['Raja Yoga', 'Swami Vivekananda'],
  ['The Science of Breath', 'Yogi Ramacharaka'],
  ['Yoga Anatomy', 'Leslie Kaminoff'],
  ['The Power of Now', 'Eckhart Tolle'],
  ['Way of the Peaceful Warrior', 'Dan Millman'],
  ['The Yoga Sutras of Patanjali', 'Swami Satchidananda'],
];

export const baliDay = [
  ['7:00 – 9:00', 'Asana, pranayama & meditation'],
  ['9:00 – 10:30', 'Breakfast'],
  ['10:30 – 12:30', 'Lecture / workshop'],
  ['12:30 – 14:00', 'Lunch break'],
  ['14:00 – 15:30', 'Asana & teaching lab'],
  ['16:00 – 18:00', 'Yin / Restorative or lecture'],
];

export const portugalDay = [
  ['6:30', 'Meditation'],
  ['7:00', 'Asana, pranayama & meditation'],
  ['9:30', 'Breakfast'],
  ['10:30', 'Masterclass / lecture'],
  ['13:00', 'Lunch'],
  ['14:00', 'Siesta & self study'],
  ['16:00', 'Asana & teaching lab'],
  ['18:00', 'Dinner'],
  ['19:00', 'Yin, lecture or ceremony'],
];

export const baliRooms = [
  ['Triple shared room, private bathroom', '5 juta', 'US$ 300'],
  ['Twin share, top floor, private bathroom', '8.5 juta', 'US$ 500'],
  ['Shared twin, private bathroom', '8.5 juta', 'US$ 500'],
  ['Private room', '15 juta', 'US$ 900'],
  ['Private double, ensuite', '16.5 juta', 'US$ 1,000'],
];

export const portugalRooms = [
  ['Mais Pequeno & Quarto Pequeno', 'Shared twin, countryside view, shared bathroom', '4.600€'],
  ['Cabana Jardim', 'Shared twin, private bathroom, sit-out & kitchenette', '4.750€'],
  ['Casa Celeiro & Casa Palheiro', 'Single bed in a shared house', '4.850€'],
  ['Shared House', 'Private open loft, shared bathroom', '5.050€'],
  ['Casa Privada', 'Private room, single bed', '5.150€'],
  ['Casa Privada', 'Private room, double bed', '5.250€'],
  ['Casa Açores', 'Small private double, private bathroom', '5.300€'],
  ['Casa Nova', 'Deluxe private double, private bathroom', '5.350€'],
];

export const baliIncluded = [
  'All course materials, books and manuals',
  'Yoga Alliance certification',
  'All activities, workshops and classes',
  'Weekly group breakfast and graduation dinner',
  'Balinese healing massage',
  'Trip to Tirta Empul Temple',
  'Guided surf lesson and 2 ice baths',
  'Peaceful Warrior T-shirt',
];

export const portugalIncluded = [
  '21 nights accommodation',
  'Vegetarian / vegan breakfast, lunch & dinner on class days',
  'Lisbon airport transfer on 11 July',
  'Two outdoor swimming pools',
  'Four Peaceful Warriors manuals',
  'Yoga Alliance certification',
  'Workshops and masterclasses',
  'Peaceful Warrior T-shirt',
];

export const hybridIncluded = [
  'All books and manuals, as for in-person',
  'Yoga Alliance certification',
  'All workshops, lectures and classes',
  'Feedback on your assignments',
  'Peaceful Warriors water bottle',
  'Community group and Sunday Graduate Lounge',
];

export type Faq = { q: string; a: string };
export const faqGroups: { title: string; items: Faq[] }[] = [
  { title: 'About the program', items: [
    { q: 'Why choose The Peaceful Warriors?', a: 'Every yogi is unique. Our international team of passionate E-RYT teachers gives you a wide range of insights, and the tools and encouragement to find your own voice as a teacher.' },
    { q: 'What styles of yoga do you focus on?', a: 'An equal mix of modern Vinyasa and traditional Hatha, with an exploration of AcroYoga, FlyHigh, Budokon, Yin, Restorative, Yoga Nidra and more.' },
    { q: 'What does the daily schedule look like?', a: 'Monday to Saturday, from around 7 AM to 6 PM. Saturdays are mostly half days or social activities, with an occasional evening program. Sundays are off.' },
    { q: 'How much experience do I need?', a: 'You don’t need to be advanced. We recommend at least one year of consistent Hatha or Vinyasa practice to get the most out of the program.' },
    { q: 'What certification will I receive?', a: 'We are a Yoga Alliance accredited RYS 200. During the training we explain how to register as a Yoga Alliance teacher.' },
    { q: 'Can I join if I don’t plan to teach?', a: 'Yes, absolutely. We gladly welcome yogis who want to deepen their own practice and dive into the world of yoga.' },
    { q: 'I’m not a native English speaker. Can I join?', a: 'Yes. You need a good understanding of written and spoken English, and you’ll be in good company: many of our students are non-native speakers.' },
  ] },
  { title: 'During the program', items: [
    { q: 'What if I miss a lecture or workshop?', a: 'All content is also online, so you can catch up in your own time. 100% completion is required, and we will always work with you.' },
    { q: 'Do I get the online training too?', a: 'Yes. Once the full course fee is paid you get unlimited, lifetime access to our 200 Hour Online Yoga Teacher Training.' },
    { q: 'What does the final exam look like?', a: 'Homework and readings, a final written sequence and a final practical exam. We make sure you feel fully prepared.' },
    { q: 'How many students per training?', a: 'Small groups only. We run a limited number of trainings a year and never back to back, so everyone gets personal attention.' },
    { q: 'Do I need my own yoga mat?', a: 'No. Mats and all props are provided. You are welcome to bring your own if you prefer.' },
    { q: 'Do I need to buy study materials?', a: 'No. You receive digital manuals after payment and printed copies at the welcome ceremony. Just bring a pen.' },
  ] },
  { title: 'Travel & stay', items: [
    { q: 'Where does the training take place?', a: 'At Cosmos Oasis in Canggu, Bali, set among the rice fields, under 2 km from Echo Beach. Our Portugal training is near Ericeira.' },
    { q: 'What visa do I need for Bali?', a: 'Citizens of many countries can get a Visa on Arrival. Regulations change, so please check the latest with an official visa agent.' },
    { q: 'How do I get around Canggu?', a: 'Most students rent a push-bike for about US$ 20–50 a month. Cosmos Oasis can arrange it for you.' },
    { q: 'Can you help with the airport transfer?', a: 'Yes. Cosmos Oasis arranges transfers: bookings@cosmosoasis.com, or WhatsApp +61 416 148 188.' },
    { q: 'Do you recommend places to stay off-site?', a: 'Yes. About half of our students stay off-site and we happily share our list of recommended places nearby.' },
    { q: 'Is food included?', a: 'In Bali, a weekly breakfast and the graduation dinner are included, and Canggu is full of healthy cafés. In Portugal all meals on class days are included.' },
  ] },
  { title: 'Flexibility', items: [
    { q: 'I can’t take a month off. Can I still join?', a: 'Yes. Our Hybrid training lets you study part online and join us in Bali for one to four weeks.' },
    { q: 'What is your cancellation policy?', a: 'The deposit is non-refundable, but it is never lost: you can transfer it to a future training date.' },
    { q: 'Can I change my training date?', a: 'Yes, if anything gets in the way of your travel, your deposit moves with you to another date.' },
  ] },
  { title: 'Hybrid training', items: [
    { q: 'How is Hybrid different from in-person only?', a: 'Hybrid combines our online and in-person training, for anyone who needs a more flexible approach.' },
    { q: 'Is there a deadline to join in person?', a: 'No. Pick any available in-person date that suits you, and there is no deadline for certification.' },
    { q: 'What can be done online?', a: 'It’s up to you. We suggest theory modules online and the practical modules with us in person.' },
    { q: 'How soon do I get the online material?', a: 'Immediately after paying the online portion, with unlimited, lifetime access.' },
    { q: 'Is the accreditation the same?', a: 'Yes. You get exactly the same Yoga Alliance certification as the 100% in-person training.' },
    { q: 'Can I start teaching after certification?', a: 'Yes. The certification is recognised worldwide, so you are free to start teaching.' },
  ] },
];
