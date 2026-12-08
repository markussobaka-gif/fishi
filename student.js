document.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('data/student.json');
    const d = await res.json();

    document.getElementById('program-info').innerHTML = `
      <p><strong>${d.program.title}</strong></p>
      <p>${d.program.description}</p>
      <p><a href="${d.program.url}" target="_blank" rel="noopener">Сайт образовательной программы</a></p>
    `;

    const people = [
      { role: 'Студент', data: d.student, extra: `
          <p><a href="${d.student.control1}" target="_blank">Контрольная 1</a> ·
             <a href="${d.student.control2}" target="_blank">Контрольная 2</a></p>` },
      { role: 'Руководитель программы', data: d.head, extra: `
          <p><a href="${d.head.page}" target="_blank">Страница руководителя</a></p>` },
      { role: 'Менеджер программы', data: d.manager, extra: `
          <p><a href="${d.manager.page}" target="_blank">Страница менеджера</a></p>` }
    ];

    document.getElementById('people-grid').innerHTML = people.map(p => `
      <div class="profile-card">
        <img src="${p.data.photo}" alt="${p.data.name}">
        <h3>${p.role}</h3>
        <p><strong>${p.data.name}</strong></p>
        <p><a href="mailto:${p.data.email}">${p.data.email}</a></p>
        ${p.extra}
      </div>
    `).join('');
  } catch (e) {
    console.error(e);
    document.getElementById('program-info').textContent = 'Не удалось загрузить данные.';
  }
});