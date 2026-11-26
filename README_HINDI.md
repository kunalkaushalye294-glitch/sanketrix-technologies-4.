# SANKETRIX TECHNOLOGIES — Website Starter

यह एक responsive static website starter है। इसे चलाने के लिए Node.js या paid hosting की जरूरत नहीं है।

## 1) Laptop पर चलाना
1. ZIP extract करें।
2. `index.html` पर double-click करें।
3. वेबसाइट Chrome में खुल जाएगी।

बेहतर development के लिए VS Code में folder खोलें और Live Server extension इस्तेमाल करें।

## 2) Publish करने से पहले जरूरी बदलाव
**A. Email सेट करें**
- `script.js` खोलें।
- `const BUSINESS_EMAIL = "hello@sanketrix.com";` को अपने वास्तविक business email से बदलें।
- अभी दिया गया email placeholder है; यह किसी वास्तविक inbox का दावा नहीं है।
- Contact form mail app में draft खोलता है; यह अभी server पर form submit नहीं करता।

**B. Brand/Legal**
- SANKETRIX TECHNOLOGIES अभी working brand name है, registered company होने का दावा नहीं है।
- MCA company-name search और IP India trademark search करें।
- Domain उपलब्धता जाँचकर ही domain खरीदें।
- अपने सही business address, email, privacy policy और terms जोड़ें।

**C. Services**
- केवल वही सेवाएँ advertise करें जिन्हें आप वास्तव में deliver कर सकते हैं।
- अभी portfolio में कोई fabricated client, testimonial, certification या case study शामिल नहीं है।

## 3) Free hosting विकल्प
- GitHub Pages: https://pages.github.com/
- Netlify: https://www.netlify.com/
- Cloudflare Pages: https://pages.cloudflare.com/

Static website को GitHub repository में upload करके Pages enable किया जा सकता है।

## 4) Folder structure
- `index.html` — website content
- `styles.css` — design and responsive layout
- `script.js` — navigation and contact form behaviour
- `assets/logo.svg` — editable vector logo

## 5) सीमाएँ
यह पहला front-end setup है। इसमें अभी backend, login, database, payment gateway, AI API integration, analytics या वास्तविक server-side enquiry storage नहीं है। इन्हें सुरक्षित तरीके से अलग चरण में जोड़ा जाएगा।
