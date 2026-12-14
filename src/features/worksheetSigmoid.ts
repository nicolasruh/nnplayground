import { initSigmoidGraph } from './sigmoidGraph';

const dialog = document.querySelector<HTMLDialogElement>('#ws-sigmoid-dialog');
const graph = document.querySelector<SVGSVGElement>('#ws-sigmoid-graph');
const curve = document.querySelector<SVGPathElement>('#ws-sigmoid-curve');
const guides = document.querySelector<SVGPathElement>('#ws-sigmoid-guides');
const point = document.querySelector<SVGCircleElement>('#ws-sigmoid-point');
const slider = document.querySelector<HTMLInputElement>('#ws-sigmoid-z');
const value = document.querySelector<HTMLOutputElement>('#ws-sigmoid-z-value');

if (!dialog || !graph || !curve || !guides || !point || !slider || !value) {
  throw new Error('Worksheet sigmoid explorer elements are missing');
}
initSigmoidGraph({ graph, curve, guides, point, slider, value, announceOutput: true });
document.querySelectorAll<HTMLButtonElement>('[data-ws-tool="sigmoid"]').forEach((button) => {
  button.addEventListener('click', () => dialog.showModal());
});
