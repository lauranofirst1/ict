import type React from "react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-3xl font-black tracking-normal text-primaryNavy">{title}</h1>
        {description ? <div className="mt-2 text-base leading-7 text-mutedText">{description}</div> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
