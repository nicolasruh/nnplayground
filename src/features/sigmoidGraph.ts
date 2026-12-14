import { SIGMOID } from '../neuralNetwork/HelperObjects';

type SigmoidGraphElements = {
  graph: SVGSVGElement;
  curve: SVGPathElement;
  guides: SVGPathElement;
  point: SVGCircleElement;
  slider: HTMLInputElement;
  value: HTMLOutputElement;
  result?: HTMLElement;
  announceOutput?: boolean;
};

export function initSigmoidGraph({ graph, curve, guides, point, slider, value, result, announceOutput }: SigmoidGraphElements): void {
  const x = (z: number) => 300 + 40 * z;
  const y = (z: number) => 260 - 240 * SIGMOID.output(z);
  curve.setAttribute('d', Array.from({ length: 121 }, (_, i) => {
    const z = -6 + i / 10;
    return `${i ? 'L' : 'M'}${x(z).toFixed(1)} ${y(z).toFixed(2)}`;
  }).join(' '));

  const update = () => {
    const z = Number(slider.value);
    const px = x(z);
    const py = y(z);
    point.setAttribute('cx', String(px));
    point.setAttribute('cy', String(py));
    guides.setAttribute('d', `M${px} 260V${py}H60`);
    value.value = z.toFixed(1);
    if (result) result.textContent = `sigmoid(${z.toFixed(1)}) = ${SIGMOID.output(z).toFixed(3)}`;
    if (announceOutput) slider.setAttribute('aria-valuetext', `z ${z.toFixed(1)}, output ungefähr ${SIGMOID.output(z).toFixed(1)}`);
  };
  const selectPosition = (event: MouseEvent | PointerEvent) => {
    const bounds = graph.getBoundingClientRect();
    if (!bounds.width) return;
    const px = (event.clientX - bounds.left) * 560 / bounds.width;
    slider.value = String(Math.round(Math.max(-6, Math.min(6, (px - 300) / 40)) * 10) / 10);
    update();
  };
  slider.addEventListener('input', update);
  graph.addEventListener('pointermove', selectPosition);
  graph.addEventListener('pointerdown', selectPosition);
  graph.addEventListener('click', selectPosition);
  update();
}
