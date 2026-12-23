# Sai Pranathi Boyina · 3D Interactive Product Designer Portfolio

> 🌐 **Live Portfolio:** [https://sai-pranathi-boyina.github.io/UIUX-Designer---Portfolio/](https://sai-pranathi-boyina.github.io/UIUX-Designer---Portfolio/)

An immersive, spatial 3D portfolio for **Sai Pranathi Boyina** — Product Designer specializing in UI/UX architecture, enterprise Figma Design Systems, and interactive WebGL experiences. Built with Three.js, live in-model 2D canvas texture streaming, and Blender 3D kinematics.

---

## 🌟 Interactive Zones & Experience

The portfolio transforms a traditional design CV into an interactive 3D studio environment:

| Section | Focus Prop | Experience & Functionality |
| :--- | :--- | :--- |
| **00 · Room (Home)** | Whole Studio | Cinematic fly-in camera overview with animated character and atmospheric studio lighting. |
| **01 · Skills** | 16" Laptop Screen | In-model interactive screen with tab switching across *Core Skills*, *Design Systems*, *Tools*, and *Engineering Sync*. |
| **02 · Experience** | Lanyard Badges Noticeboard | Interactive 3D ID badges with card-flip animations detailing product design roles, startup milestones, and leadership. |
| **03 · Projects** | 27" Desktop Monitor | Interactive multi-card carousel with live pagination pills, verified design metrics, and case study links. |
| **04 · Education** | Cupboard Wardrobe | Realistic wardrobe door hinge animations revealing academic credentials (B.Tech, Intermediate, SSC). |
| **05 · Contact** | Desk Smartphone | Portrait smartphone lock screen with live clock, direct email actions, 1-click CV download, and verified links. |

---

Every stop has its own address, such as `#projects/campus-connect` or `#contact`, so any part of the room can be linked.

Arrive to a dark room and the lamps come on one by one. Pranathi looks up, says hello and follows the cursor with her gaze. Click her, the desk lamp or the pear.

`overview.html` is only a fallback for devices that cannot draw 3D.

---

## 🛠️ Technology Stack

- **Three.js r128 (WebGL)** and **TWEEN.js**, both served from `vendor/`, so the site needs no CDN.
- **HTML5 Canvas 2D** textures drawn onto the laptop, monitor, phone and badges.
- **Blender** for the home office and character.
- **Vanilla JS and CSS**, no build step.

| File | Purpose |
| :--- | :--- |
| `index.html` | The 3D room |
| `room-routes.js` | Section and project links, titles, back button |
| `room-loader.js` | Model download with progress |
| `project-screens.js` | Project content, and the pages drawn on the monitor |
| `room-life.js` | Greeting, gaze, steam and dust |
| `room-ui.css` | Loading state, entrance and bottom bars |
| `mobile.js`, `mobile.css` | Phone and tablet layout |
| `overview.html`, `overview.css` | Fallback without 3D |

### Updating the model

Replace `home_office.glb`, then update its byte count in `room-loader.js` so the progress bar stays accurate.

### Updating project text

Project copy lives in two places: `projectsData` in `index.html` (the room) and `overview.html` (the fallback).

---

## 🚀 Local Development & Preview

```bash
git clone https://github.com/Sai-Pranathi-Boyina/UIUX-Designer---Portfolio.git
cd UIUX-Designer---Portfolio
python3 -m http.server 8000
```

Open `http://localhost:8000/` in your browser.

---

## 📄 License & Attribution

Designed and created for **Sai Pranathi Boyina**'s professional design portfolio. All 3D assets, textures, and custom interactions are configured for personal portfolio display.

---

## 📬 Contact & Inquiries

- **Email**: boyinasaipranathi@gmail.com
- **LinkedIn**: [Sai Pranathi Boyina](https://www.linkedin.com/in/sai-pranathi-boyina-193ba723b/)
- **Twine**: [twine.net/boyinasaipranathi679](https://www.twine.net/boyinasaipranathi679)
