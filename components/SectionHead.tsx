type Props = { kicker: string; title: string; children?: React.ReactNode };

export default function SectionHead({ kicker, title, children }: Props) {
  return (
    <div className="sec-head">
      <div className="kicker">{kicker}</div>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
