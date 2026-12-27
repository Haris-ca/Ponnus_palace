// gallery section: edit the text below
mount(`
<section id="gallery" style="background:var(--s)">
<div class="w">
<p class="k">Gallery</p>
<h2 class="rv">Glimpses of<br>
<em>the palace.</em>
</h2>
<div class="gal rv">
<figure>
<img src="${SITE.images.hero}" alt="">
</figure>
<figure>
<img src="${SITE.images.bed}" alt="">
</figure>
<figure>
<img src="${SITE.images.night}" alt="">
</figure>
<figure>
<img src="${SITE.images.roof}" alt="">
</figure>
<figure>
<img src="${SITE.images.tea}" alt="">
</figure>
<figure>
<img src="${SITE.images.living}" alt="">
</figure>
<figure>
<img src="${SITE.images.lights}" alt="">
</figure>
</div>
</div>
</section>
<dialog onclick="this.close()">
<img alt="">
</dialog>
`);
