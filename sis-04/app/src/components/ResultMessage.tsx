// Available / Unavailable feedback (AC5, AC6). The text comes from booking.message().
type Props = { result: { ok: boolean; text: string } | null };

export default function ResultMessage({ result }: Props) {
  if (!result) return null;
  return (
    <p role="status" className={result.ok ? 'result ok' : 'result no'}>
      {result.text}
    </p>
  );
}
