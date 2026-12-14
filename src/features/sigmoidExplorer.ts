import { initSigmoidGraph } from './sigmoidGraph';

export function initSigmoidExplorer(): void {
  const dialog = document.querySelector<HTMLDialogElement>('#sigmoid-dialog');
  const open = document.querySelector<HTMLButtonElement>('#sigmoid-open');
  const close = document.querySelector<HTMLButtonElement>('#sigmoid-close');
  const graph = document.querySelector<SVGSVGElement>('#sigmoid-graph');
  const curve = document.querySelector<SVGPathElement>('#sigmoid-curve');
  const guides = document.querySelector<SVGPathElement>('#sigmoid-guides');
  const point = document.querySelector<SVGCircleElement>('#sigmoid-point');
  const slider = document.querySelector<HTMLInputElement>('#sigmoid-z');
  const value = document.querySelector<HTMLOutputElement>('#sigmoid-z-value');
  const result = document.querySelector<HTMLElement>('#sigmoid-result');
  if (!dialog || !open || !close || !graph || !curve || !guides || !point || !slider || !value || !result) {
    throw new Error('Sigmoid explorer elements are missing');
  }

  initSigmoidGraph({ graph, curve, guides, point, slider, value, result });
  open.addEventListener('click', () => dialog.showModal());
  close.addEventListener('click', () => dialog.close());
}
