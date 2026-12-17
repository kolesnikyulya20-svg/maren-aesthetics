// loader ↔ sections: the hero reports how many frames have loaded, the loader says when the page opens
export const loading = { frames: 1 };   // 0..1; the hero sets 0 when it starts loading frames

let opened = false;
const waiting: (() => void)[] = [];
export const whenOpened = (fn: () => void) => (opened ? fn() : waiting.push(fn));
export const open = () => { opened = true; waiting.splice(0).forEach((fn) => fn()); };
