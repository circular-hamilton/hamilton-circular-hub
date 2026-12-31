/* "What goes where?" item search for the Sorting Guide (playground).
   Sorting rules match the Sorting Game and the guide. Check new items against hamilton.ca before adding. */
(function () {
  // Where things go. "dot" is the colour used in the game's bins.
  const DEST = {
    recycle:   { label: 'Blue box: Containers',      dot: '#1f6fd1', more: 'guide.html#bins' },
    paper:     { label: 'Blue box: Paper',           dot: '#1d4f91', more: 'guide.html#bins' },
    organics:  { label: 'Green bin',                 dot: '#2e7d32', more: 'guide.html#bins' },
    garbage:   { label: 'Garbage',                   dot: '#3c4248', more: 'guide.html#bins' },
    ewaste:    { label: 'E-waste drop off',          dot: '#6a1b9a', more: 'map.html' },
    hazardous: { label: 'Hazardous waste drop off',  dot: '#d97724', more: 'guide.html#beyond' },
    pharmacy:  { label: 'Return to a pharmacy',      dot: '#d97724', more: 'guide.html#beyond' },
    reuse:     { label: 'Donate, swap or repair',    dot: '#235d3a', more: 'map.html' },
  };

  // n = name, k = other words people might type, b = where it goes, t = tip
  const ITEMS = [
    // Blue box: Containers
    { n: 'Plastic bottle', k: 'water bottle pop bottle drink', b: 'recycle', t: 'Empty and rinse. Leave the cap on.' },
    { n: 'Pop can', k: 'soda can drink can aluminum', b: 'recycle' },
    { n: 'Soup can', k: 'tin can food can metal can', b: 'recycle', t: 'Rinse it out.' },
    { n: 'Glass jar', k: 'jam jar pickle jar sauce jar', b: 'recycle', t: 'Empty glass jars are recyclable. Rinse first.' },
    { n: 'Glass bottle', k: 'wine bottle beer bottle', b: 'recycle' },
    { n: 'Milk jug', k: 'milk bottle plastic jug', b: 'recycle' },
    { n: 'Milk carton', k: 'carton', b: 'recycle', t: 'Cartons go with containers.' },
    { n: 'Juice box', k: 'drink box carton', b: 'recycle', t: 'Cartons go with containers in most programs.' },
    { n: 'Shampoo bottle', k: 'soap bottle conditioner detergent bottle', b: 'recycle', t: 'Rinse it out and recycle it.' },
    { n: 'Metal jar lid', k: 'lid cap metal', b: 'recycle', t: 'Metal lids go in the container box.' },
    { n: 'Yogurt tub', k: 'yoghurt container margarine tub plastic tub', b: 'recycle', t: 'Rinsed tubs go in the container box.' },
    { n: 'Ice cream tub', k: 'ice cream container', b: 'recycle', t: 'Rinsed tubs (margarine, yogurt, ice cream) go in the container box.' },
    { n: 'Honey jar', k: 'jar', b: 'recycle', t: 'Empty glass jars are recyclable. Rinse first.' },
    { n: 'Plastic bags', k: 'grocery bag shopping bag plastic bag', b: 'recycle', t: 'Bag all plastic bags together inside one bag, double tie it, and put it in the container box.' },

    // Blue box: Paper
    { n: 'Newspaper', k: 'paper', b: 'paper' },
    { n: 'Flyers and junk mail', k: 'junk mail flyer advertising', b: 'paper' },
    { n: 'Envelope', k: 'mail letter', b: 'paper' },
    { n: 'Magazine', k: 'catalogue', b: 'paper' },
    { n: 'Cardboard box', k: 'moving box shipping box amazon box', b: 'paper', t: 'Flatten it. If it has food on it, it goes in the green bin.' },
    { n: 'Cereal box', k: 'boxboard cracker box', b: 'paper', t: 'Boxboard goes with paper. Take the plastic liner out first.' },
    { n: 'Notebook', k: 'paper notebook exercise book', b: 'paper' },
    { n: 'Sticky notes', k: 'post it', b: 'paper', t: 'The small amount of glue is fine.' },
    { n: 'Toilet paper roll', k: 'paper towel roll cardboard tube', b: 'paper', t: 'The cardboard tube is clean paper.' },
    { n: 'Book pages', k: 'book paperback', b: 'paper', t: 'Paper pages recycle. Hard covers go in garbage. Books in good shape can be donated.' },

    // Green bin
    { n: 'Pizza box (greasy)', k: 'pizza box', b: 'organics', t: 'Paper or cardboard with food or grease on it goes in the green bin. A clean lid can go in the paper box.' },
    { n: 'Brown paper bag', k: 'paper bag lunch bag', b: 'organics', t: 'In Hamilton, brown paper bags go in the green bin.' },
    { n: 'Banana peel', k: 'fruit peel', b: 'organics' },
    { n: 'Apple core', k: 'fruit', b: 'organics' },
    { n: 'Vegetable peels', k: 'carrot peels potato peels scraps', b: 'organics' },
    { n: 'Bread', k: 'stale bread toast', b: 'organics' },
    { n: 'Coffee grounds', k: 'coffee filter', b: 'organics', t: 'Grounds and paper filters are compostable.' },
    { n: 'Tea bag', k: 'tea', b: 'organics' },
    { n: 'Meat and bones', k: 'chicken bones meat scraps leftovers', b: 'organics', t: 'Green bin programs accept meat and bones.' },
    { n: 'Fish scraps', k: 'fish', b: 'organics' },
    { n: 'Eggshells', k: 'egg shell', b: 'organics' },
    { n: 'Nut shells', k: 'peanut shells', b: 'organics' },
    { n: 'Paper towel', k: 'used paper towel kitchen towel', b: 'organics', t: 'Used paper towels go in the green bin.' },
    { n: 'Paper napkins', k: 'napkin serviette', b: 'organics' },
    { n: 'Tissues', k: 'kleenex facial tissue', b: 'organics', t: 'Facial tissues go in the green bin.' },
    { n: 'Waxed paper', k: 'wax paper', b: 'organics', t: 'Waxed paper goes in the green bin, not the paper box.' },
    { n: 'Popcorn kernels', k: 'popcorn', b: 'organics' },

    // Garbage
    { n: 'Candy wrapper', k: 'chip bag snack wrapper', b: 'garbage' },
    { n: 'Chewing gum', k: 'gum', b: 'garbage' },
    { n: 'Disposable mask', k: 'face mask', b: 'garbage' },
    { n: 'Plastic cutlery', k: 'plastic fork spoon knife utensils', b: 'garbage', t: 'Too small and mixed to recycle.' },
    { n: 'Toothbrush', k: 'regular toothbrush', b: 'garbage', t: 'An electric toothbrush is e-waste.' },
    { n: 'Rubber gloves', k: 'gloves', b: 'garbage' },
    { n: 'Broken toy', k: 'toy plastic toy', b: 'garbage', t: 'Toys in good shape can be donated. Toys with batteries are e-waste.' },
    { n: 'Broken glass', k: 'drinking glass wine glass broken', b: 'garbage', t: 'Drinking glasses and broken glass are not bottle glass. Wrap them safely first.' },
    { n: 'Mirror', k: 'mirror glass', b: 'garbage', t: 'Mirror glass is not the same as bottle glass.' },
    { n: 'Ceramic plate', k: 'mug dish ceramics pottery', b: 'garbage', t: 'Ceramics are not recyclable glass. Plates in good shape can be donated.' },
    { n: 'Light bulb (incandescent)', k: 'light bulb old bulb', b: 'garbage', t: 'Incandescent bulbs go in garbage. CFL bulbs are hazardous waste.' },
    { n: 'Hardcover book cover', k: 'hard cover', b: 'garbage', t: 'Hard covers go in garbage. The inside pages are paper.' },
    { n: 'Shiny gift wrap', k: 'wrapping paper foil glitter', b: 'garbage', t: 'Foil and glitter wrap cannot be recycled with paper.' },

    // E-waste
    { n: 'Batteries', k: 'battery aa aaa lithium', b: 'ewaste', t: 'Batteries can start fires in garbage trucks. Tape the ends and take them to a drop off.' },
    { n: 'Phone', k: 'cell phone smartphone mobile', b: 'ewaste', t: 'Back up and wipe your data first.' },
    { n: 'Laptop', k: 'computer notebook pc', b: 'ewaste', t: 'Back up and wipe your data first. Working laptops can be donated.' },
    { n: 'TV', k: 'television monitor screen', b: 'ewaste' },
    { n: 'Charging cable', k: 'charger cord cable usb', b: 'ewaste', t: 'Cables and chargers are electronics.' },
    { n: 'Headphones', k: 'earbuds earphones', b: 'ewaste' },
    { n: 'Keyboard and mouse', k: 'computer mouse keyboard', b: 'ewaste' },
    { n: 'Game controller', k: 'controller console', b: 'ewaste', t: 'Anything with a plug or battery is e-waste.' },
    { n: 'Smart watch', k: 'watch fitness tracker', b: 'ewaste', t: 'Small electronics still have batteries and metals worth recovering.' },
    { n: 'Electric toothbrush', k: 'toothbrush electric', b: 'ewaste', t: 'A regular toothbrush is garbage, but a battery powered one is e-waste.' },
    { n: 'Small appliance', k: 'toaster kettle lamp hair dryer blender', b: 'ewaste', t: 'Try a repair café first. If it cannot be fixed, it is e-waste.' },

    // Hazardous waste
    { n: 'Paint', k: 'leftover paint stain', b: 'hazardous', t: 'Take leftover paint to a City of Hamilton Community Recycling Centre.' },
    { n: 'Propane tank', k: 'propane cylinder bbq tank', b: 'hazardous', t: 'Never put propane tanks in any bin.' },
    { n: 'CFL light bulb', k: 'cfl fluorescent bulb tube', b: 'hazardous', t: 'CFL and fluorescent bulbs contain mercury.' },
    { n: 'Motor oil', k: 'oil antifreeze car fluids', b: 'hazardous' },
    { n: 'Household chemicals', k: 'solvent pesticide bleach chemicals', b: 'hazardous', t: 'Leftover chemicals go to hazardous waste, never down the drain.' },

    // Pharmacy
    { n: 'Medication', k: 'medicine pills prescription drugs', b: 'pharmacy', t: 'Most Ontario pharmacies take back unused medication for free.' },
    { n: 'Needles and sharps', k: 'sharps syringe needle', b: 'pharmacy', t: 'Ask your pharmacy for a sharps container and drop it back there.' },

    // Reuse
    { n: 'Clothing', k: 'clothes textiles shirt pants jacket', b: 'reuse', t: 'Donate or swap wearable clothes. Bring torn items to a repair café.' },
    { n: 'Shoes', k: 'boots sneakers', b: 'reuse', t: 'Donate shoes in wearable condition.' },
    { n: 'Furniture', k: 'couch chair table sofa', b: 'reuse', t: 'Working furniture can be donated, sold or given away in Buy Nothing groups.' },
    { n: 'Books', k: 'book', b: 'reuse', t: 'Books in good shape can be donated or swapped.' },
    { n: 'Bike', k: 'bicycle', b: 'reuse', t: 'Bike repair co-ops can fix it, or pass it on to someone who will.' },
  ];

  const norm = s => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const stem = w => w.length > 3 ? w.replace(/(es|s)$/, '') : w;

  function search(q) {
    const words = norm(q).split(' ').filter(Boolean).map(stem);
    if (!words.length) return [];
    return ITEMS.map(it => {
      const name = norm(it.n), all = name + ' ' + norm(it.k || '');
      let score = 0;
      for (const w of words) {
        if (name.startsWith(w)) score += 6;
        else if ((' ' + name).includes(' ' + w)) score += 4;
        else if ((' ' + all).includes(' ' + w)) score += 2;
        else if (all.includes(w)) score += 1;
        else return null; // every word must match somewhere
      }
      return { it, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score || a.it.n.localeCompare(b.it.n)).slice(0, 6).map(r => r.it);
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function render(q, out) {
    if (!q.trim()) { out.innerHTML = ''; return; }
    const results = search(q);
    if (!results.length) {
      out.innerHTML = `<p class="lookup-none">No match for "${esc(q)}" yet. Try another word, or
        <a href="community.html">ask in Community Q&amp;A</a>.</p>`;
      return;
    }
    out.innerHTML = `<ul class="lookup-list">${results.map(it => {
      const d = DEST[it.b];
      return `<li class="lookup-item">
        <div class="lookup-top"><strong>${esc(it.n)}</strong>
          <span class="dest"><i style="background:${d.dot}"></i>${esc(d.label)}</span></div>
        ${it.t ? `<p>${esc(it.t)}</p>` : ''}
      </li>`;
    }).join('')}</ul>`;
  }

  const input = document.getElementById('lookupInput');
  const out = document.getElementById('lookupResults');
  if (!input || !out) return;

  input.addEventListener('input', () => render(input.value, out));
  document.querySelectorAll('[data-try]').forEach(b => b.addEventListener('click', () => {
    input.value = b.dataset.try; render(input.value, out); input.focus();
  }));

  // Arriving from the Home page search: guide.html?q=...
  const q = new URLSearchParams(location.search).get('q');
  if (q) {
    input.value = q;
    render(q, out);
    document.getElementById('search').scrollIntoView();
  }
})();
