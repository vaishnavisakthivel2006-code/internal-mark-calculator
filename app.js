(function () {
  const STORAGE_KEY = 'imc';

  const SAMPLE_SUBJECTS = [
    {
      id: 'sub-1',
      name: 'Matrix and Vector Calculus',
      formula: { attendance: 5, assignmentCaseStudy: 10, test: 25, seminar: 0 },
      marks: { attendancePct: 92, seminar: 0, caseStudy: 4, assignment: 4, testOutOf60: 45 },
      target: 36
    },
    {
      id: 'sub-2',
      name: 'Engineering Physics',
      formula: { attendance: 5, assignmentCaseStudy: 10, test: 25, seminar: 0 },
      marks: { attendancePct: 96, seminar: 0, caseStudy: 4, assignment: 4, testOutOf60: 48 },
      target: 38
    },
    {
      id: 'sub-3',
      name: 'Applied Chemistry 1',
      formula: { attendance: 5, assignmentCaseStudy: 10, test: 25, seminar: 0 },
      marks: { attendancePct: 88, seminar: 0, caseStudy: 4, assignment: 3, testOutOf60: 42 },
      target: 35
    },
    {
      id: 'sub-4',
      name: 'Problem Solving using C Programming',
      formula: { attendance: 5, assignmentCaseStudy: 10, test: 25, seminar: 0 },
      marks: { attendancePct: 97, seminar: 0, caseStudy: 5, assignment: 4, testOutOf60: 54 },
      target: 38
    },
    {
      id: 'sub-5',
      name: 'Technical Communication',
      formula: { attendance: 5, assignmentCaseStudy: 10, test: 25, seminar: 0 },
      marks: { attendancePct: 84, seminar: 0, caseStudy: 4, assignment: 4, testOutOf60: 40 },
      target: 34
    }
  ];

  function handleResetHook() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('reset') === '1') {
      localStorage.removeItem(STORAGE_KEY);
      history.replaceState(null, '', window.location.pathname);
      return true;
    }
    return false;
  }

  function loadSubjects(wasReset) {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch (e) {
        // Ignore invalid stored JSON and fall back below.
      }
    }
    if (wasReset) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      return [];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_SUBJECTS));
    return SAMPLE_SUBJECTS.slice();
  }

  function getAttendanceMarks(pct) {
    if (pct >= 96) return 5;
    if (pct >= 90) return 4;
    if (pct >= 86) return 3;
    if (pct >= 80) return 2;
    if (pct >= 75) return 1;
    return 0;
  }

  function calculateInternal(subject) {
    const f = subject.formula;
    const m = subject.marks;
    const totalMax = (f.attendance || 0) + (f.assignmentCaseStudy || 0) + (f.test || 0) + (f.seminar || 0);
    if (m.attendancePct === 0) {
      return { eligible: false, estimated: 0, totalMax };
    }
    const attMarks = Math.min(f.attendance || 0, getAttendanceMarks(m.attendancePct));
    const acMarks = Math.min(f.assignmentCaseStudy || 0, (m.assignment || 0) + (m.caseStudy || 0));
    const semMarks = Math.min(f.seminar || 0, m.seminar || 0);
    const testMarks = ((m.testOutOf60 || 0) / 60) * (f.test || 0);
    const estimated = Math.round((attMarks + acMarks + semMarks + testMarks) * 100) / 100;
    return { eligible: true, estimated, totalMax };
  }

  function renderSubjects(subjects) {
    const listEl = document.getElementById('subject-list');
    const countEl = document.getElementById('subject-count');
    countEl.textContent = subjects.length + ' / 10 subjects';

    if (subjects.length === 0) {
      listEl.innerHTML = '<div class="empty-state">No subjects yet.</div>';
      return;
    }

    listEl.innerHTML = '';
    subjects.forEach(function (sub) {
      const calc = calculateInternal(sub);
      const card = document.createElement('article');
      card.className = 'subject-card';

      const top = document.createElement('div');
      top.className = 'subject-top';

      const title = document.createElement('h3');
      title.className = 'subject-name';
      title.textContent = sub.name;

      const badge = document.createElement('span');
      badge.className = 'total-badge';
      badge.textContent = 'Total ' + calc.totalMax;

      top.appendChild(title);
      top.appendChild(badge);
      card.appendChild(top);

      const formulaLine = document.createElement('p');
      formulaLine.className = 'formula-line';
      formulaLine.textContent =
        'Formula: Attendance ' + sub.formula.attendance +
        ', Assignment + Case study ' + sub.formula.assignmentCaseStudy +
        ', Test ' + sub.formula.test;
      card.appendChild(formulaLine);

      const marksGrid = document.createElement('div');
      marksGrid.className = 'marks-grid';
      marksGrid.innerHTML =
        '<span>Attendance: ' + sub.marks.attendancePct + '%</span>' +
        '<span>Test: ' + sub.marks.testOutOf60 + ' / 60</span>' +
        '<span>Assignment + Case study: ' + ((sub.marks.assignment || 0) + (sub.marks.caseStudy || 0)) + '</span>' +
        '<span>Target: ' + sub.target + '</span>';
      card.appendChild(marksGrid);

      const resultRow = document.createElement('div');
      resultRow.className = 'result-row';

      const estEl = document.createElement('span');
      estEl.className = 'estimated-mark';
      estEl.textContent = calc.eligible
        ? 'Estimated: ' + calc.estimated + ' / ' + calc.totalMax
        : 'not eligible';

      const targetEl = document.createElement('span');
      targetEl.className = 'target-status';
      if (!calc.eligible) {
        targetEl.textContent = 'Attendance is 0%';
      } else {
        const diff = Math.round((sub.target - calc.estimated) * 100) / 100;
        if (diff <= 0) {
          targetEl.textContent = 'Target reached';
          targetEl.classList.add('reached');
        } else {
          targetEl.textContent = diff + ' more marks needed';
        }
      }

      resultRow.appendChild(estEl);
      resultRow.appendChild(targetEl);
      card.appendChild(resultRow);

      listEl.appendChild(card);
    });
  }

  const wasReset = handleResetHook();
  const subjects = loadSubjects(wasReset);
  renderSubjects(subjects);
})();
