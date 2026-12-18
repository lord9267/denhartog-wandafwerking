(() => {
  const panel = document.getElementById('wandmeter');
  const rows = panel.querySelector('[data-rows]');
  const total = panel.querySelector('output');
  const next = panel.querySelector('[data-price]');
  const format = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 4 });
  let count = 0;

  function update() {
    let area = 0;
    let complete = true;
    for (const row of rows.children) {
      const values = Array.from(row.querySelectorAll('input'), field => {
        const value = field.value.trim().replace(',', '.');
        const ok = /^\d{1,4}(\.\d{1,2})?$/.test(value) && Number(value) > 0;
        field.setAttribute('aria-invalid', String(!ok && value !== ''));
        return ok ? Math.round(Number(value) * 100) : 0;
      });
      if (!values[0] || !values[1]) complete = false;
      area += values[0] * values[1];
    }
    const m2 = area / 10000;
    next.hidden = !complete || m2 > 3000;
    if (!complete) {
      total.textContent = 'Vul elke lengte en hoogte in, bijvoorbeeld 2,60 meter.';
      return;
    }
    const label = format.format(m2) + ' m² wand. ';
    if (m2 > 3000) {
      total.textContent = label + 'Vraag voor meer dan 3.000 m² een offerte op maat aan.';
      return;
    }
    const estimate = m2 < 100 ? m2 : Math.round(m2);
    total.textContent = label + (m2 < 100 ? 'Onder 100 m² maken we een prijs op maat.' :
      (estimate !== m2 ? 'Voor de richtprijs rekenen we met ' + estimate + ' m².' : ''));
    next.textContent = m2 < 100 ? 'Vraag een prijs op maat' : 'Bereken mijn prijs';
    next.href = m2 < 100 ? '/#offerte' : '/prijscalculator/?m2=' + estimate;
  }

  function add(focus) {
    const row = panel.querySelector('template').content.firstElementChild.cloneNode(true);
    row.querySelector('legend').textContent = 'Wandgroep ' + (++count);
    const remove = row.querySelector('button');
    remove.setAttribute('aria-label', 'Verwijder wandgroep ' + count);
    remove.addEventListener('click', () => {
      row.remove();
      if (!rows.children.length) add(true);
      else panel.querySelector('[data-add]').focus();
      update();
    });
    rows.append(row);
    if (focus) row.querySelector('input').focus();
    update();
  }
  rows.addEventListener('input', update);
  panel.querySelector('[data-add]').addEventListener('click', () => add(true));
  add(false);
  panel.hidden = false;
})();
