import type { ReactNode } from "react";

type SectionHeadProps = {
  no: string;
  latin: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
};

export function SectionHead({ no, latin, title, lede, id }: SectionHeadProps) {
  return (
    <header className="sechead" data-reveal>
      <div className="sechead__top">
        <span className="sechead__no">{no}</span>
        <span className="sechead__rule" aria-hidden="true" />
        <span className="sechead__latin">{latin}</span>
      </div>
      <div className="sechead__main">
        <h2 className="sechead__title" id={id}>
          {title}
        </h2>
        {lede ? <p className="sechead__lede">{lede}</p> : null}
      </div>
    </header>
  );
}
