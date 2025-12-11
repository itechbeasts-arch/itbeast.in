\# IT Beast - Complete Setup Guide



\## 🚀 Quick Start



\### Prerequisites

\- Node.js 18+ installed

\- Git installed

\- GitHub account

\- Netlify account (free tier)



\### Step 1: Initialize Project



```bash

\# Create new directory

mkdir it-beast

cd it-beast



\# Initialize npm project

npm init -y



\# Install dependencies

npm install astro@latest @astrojs/mdx@latest @astrojs/sitemap@latest @astrojs/tailwind@latest @astrojs/rss@latest tailwindcss@latest sharp@latest



\# Install dev dependencies

npm install -D @tailwindcss/typography prettier prettier-plugin-astro prettier-plugin-tailwindcss

```



\### Step 2: Initialize Astro



```bash

\# Initialize Astro (if not using template)

npm create astro@latest . -- --template minimal



\# Initialize Tailwind

npx tailwindcss init

```



\### Step 3: Create Folder Structure



```bash

\# Create all necessary folders

mkdir -p src/{components,layouts,pages,content/{blog,authors},styles,utils}

mkdir -p public/{admin,images/uploads}

```



\### Step 4: Copy Configuration Files



Copy all the provided configuration files:

\- `package.json`

\- `astro.config.mjs`

\- `tailwind.config.cjs`

\- `netlify.toml`

\- `src/content/config.ts`

\- `src/styles/global.css`



\### Step 5: Create Components



Copy all component files to their respective directories:

\- All `.astro` files to `src/components/`

\- Layout files to `src/layouts/`

\- Page files to `src/pages/`



---



\## 📝 Setting Up Netlify CMS



\### Step 1: Netlify CMS Configuration



1\. Copy `public/admin/config.yml` and `public/admin/index.html`

2\. These files enable the CMS interface



\### Step 2: Push to GitHub



```bash

git init

git add .

git commit -m "Initial commit - IT Beast setup"

git branch -M main

git remote add origin YOUR\_GITHUB\_REPO\_URL

git push -u origin main

```



\### Step 3: Deploy to Netlify



