# Amos Ng

I leave things working a little better than I found them.

This is the source for my portfolio at **[amos-ng.com](https://amos-ng.com)**: a short look at the work I've done in cloud, distributed systems and data pipelines, told as stories about the decisions behind it.

## Inside
- **Modernising a legacy system**: integrating many data sources onto Oracle Cloud for a proof of concept (Oracle, 2022)
- **Teaching a farm to talk**: an IoT telemetry and control system for research greenhouses on Azure (Republic Polytechnic, 2023)
- **Getting decoys to compare notes**: honeypots on AWS that learn from each other's attacks without sharing their logs (2026)
- **Don't give them another screen**: a hackathon prototype that cues a busy preschool teacher on the wrist (HackRift, 2026). [Watch the video](https://www.youtube.com/watch?v=UH0OkfFuR4E) or [try the demo](https://meerkat-lemon.vercel.app/)
- **Side projects**: [The Cellar](https://amos-ng.com/cellartracker) and [Layover-Pi](https://amos-ng.com/Layover-Pi)

## Built with
Plain HTML, CSS and JavaScript, with no frameworks or build step: a landing page, plus one page per story. `race/` holds the horse race behind the line on the homepage; `race/drawing/horses.py` says how to add a horse. `story.js` and `story.css` hold what the stories share. The JavaScript is strictly typed through JSDoc, and `npm run check` type-checks and lints it. The Meerkat story wears that project's own branding instead of the portfolio's. It's hosted on GitHub Pages and designed mobile-first.

## Contact
[LinkedIn](https://www.linkedin.com/in/amos-ng-ksz) · [Email](mailto:hello@amos-ng.com)
