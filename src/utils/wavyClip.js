/**
 * Generate a 72-point dual-sine wavy polygon clip-path string matching the original transition math.
 */
export function generateWavyPolygon(
  cx,
  cy,
  r,
  {
    numPoints = 72,
    waves1 = 7,
    amp1 = 0.085,
    waves2 = 14,
    amp2 = 0.035,
    phase = 0.0,
    scaleX = 1.25,
    scaleY = 1.05
  } = {}
) {
  if (r <= 0.5) {
    const pt = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    return `polygon(${new Array(numPoints).fill(pt).join(", ")})`;
  }

  const points = [];
  const step = (2 * Math.PI) / numPoints;
  for (let i = 0; i < numPoints; i++) {
    const theta = i * step;
    const wave =
      1.0 +
      amp1 * Math.sin(waves1 * theta + phase) +
      amp2 * Math.cos(waves2 * theta + phase * 1.6);
    const px = cx + r * wave * Math.cos(theta) * scaleX;
    const py = cy + r * wave * Math.sin(theta) * scaleY;
    points.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
  }
  return `polygon(${points.join(", ")})`;
}

export function calculateTargetRadius(origin, width, height) {
  const maxDist = Math.hypot(
    Math.max(origin.x, width - origin.x),
    Math.max(origin.y, height - origin.y)
  );
  return Math.ceil(maxDist * 1.85);
}

export function buildRevealKeyframes(origin, width, height) {
  const r = calculateTargetRadius(origin, width, height);
  return [
    generateWavyPolygon(origin.x, origin.y, 0, { waves1: 7, amp1: 0.085, waves2: 14, amp2: 0.035, phase: 0.0, scaleX: 1.25, scaleY: 1.05 }),
    generateWavyPolygon(origin.x + 22, origin.y - 12, r * 0.45, { waves1: 7, amp1: 0.09, waves2: 14, amp2: 0.035, phase: 1.2, scaleX: 1.25, scaleY: 1.05 }),
    generateWavyPolygon(origin.x + 10, origin.y - 5, r * 0.85, { waves1: 7, amp1: 0.075, waves2: 14, amp2: 0.025, phase: 2.2, scaleX: 1.2, scaleY: 1.05 }),
    generateWavyPolygon(origin.x, origin.y, r, { waves1: 7, amp1: 0.05, waves2: 14, amp2: 0.015, phase: 3.4, scaleX: 1.15, scaleY: 1.02 })
  ];
}

export function buildCloseKeyframes(origin, width, height) {
  const r = calculateTargetRadius(origin, width, height);
  return [
    generateWavyPolygon(origin.x, origin.y, r, { waves1: 9, amp1: 0.07, waves2: 18, amp2: 0.025, phase: 0.0, scaleX: 1.15, scaleY: 1.25 }),
    generateWavyPolygon(origin.x - 20, origin.y - 12, r * 0.8, { waves1: 9, amp1: 0.08, waves2: 18, amp2: 0.03, phase: 1.0, scaleX: 1.15, scaleY: 1.25 }),
    generateWavyPolygon(origin.x - 28, origin.y - 18, r * 0.42, { waves1: 9, amp1: 0.085, waves2: 18, amp2: 0.03, phase: 2.0, scaleX: 1.15, scaleY: 1.25 }),
    generateWavyPolygon(origin.x, origin.y, 0, { waves1: 9, amp1: 0.08, waves2: 18, amp2: 0.025, phase: 3.0, scaleX: 1.15, scaleY: 1.25 })
  ];
}