1\. \*\*Login to Netlify\*\* (https://netlify.com)

2\. Click \*\*"Add new site" → "Import an existing project"\*\*

3\. Choose \*\*GitHub\*\* and authorize

4\. Select your \*\*it-beast\*\* repository

5\. Build settings:

&nbsp;  - Build command: `npm run build`

&nbsp;  - Publish directory: `dist`

6\. Click \*\*"Deploy site"\*\*



\### Step 4: Enable Netlify Identity



1\. Go to \*\*Site settings → Identity\*\*

2\. Click \*\*"Enable Identity"\*\*

3\. Under \*\*Registration preferences\*\*, select \*\*"Invite only"\*\*

4\. Under \*\*External providers\*\*, optionally enable GitHub/Google login

5\. Under \*\*Services → Git Gateway\*\*, click \*\*"Enable Git Gateway"\*\*



\### Step 5: Invite Users



1\. Go to \*\*Identity tab\*\*

2\. Click \*\*"Invite users"\*\*

3\. Enter email addresses for authors/editors

4\. Users will receive invitation emails



\### Step 6: Access CMS



1\. Go to `https://your-site.netlify.app/admin`

2\. First-time users click the invitation link

3\. Set password and login

4\. Start creating content!



---



\## 📧 Newsletter Setup (EmailOctopus)



\### Step 1: Create EmailOctopus Account



1\. Go to https://emailoctopus.com

2\. Sign up for \*\*free account\*\* (2,500 subscribers)

3\. Verify your email



\### Step 2: Create List



1\. In dashboard, click \*\*"Lists" → "New list"\*\*

2\. Name it "IT Beast Newsletter"

3\. Copy the \*\*List ID\*\* from URL (format: `XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX`)



\### Step 3: Get Form Code



1\. Go to \*\*"Forms" → "Embedded forms"\*\*

2\. Copy the form action URL

3\. Extract the List ID



\### Step 4: Update Newsletter Component



In `src/components/Newsletter.astro`:

```javascript

const emailOctopusListId = 'YOUR\_LIST\_ID\_HERE';

```



\### Alternative: Mailchimp Setup



If using Mailchimp instead:

1\. Create account at https://mailchimp.com

2\. Create audience

3\. Get embed form code

4\. Replace EmailOctopus form with Mailchimp form in Newsletter component



---



\## 🎨 Customization Guide



\### Branding Colors



Edit `tailwind.config.cjs`:

```javascript

colors: {

&nbsp; 'brand-blue': {

&nbsp;   50: '#your-color',

&nbsp;   // ... customize all shades

&nbsp; },

}

```



\### Logo



1\. Create logo SVG or image

2\. Place in `public/images/logo.svg`

3\. Update Header component with your logo



\### Fonts



Change fonts in `tailwind.config.cjs`:

```javascript

fontFamily: {

&nbsp; sans: \['Your Sans Font', 'system-ui', 'sans-serif'],

&nbsp; display: \['Your Display Font', 'system-ui', 'sans-serif'],

}

```



Update Google Fonts link in `BaseLayout.astro`



---



\## ✍️ Creating Content



\### Creating a Blog Post



\*\*Option 1: Via Netlify CMS (Recommended for non-technical users)\*\*

1\. Go to `/admin`

2\. Click \*\*"New Blog Post"\*\*

3\. Fill in all fields

4\. Upload hero image

5\. Write content in markdown editor

6\. Click \*\*"Publish"\*\*



\*\*Option 2: Manually via Git\*\*

1\. Create file: `src/content/blog/my-post.md`

2\. Add frontmatter:

```markdown

---

title: "Your Post Title"

description: "Brief description"

pubDate: 2025-01-15

author: "Vijay Mishra"

heroImage: "/images/uploads/your-image.jpg"

category: "erp"

tags: \["dynamics", "nav", "business central"]

featured: false

draft: false

---



Your content here...

```



\### Categories



Available categories:

\- `news` - Latest tech news

\- `erp` - ERP \& Enterprise solutions

\- `martech` - Marketing technology

\- `ai` - AI \& Analytics

\- `reviews` - Product reviews

\- `tutorials` - How-to guides

\- `insights` - Founder's insights



\### Featured Posts



Set `featured: true` in frontmatter to display in homepage carousel



---



\## 🔒 Security Best Practices



\### 1. Environment Variables



Never commit sensitive data. Use Netlify environment variables:

1\. Go to \*\*Site settings → Environment variables\*\*

2\. Add variables like API keys

3\. Access in code: `import.meta.env.YOUR\_VAR`



\### 2. Content Security Policy



Already configured in `netlify.toml`. Adjust as needed for third-party scripts.



\### 3. User Roles



Configure in Netlify CMS `config.yml`:

```yaml

\# Limit certain users to specific collections

```



\### 4. Backup Strategy



\- Netlify provides automatic backups

\- All content is in Git (version controlled)

\- Export content regularly from Netlify CMS



---



\## 📊 SEO Optimization



\### Built-in SEO Features



✅ Automatic sitemap generation

✅ RSS feed at `/rss.xml`

✅ OpenGraph meta tags

✅ Twitter Cards

✅ Semantic HTML

✅ Image optimization

✅ Lazy loading



\### Google Search Console Setup



1\. Verify site ownership

2\. Submit sitemap: `https://your-site.com/sitemap-index.xml`

3\. Monitor indexing status



\### Schema Markup



Add JSON-LD schema to blog posts for rich snippets:

```html

<script type="application/ld+json">

{

&nbsp; "@context": "https://schema.org",

&nbsp; "@type": "Article",

&nbsp; "headline": "...",

&nbsp; "author": "..."

}

</script>

```



---



\## 🚀 Performance Optimization



\### Already Implemented



\- ✅ Astro Islands (zero JS by default)

\- ✅ Image optimization with Sharp

\- ✅ Minified CSS/JS

\- ✅ CDN via Netlify

\- ✅ Preload critical fonts

\- ✅ Lazy loading images



\### Additional Optimizations



1\. \*\*Enable Netlify Asset Optimization\*\*

&nbsp;  - Site settings → Asset optimization

&nbsp;  - Enable all options



2\. \*\*Use WebP Images\*\*

&nbsp;  - Convert all images to WebP

&nbsp;  - Use `<picture>` element for fallbacks



3\. \*\*Monitor Performance\*\*

&nbsp;  - Run Lighthouse regularly

&nbsp;  - Target 90+ scores



---



\## 🔄 Hosting Multiple Sites



\### Netlify Multi-Site Strategy



\*\*Free Tier Limits:\*\*

\- Unlimited sites

\- 300 build minutes/month

\- 100GB bandwidth/month



\*\*Best Practices:\*\*

1\. Create separate GitHub repos for each site

2\. Deploy each to separate Netlify site

3\. Share common components via npm packages



\*\*Resource Management:\*\*

\- Each build takes ~2-3 minutes

\- ~100 builds possible per month on free tier

\- Bandwidth shared across all sites



\### Cloudflare Pages Alternative



\*\*Comparison:\*\*



| Feature | Netlify | Cloudflare Pages |

|---------|---------|------------------|

| Build minutes | 300/month | 500/month |

| Bandwidth | 100GB | Unlimited |

| Sites | Unlimited | Unlimited |

| CMS | Built-in | External needed |



\*\*Cloudflare Setup:\*\*

1\. Push to GitHub

2\. Login to Cloudflare Pages

3\. Connect GitHub

4\. Build: `npm run build`

5\. Output: `dist`



---



\## 📦 Migration from WordPress



\### Export Content



1\. Use WordPress export tool

2\. Or use plugins like "WP All Export"

3\. Export as XML or JSON



\### Convert to Markdown



```bash

\# Install wordpress-export-to-markdown

npm install -g wordpress-export-to-markdown



\# Run conversion

npx wordpress-export-to-markdown

```



\### Manual Migration Steps



1\. Export WordPress posts

2\. Convert HTML to Markdown

3\. Update image paths

4\. Adjust frontmatter format

5\. Import to `src/content/blog/`



\### Redirects



Add to `netlify.toml`:

```toml

\[\[redirects]]

&nbsp; from = "/old-wordpress-url"

&nbsp; to = "/new-astro-url"

&nbsp; status = 301

```



---



\## 🛠️ Development Commands



```bash

\# Start dev server

npm run dev



\# Build for production

npm run build



\# Preview production build

npm run preview



\# Format code

npx prettier --write .

```



---



\## 🐛 Troubleshooting



\### Build Fails on Netlify



\*\*Issue:\*\* Module not found

\*\*Solution:\*\* Ensure all dependencies in `package.json`



\*\*Issue:\*\* Image optimization fails

\*\*Solution:\*\* Check Sharp installation: `npm install sharp`



\### CMS Not Loading



\*\*Issue:\*\* Cannot access /admin

\*\*Solution:\*\* 

1\. Check Netlify Identity is enabled

2\. Verify Git Gateway is enabled

3\. Clear cache and try again



\### Newsletter Form Not Working



\*\*Issue:\*\* CORS error

\*\*Solution:\*\* Forms use `no-cors` mode - this is expected



\*\*Issue:\*\* Email not collecting

\*\*Solution:\*\* Verify EmailOctopus List ID is correct



---



\## 📞 Support \& Resources



\- \*\*Astro Docs:\*\* https://docs.astro.build

\- \*\*Netlify CMS:\*\* https://www.netlifycms.org/docs

\- \*\*TailwindCSS:\*\* https://tailwindcss.com/docs

\- \*\*EmailOctopus:\*\* https://emailoctopus.com/api-documentation



---



\## 🎯 Next Steps



1\. ✅ Complete setup following this guide

2\. ✅ Customize branding and colors

3\. ✅ Create first blog post

4\. ✅ Invite team members

5\. ✅ Set up newsletter

6\. ✅ Configure analytics

7\. ✅ Submit to search engines

8\. ✅ Start publishing regularly!



---



\*\*Questions?\*\* Open an issue on GitHub or contact support.

