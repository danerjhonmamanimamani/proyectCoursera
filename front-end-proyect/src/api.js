// Coursera Capstone API wrapper.
// Calls window.fetchAPI / window.submitAPI when loaded from index.html,
// with an identical deterministic fallback when blocked by MIME/nosniff or in Jest.

const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    s = (s * a) % m;
    return s / m;
  };
};

function fallbackFetchAPI(date) {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) {
      result.push(i + ':00');
    }
    if (random() < 0.5) {
      result.push(i + ':30');
    }
  }
  return result;
}

export function fetchAPI(date) {
  if (typeof window !== 'undefined' && typeof window.fetchAPI === 'function') {
    return window.fetchAPI(date);
  }
  return fallbackFetchAPI(date);
}

export function submitAPI(formData) {
  if (typeof window !== 'undefined' && typeof window.submitAPI === 'function') {
    return window.submitAPI(formData);
  }
  return true;
}
