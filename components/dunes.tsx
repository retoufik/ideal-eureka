export function Dunes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0">
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="block h-28 w-full sm:h-40"
      >
        <path
          fill="var(--dune-1)"
          d="M0 104C220 40 420 40 700 96c240 48 480-36 740-4v108H0Z"
        />
        <path
          fill="var(--dune-2)"
          d="M0 140c260-48 520-40 780-4 230 32 440-24 660-8v72H0Z"
        />
        <path
          fill="var(--dune-3)"
          d="M0 166c300-30 620-18 900 6 220 18 400-4 540-14v42H0Z"
        />
      </svg>
    </div>
  );
}
