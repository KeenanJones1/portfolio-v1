export function checkViewportWidth() {
 if (typeof window !== 'undefined') {
   return window.innerWidth;
 }
 return 0;
}
