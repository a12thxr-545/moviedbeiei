# TMDB Clone - ฐานข้อมูลภาพยนตร์และซีรีส์

A beautiful clone of [TheMovieDB.org](https://www.themoviedb.org) built with Next.js 16, React 19, and TypeScript.

![TMDB Clone Screenshot](/.github/screenshot.png)

## ✨ Features

- 🎬 **หน้าหลัก** - แสดงหนังและซีรีส์ที่กำลัง Trending, Popular, Now Playing
- 🎥 **รายละเอียดหนัง** - ข้อมูลเต็มรูปแบบ, นักแสดง, ตัวอย่าง, หนังที่คล้ายกัน
- 📺 **รายละเอียดซีรีส์** - Seasons, Episodes, นักแสดง
- 👤 **รายละเอียดบุคคล** - ประวัติ, ผลงาน
- 🔍 **ค้นหา** - ค้นหาหนัง, ซีรีส์ และบุคคล
- 🌙 **Dark Theme** - ธีมมืดสวยงามตามแบบ TMDB
- 📱 **Responsive** - รองรับทุกขนาดหน้าจอ
- ⚡ **API Routes** - RESTful API สำหรับ frontend

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ หรือ Bun
- TMDB API Key (ฟรี)

### Installation

1. Clone the repository

```bash
git clone <your-repo-url>
cd my-app
```

2. Install dependencies

```bash
npm install
# หรือ
bun install
```

3. สร้างไฟล์ `.env.local` และเพิ่ม API Key

```bash
# สร้างไฟล์ .env.local
echo "TMDB_API_KEY=your_api_key_here" > .env.local
```

> 📝 **วิธีขอ TMDB API Key:**
> 1. สมัครสมาชิกที่ [themoviedb.org/signup](https://www.themoviedb.org/signup)
> 2. ไปที่ [Settings > API](https://www.themoviedb.org/settings/api)
> 3. ขอ API Key (เลือก Developer)
> 4. คัดลอก API Key มาใส่ในไฟล์ `.env.local`

4. Run the development server

```bash
npm run dev
# หรือ
bun dev
```

5. เปิด [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
my-app/
├── app/
│   ├── api/                 # API Routes
│   │   ├── genres/          # GET /api/genres
│   │   ├── movies/          # GET /api/movies
│   │   ├── person/          # GET /api/person
│   │   ├── search/          # GET /api/search
│   │   ├── trending/        # GET /api/trending
│   │   └── tv/              # GET /api/tv
│   ├── movie/
│   │   ├── [id]/            # Movie details page
│   │   └── page.tsx         # Movies list page
│   ├── person/
│   │   └── [id]/            # Person details page
│   ├── search/              # Search page
│   ├── tv/
│   │   ├── [id]/            # TV show details page
│   │   └── page.tsx         # TV shows list page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/
│   ├── Footer.tsx           # Footer component
│   ├── HeroSection.tsx      # Hero section with search
│   ├── MediaSection.tsx     # Movies/TV grid section
│   ├── MovieCard.tsx        # Movie/TV card component
│   ├── Navbar.tsx           # Navigation bar
│   └── RatingCircle.tsx     # Rating circle component
├── lib/
│   └── tmdb.ts              # TMDB API functions
└── public/
    └── no-image.svg         # Placeholder image
```

## 🔌 API Routes

### Trending
```
GET /api/trending?type=all&time=day
- type: movie | tv | all
- time: day | week
```

### Movies
```
GET /api/movies?action=popular&page=1
- action: popular | now_playing | upcoming | top_rated | details | credits | videos | similar | discover
- id: (required for details, credits, videos, similar)
- page: 1-500
- genre: genre ID (for discover)
- year: year (for discover)
```

### TV Shows
```
GET /api/tv?action=popular&page=1
- action: popular | airing_today | on_the_air | top_rated | details | credits | videos | similar | discover
- id: (required for details, credits, videos, similar)
- page: 1-500
```

### Search
```
GET /api/search?q=query&type=multi&page=1
- q: search query (required)
- type: multi | movie | tv
- page: 1-500
```

### Person
```
GET /api/person?id=123&action=details
- id: person ID (required)
- action: details | credits | full
```

### Genres
```
GET /api/genres
Returns: { movie: [...], tv: [...] }
```

## 🎨 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** CSS Variables + Custom Design System
- **API:** TMDB API v3
- **Fonts:** Geist Sans & Geist Mono

## 🌈 Design Features

- **Dark Theme** with TMDB-style colors
- **Glassmorphism** effects
- **Smooth animations** and transitions
- **Rating circles** with color coding
- **Responsive grid** layouts
- **Custom scrollbars**

## 📝 License

MIT License - feel free to use this project for learning purposes.

## 🙏 Credits

- Data provided by [The Movie Database (TMDB)](https://www.themoviedb.org)
- This product uses the TMDB API but is not endorsed or certified by TMDB.
