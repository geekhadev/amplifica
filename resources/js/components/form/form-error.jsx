export default function FormError({ error }) {
  if (!error) return null;

  return <p className="mt-1 ml-2 text-xs text-red-500">{error}</p>;
}
