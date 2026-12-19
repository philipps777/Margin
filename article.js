const ARTICLE_DATA = {
  category: "Geography and History • Wikipedia",
  tag: "A Place in History",
  title: "La Jument Lighthouse: A Tower Built Against the Atlantic",
  lead: "How one of the world's most famous lighthouses was built on a lonely rock off Brittany—and why a photograph from 1989 became an icon of photojournalism.",
  source: "Based on Wikipedia",
  readTime: "Margins • Scroll-window demo",

  partOne: `
    <p><strong>La Jument</strong> (<em>Phare de la Jument</em>) is a lighthouse built roughly 300 metres from the coast of Ushant in northwest France. The Iroise Sea around this stretch of coast was long regarded as a graveyard for ships because of powerful tides, submerged reefs and sudden Atlantic storms.</p>
    <p>More than thirty ships were wrecked near the island between 1888 and 1904 alone. Funding for the tower came from French engineer Charles Eugène Potron de Xaintrailles, who had nearly lost his life in these waters during a shipwreck.</p>
    <div class="fact-box"><strong>Fact:</strong> Construction began in 1904 and took seven years. Workers could land on the rock only during rare moments of complete calm.</div>
  `,

  partTwo: `
    <h2>The famous photograph of December 1989</h2>
    <p>On 21 December 1989, a powerful storm swept across the Iroise Sea with waves reportedly reaching 20–30 metres. French photographer Jean Guichard chartered a helicopter to photograph the storm around Brittany's lighthouses.</p>
    <p>When lighthouse keeper Théodore Malgorn heard the helicopter, he thought rescuers had arrived and stepped onto the lower gallery. At that moment, a giant wave struck the rear wall of the tower. Guichard released the shutter just before the water enveloped the gallery; Malgorn narrowly made it back inside and shut the heavy door.</p>
    <p>The photograph won second place at the 1991 World Press Photo awards and circulated around the world, becoming a visual symbol of humanity confronting the ocean.</p>
  `
};

function initArticle() {
  document.getElementById("articleCategory").textContent = ARTICLE_DATA.category;
  document.getElementById("articleTag").textContent = ARTICLE_DATA.tag;
  document.getElementById("articleTitle").textContent = ARTICLE_DATA.title;
  document.getElementById("articleLead").textContent = ARTICLE_DATA.lead;
  document.getElementById("articleSource").textContent = ARTICLE_DATA.source;
  document.getElementById("articleReadTime").textContent = ARTICLE_DATA.readTime;
  document.getElementById("articlePartOne").innerHTML = ARTICLE_DATA.partOne;
  document.getElementById("articlePartTwo").innerHTML = ARTICLE_DATA.partTwo;
}

function updateProgressBar() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById("readingProgress").style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
}

document.addEventListener("DOMContentLoaded", initArticle);
window.addEventListener("scroll", updateProgressBar, { passive: true });
