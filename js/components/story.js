// story section: edit the text below
mount(`
<section id="story">
<div class="w two">
<div class="rv">
<p class="k">The story</p>
<h2>Town at your door,<br>
<em>estates at your</em>
<br>window.</h2>
<p>Ponnu's Palace sits right in the heart of Gonikoppal, South Coorg — steps from the town's cafés and markets, yet every morning opens onto green coffee estates and cool, fresh hill air.</p>
<p style="margin:18px 0">Each of our six apartments is newly and fully furnished and air-conditioned in every room — made for families, friends and travellers who want to stay peacefully and celebrate together.</p>
<h3>${SITE.host}</h3>
<p class="k">Owner &amp; host</p>
</div>
<div class="rv" style="position:relative">
<div class="arch">
<img src="${SITE.images.tea}" alt="Estate in mist">
</div>
<div class="inset">
<img src="${SITE.images.living}" alt="Living room">
</div>
<svg class="badge" viewBox="0 0 100 100">
<path id="p" fill="none" d="M50 14a36 36 0 1 1-.1 0"/>
<text text-anchor="start">
<textPath href="#p" startOffset="2%" textLength="208" lengthAdjust="spacingAndGlyphs">PONNU'S PALACE · SOUTH COORG ·</textPath>
</text>
</svg>
</div>
</div>
</section>
`);
