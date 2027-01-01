# Hassan Ibrahim · Developer portfolio

[Visit the portfolio](https://hassan-a-h.github.io/hassan-ibrahim-portfolio/) · [Watch the ShopAssist demo](https://hassan-a-h.github.io/hassan-ibrahim-portfolio/#shopassist) · [Explore Natours](https://hassan-a-h.github.io/hassan-ibrahim-portfolio/#natours) · [LinkedIn](https://www.linkedin.com/in/enghassanahmed23/)

I built this single-page site with HTML, CSS and JavaScript. The projects section pairs a 57-second ShopAssist video with a preview of the Natours catalogue.

## ShopAssist AI

[Live demo](https://shopassist-8d1l.onrender.com/) · [17 backend tests](https://github.com/Hassan-A-H/ai-customer-support-agent/actions/runs/50489608444) · [Source code](https://github.com/Hassan-A-H/ai-customer-support-agent) · [Screenshots](https://github.com/Hassan-A-H/ai-customer-support-agent#demo) · [Retrieval evaluation](https://github.com/Hassan-A-H/ai-customer-support-agent#retrieval-evaluation)

The agent can look up an order on its own. Cancelling one requires an explicit decision. The demo ends with a rejection so you can see that the order stays unchanged.

## Natours

[Live demo](https://natours-eehj.onrender.com/) · [Source code](https://github.com/Hassan-A-H/Natours) · [43 tests and deployment](https://github.com/Hassan-A-H/Natours/actions/runs/53201726988) · [Release v1.1.0](https://github.com/Hassan-A-H/Natours/releases/tag/v1.1.0)

The app verifies Stripe payment events and prevents duplicate bookings when a notification arrives twice. The demo uses test payments. See the [demo account and test instructions](https://github.com/Hassan-A-H/Natours#live-demo).

## Burger Ordering System

[React and Redux source code](https://github.com/Hassan-A-H/react-burger-app)

## Preview locally

Run this from the repository root and open [the local preview](http://127.0.0.1:8000/). Press Ctrl+C to stop the server. No build step is required.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

## Source guide

- [index.html](index.html) contains the project cards, video player, education and contact links.
- [css/style.css](css/style.css) defines the layout and responsive styles.
- [js/main.js](js/main.js) handles mobile navigation, scrolling and canvas animation.
- [Natours catalogue](assets/natours.png) shows three sample tours from the [v1.1.0 release](https://github.com/Hassan-A-H/Natours/blob/v1.1.0/docs/screenshots/catalogue-v1.1.png).
- [Video poster](assets/shopassist.png) and [demo recording](assets/shopassist.mp4) are served directly from the repository.
