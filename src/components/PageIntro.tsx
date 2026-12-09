import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
};

export default function PageIntro({ eyebrow, title, lead, children }: PageIntroProps) {
  return (
    <header className="page-intro">
      <div className="page-intro-inner">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="heading-2 text-fade">{title}</h1>
        {lead ? <p className="body-2 measure">{lead}</p> : null}
        {children}
      </div>
    </header>
  );
}
