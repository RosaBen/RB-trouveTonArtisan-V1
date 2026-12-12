export default function Button({ btn, text, classn }) {
  return (
    <button onClick={btn} className={classn}>
      {text}
    </button>
  );
}
