declare const firebase: any;
declare const firebaseConfig: any;
declare const PUSH: { publicKey: string; workerUrl: string };
declare function drawIcon(c: CanvasRenderingContext2D, feast: number, o: object): void;
interface Daily { v: string; m: string; q: string; h?: string; date?: string }
interface Quiz { q: string; o: string[]; id?: number | string; date?: string }
interface Window { firebaseConfig?: any; CONTENT: { daily: Daily[]; quiz: Quiz[]; notes: string[] } }
