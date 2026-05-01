const params = new URLSearchParams(location.search);
const stats = JSON.parse(params.get('stats') || '{}');
const tags = JSON.parse(params.get('tags') || '[]');

const statsEl = document.getElementById('stats');
const tagsEl = document.getElementById('tags');

Object.entries(stats).forEach(([key, value]) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<strong>${key}</strong><span>${value}</span>`;
  statsEl.appendChild(card);
});

if (!Object.keys(stats).length) {
  const empty = document.createElement('div');
  empty.className = 'card';
  empty.innerHTML = '<strong>No stats</strong><span>Provide dashboard payload.</span>';
  statsEl.appendChild(empty);
}

tags.forEach(item => {
  const li = document.createElement('li');
  li.innerHTML = `<span>${item.tag}</span><strong>${item.count}</strong>`;
  tagsEl.appendChild(li);
});

if (!tags.length) {
  const li = document.createElement('li');
  li.innerHTML = '<span>No tags</span><strong>0</strong>';
  tagsEl.appendChild(li);
}
