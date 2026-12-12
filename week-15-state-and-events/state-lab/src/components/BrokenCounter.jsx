// Warm-up — WHY plain variables don't work in React.
// count++ changes the variable, but React doesn't know, so it never re-renders.
// And on every render, `let count = 0` starts again from 0.
function BrokenCounter() {
  let count = 0;
  return (
    <button
      type="button"
      onClick={() => {
        count++;
        console.log(count); // console goes up...
      }}
    >
      Broken: {count} {/* ...but the page stays at 0 */}
    </button>
  );
}

export default BrokenCounter;
