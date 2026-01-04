Perfect, I’ve got the full picture of your project now.
Below is a clean, professional, GitHub-ready README.md written specifically for your portfolio, reflecting:
• Instagram + YouTube handling
• Glassmorphism UI
• Hero section + cinematic theme
• Category filtering
• Performance fixes you implemented
• Your real workflow (not generic fluff)
You can copy–paste this directly into README.md.

🎬 Shubham — Cinematic Video Portfolio
A modern, high-performance cinematic portfolio website built for showcasing professional video work across YouTube & Instagram.
Designed with glassmorphism UI, smooth animations, and a strong storytelling focus.
Crafting stories through the lens — frame by frame.

🌐 Live Preview
Local: http://localhost:3000
Deployment: (Add GitHub Pages / Vercel link after deploy)

✨ Key Features
🎥 Platform-Aware Video Handling
• ✅ YouTube videos → embedded iframe player
• ✅ Instagram reels → native redirect (no broken iframe, no scroll bug)
• Smart platform detection using project metadata
🖼️ Custom Thumbnails
• Instagram projects use custom glassmorphism thumbnails
• Thumbnails stored in:
• public/thumbnails/
• No heavy maxresdefault.jpg → faster loading
⚡ Performance Optimized
• Lightweight YouTube thumbnails (mqdefault.jpg)
• Lazy loading
• Category-based rendering
• No unnecessary iframe loading on homepage
🎨 Cinematic UI
• Glassmorphism cards
• Subtle background glow
• Mouse movement parallax effect
• Framer Motion animations
• Dark, professional aesthetic
🧠 Smart Categories
• All
• Commercial
• Podcast
• Promo
• Documentary
• Motion Graphics
• Brand Promotion
• Instagram (dedicated reel collection)
📱 Fully Responsive
• Desktop
• Tablet
• Mobile-first layout

🧩 Tech Stack
TechUsageNext.js (App Router)Core frameworkTypeScriptType safetyTailwind CSSStylingFramer MotionAnimationsLucide IconsIconsShadCN UIUI componentsInstagram Embed APIReel previewsYouTube EmbedVideo playback
📂 Project Structure
src/
 ├─ app/
 │  ├─ page.tsx          # Home (Hero + Projects)
 │  ├─ project/[id]/     # Project detail page
 │  ├─ layout.tsx        # Root layout
 │
 ├─ components/
 │  ├─ navbar.tsx
 │  ├─ footer.tsx
 │  ├─ glassmorphism-card.tsx
 │  ├─ mouse-move-effect.tsx
 │
 ├─ db/
 │  ├─ projects.ts       # All video data
 │  ├─ clients.ts
 │
 ├─ lib/
 │  ├─ helper.ts         # Platform + embed helpers
 │
public/
 ├─ thumbnails/          # Custom thumbnails
 ├─ companies/           # Client logos
 ├─ tools/               # Software icons
 ├─ bgg.jpg              # Background image

🎞️ Project Data Model
Each project follows a platform-aware structure:
{
  id: "prohome-bts-instagram",
  video_title: "ProHome | Behind The Scenes",
  video_description: "A behind-the-scenes look at a high-energy production day.",
  platform: "instagram", // or "youtube"
  video_link: "https://www.instagram.com/reel/xxxx",
  cover_image: "/thumbnails/prohome-bts.jpg",
  publish_date: "2025-08-19",
  client_name: "ProHome",
  client_image: "/companies/prohome.png",
  category: ["Brand Promotion", "Commercial", "Instagram"],
  duration: "0:30",
  software_used: ["DaVinci Resolve", "Sony FX30"]
}

🖼️ Custom Thumbnail Guide
📍 Where to store
public/thumbnails/
✅ Naming Examples
rs4-mini-instagram.jpg
sony-bravia-reel.jpg
prohome-bts.jpg
🧠 Why custom thumbnails?
• Instagram does not provide reliable thumbnails
• Keeps UI consistent
• Faster load
• Cinematic branding

🏠 Hero Section
• Full-screen cinematic hero
• Optional low-opacity background image
• Animated film/camera icons
• Smooth CTA buttons:
o View My Work
o Hire Me
You can change the background via:
backgroundImage: "url('/bgg.jpg')"

🚀 Getting Started
1️⃣ Clone Repository
git clone https://github.com/your-username/portfolio.git
cd portfolio
2️⃣ Install Dependencies
npm install
3️⃣ Run Development Server
npm run dev
4️⃣ Open Browser
http://localhost:3000

🧪 Common Fixes You Applied (Important)
✔ Instagram iframe scroll bug → fixed
✔ Wrong player rendering → fixed
✔ Slow homepage load → fixed
✔ Heavy thumbnails → optimized
✔ Platform-specific CTA text → added

📦 Deployment Notes
• Works perfectly on Vercel
• Ensure images are referenced without /public
• "/bgg.jpg" ❌ not "/public/bgg.jpg"

🧠 Design Philosophy
“Let the work speak.
UI should enhance — not distract.”
• Minimal
• Cinematic
• Fast
• Story-first

⭐ Final Note
This portfolio is not a template.
It is hand-crafted, optimized, and structured specifically for a filmmaker/editor workflow.



