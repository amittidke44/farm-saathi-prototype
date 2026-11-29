# FarmSaathi AI Chatbot — Drop-In Integration Kit

Add a live, trained agricultural AI chatbot to **`amittidke44/farm-saathi-prototype`** (GitHub Pages) with zero backend servers and zero API keys.

## What's Included
- **`farmsaathi-chatbot-widget.js`** — Self-contained drop-in script with an in-browser TF-IDF NLP engine trained on 16 verified ICAR, Dr. PDKV Akola, Soil Health Card, PIB MSP (2026-27 / 2027-28), and IMD GKMS documents, plus live **Open-Meteo** weather & spraying advisories.
- **`agri-knowledge-base.json`** — The structured training dataset with source attribution URLs.

## Option 1: Add Floating Chatbot Widget (1-Line Embed)
1. Copy `farmsaathi-chatbot-widget.js` into the root folder of your `farm-saathi-prototype` repository.
2. Add this before `</body>` in `index.html`:
```html
<script src="./farmsaathi-chatbot-widget.js"></script>
<script>
  FarmSaathiBot.init({ defaultDistrict: 'Nagpur' });
</script>
```
3. Commit and push to GitHub Pages.

## Option 2: Replace the "Ask AI assistant" Placeholder Tab
Mount the chatbot directly inside your existing assistant container:
```html
<div id="farmsaathi-ai-root" style="height: 640px;"></div>
<script src="./farmsaathi-chatbot-widget.js"></script>
<script>
  FarmSaathiBot.mount('#farmsaathi-ai-root', { defaultDistrict: 'Nagpur' });
</script>
```

## Retrain Programmatically
```javascript
FarmSaathiBot.addTrainingDoc({
  id: 'custom-1',
  category: 'Crops',
  title: 'Local KVK Advisory',
  keywords: ['chilli', 'bhiwapur', 'thrips'],
  answer: 'Your verified local KVK advisory text...',
  source: 'KVK Nagpur'
});
```
