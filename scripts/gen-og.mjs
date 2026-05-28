import sharp from "sharp";
import { writeFileSync } from "node:fs";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0A0E0A"/>
  <g font-family="JetBrains Mono, monospace" fill="#5BFF6A">
    <text x="60" y="120" font-size="24" fill="#3DAA47">chrisgoac@portfolio: ~</text>
    <text x="60" y="220" font-size="64" font-weight="700">chrisgoac.dev</text>
    <text x="60" y="290" font-size="28" fill="#C7D0C8">&gt; Fullstack developer. Backend &amp; bioinformatics.</text>
    <text x="60" y="330" font-size="28" fill="#C7D0C8">&gt; Building at Fagron Genomics, from Barcelona.</text>
    <text x="60" y="460" font-size="22" fill="#5BD6FF">help · experience · projects · skills · about · contact</text>
    <text x="60" y="560" font-size="20" fill="#3DAA47">chrisgoac@portfolio:~$ <tspan fill="#5BFF6A">_</tspan></text>
  </g>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync("public/og.png", png);
console.log("wrote public/og.png");
