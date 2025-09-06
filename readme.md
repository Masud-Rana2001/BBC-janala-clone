# BBC Bangla Clone

A simple BBC Bangla news clone built with HTML, CSS (Tailwind, DaisyUI), and vanilla JavaScript. News and categories are fetched from a public API.

## Features

- Browse news by category
- View news details in a modal
- Bookmark news articles
- Responsive design

## File Structure

```
index.html
style.css
tailwind.config.js
assets/
  bbc-fav-icon.png
  logo.png
script/
  index.js
```

## API Endpoints

All data is fetched from [https://news-api-fs.vercel.app](https://news-api-fs.vercel.app):

- **Get Categories:**  
  `https://news-api-fs.vercel.app/api/categories`  
  Returns a list of news categories.

- **Get News by Category:**  
  `https://news-api-fs.vercel.app/api/categories/{id}`  
  Returns articles for a given category ID.

- **Get News Details:**  
  `https://news-api-fs.vercel.app/api/news/{id}`  
  Returns details for a specific news article.

## Getting Started

1. Clone this repository.
2. Open `index.html` in your browser.
3. Make sure you have internet access for CDN styles and API.

## Credits

- [Tailwind CSS](https://tailwindcss.com/)
- [DaisyUI](https://daisyui.com/)
- [Font Awesome](https://fontawesome.com/)
- [Noto Serif Bengali](https://fonts.google.com/specimen/Noto+Serif+Bengali)

##