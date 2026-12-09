// Resizes and compresses the original site photos into public/img as WebP.
// Source files live in assets-src/ (git-ignored, never deployed).
// Writes src/lib/images.json: { slug: { w: [widths], ratio } } for the <Img> component.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'assets-src';
const OUT = 'public/img';
const MANIFEST = 'src/lib/images.json';

// profile → target widths (never upscaled past the source width)
const PROFILES = {
  hero: [960, 1680],
  card: [640, 1200],
  portrait: [420, 760],
  small: [480],
};

const IMAGES = {
  // heroes and wide photos
  'home-hero': ['home-hero.jpg', 'hero'],
  'bali-hero': ['200hr-ytt-hero.jpg', 'hero'],
  'online-hero': ['200hr-ytt-online-hero.jpg', 'hero'],
  'about-hero': ['about-hero.jpg', 'hero'],
  'mandala': ['about-hero2.jpg', 'hero'],
  'faqs-hero': ['faqs-hero.jpg', 'hero'],
  'graduates-hero': ['graduates-main-hero.jpg', 'hero'],
  'warriors-hero': ['mtw-hero.jpg', 'hero'],
  'bente-hero': ['new-bente-hero.jpg', 'hero'],
  'beach-group': ['child-pose.jpg', 'hero'],
  'portugal-surf': ['We-love-Portugal-Picsture.jpg', 'hero'],
  'portugal-venue': ['Portugal-Venue-e1698418115545.jpg', 'hero'],
  'portugal-class': ['Banner-Picture-2-scaled.jpg', 'hero'],
  'shala-group': ['244417b5-292d-4d3e-a438-2b99b6470e8b.jpg', 'hero'],
  'testimonials-hero': ['testimonials-hero.jpg', 'hero'],
  'teaser': ['teaser-pic.jpg', 'hero'],
  'day-in-life': ['a-day-in-the-life-of-a-peaceful-warrior-hero.jpg', 'hero'],
  // cards
  'bali-teaser': ['200hr-teaser-pic.jpg', 'card'],
  'online-teaser': ['online-teaser-pic.jpg', 'card'],
  'garden-class': ['Banner-Picture-1.jpg', 'card'],
  'group-teachers': ['Group-of-yoga-teacher.jpeg', 'card'],
  'journey': ['journey-begins-pic.jpg', 'card'],
  'testimonials-pic': ['testimonials-pic.jpg', 'card'],
  'blog-canggu': ['Best-yoga-studios-in-Canggu-Bali-for-drop-in-yoga-2025_2026.jpg', 'card'],
  'blog-certification': ['Certification-for-Yoga-Picture-for-blog-post.jpg', 'card'],
  'blog-student-teacher': ['From_student_to_teacher_blog_post_picture.jpg', 'card'],
  'blog-hybrid': ['Hybrid-Yoga-Teacher-Training-Pictures-for-blog-post.jpg', 'card'],
  'blog-reality': ['The-reality-of-being-a-yoga-instructor-Blog-Post-Pictures.jpg', 'card'],
  'blog-why-portugal': ['Why-Portugal-is-the-Perfect-Destination.jpg', 'card'],
  'blog-choose': ['how-to-choose-yoga-teacher-training-for-you-thumbnail.jpg', 'card'],
  'blog-prepare': ['how-to-prepare-for-your-upcoming-yoga-teacher-training-in-bali-post-thumbnail.jpg', 'card'],
  'blog-habits': ['three-habit-tips-to-maintain-your-yoga-practice-post-thumbnail.jpg', 'card'],
  'blog-transform': ['transform-your-life-why-a-yoga-teacher-training-in-bali-is-worth-the-investment-thumbnail.jpg', 'card'],
  'blog-online': ['online-yoga-teacher-training-thumbnail.jpg', 'card'],
  'blog-day': ['a-day-in-the-life-of-a-peaceful-warrior-thumbnail.jpg', 'small'],
  'blog-next': ['what-is-next-after-completing-my-yoga-teacher-training-post-thumbnail.jpg', 'small'],
  // teachers
  't-bente': ['bente-andersen.jpg', 'portrait'],
  't-tao': ['Tao.jpg', 'portrait'],
  't-magda': ['Magdalena-1.jpg', 'portrait'],
  't-victoria': ['Victoria-Hutchins-Profile.jpg', 'portrait'],
  't-lala': ['latifah-sipahutar.jpg', 'portrait'],
  't-caroline': ['Caroline-scaled.jpg', 'portrait'],
  't-shannon': ['Shannon-profile.jpeg', 'portrait'],
  't-michael': ['Michael-1.jpg', 'portrait'],
  't-amanda': ['amanda.jpg', 'portrait'],
  't-diaz': ['diaz.png', 'portrait'],
  't-avi': ['avi-basuki.jpg', 'portrait'],
  // graduates
  ...Object.fromEntries(['cheryl', 'jess', 'josh', 'julia', 'karin', 'lala', 'magda', 'malte', 'nadia', 'olga', 'sami', 'sarah', 'xiao']
    .map(n => [`g-${n}`, [`ytt-${n}.jpg`, 'portrait']])),
  // testimonials
  'q-leticia': ['leticia.jpg', 'portrait'],
  'q-claire': ['claire-falconer.jpg', 'portrait'],
  'q-ryan': ['ryan-lyons.jpg', 'portrait'],
  'v-victoria': ['victoria-hansen-video-testimonial.jpg', 'small'],
  'v-lindsay': ['lindsay-snauwaert-video-testimonial.jpg', 'small'],
  'v-susana': ['susana-soromenho-video-testimonial.jpg', 'small'],
};

const SVGS = ['logo.svg', 'warrior-pose.svg', 'rys200.svg', 'certification-icon.svg', 'course-booklet-icon.svg',
  'course-fee-icon.svg', 'graduates-asana.svg', 'learning-environment.svg', 'online-training-icon.svg', 'readings.svg',
  'sign-up-ytt-calendar.svg', 'team-teachers-icon.svg', 'training-schedule-icon.svg', 'venue-icon.svg'];

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('public/svg', { recursive: true });
const manifest = {};
let total = 0;

for (const [slug, [file, profile]] of Object.entries(IMAGES)) {
  const src = path.join(SRC, file);
  if (!fs.existsSync(src)) { console.warn('missing', file); continue; }
  const meta = await sharp(src).metadata();
  const widths = [...new Set(PROFILES[profile].map(w => Math.min(w, meta.width)))];
  for (const w of widths) {
    const dest = path.join(OUT, `${slug}-${w}.webp`);
    await sharp(src).rotate().resize({ width: w, withoutEnlargement: true })
      .webp({ quality: profile === 'hero' ? 70 : 74, effort: 6 }).toFile(dest);
    total += fs.statSync(dest).size;
  }
  manifest[slug] = { w: widths, ratio: +(meta.width / meta.height).toFixed(4) };
}

for (const s of SVGS) {
  fs.copyFileSync(path.join(SRC, s), path.join('public/svg', s));
  total += fs.statSync(path.join('public/svg', s)).size;
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));
console.log(`${Object.keys(manifest).length} images, public/img + svg = ${(total / 1024 / 1024).toFixed(2)} MB`);
