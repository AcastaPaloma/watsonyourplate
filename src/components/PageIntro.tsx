import type { ReactNode } from "react";

/** The YC library page shell: big thin title, one-line description, then content. */
export function PageIntro({
  title,
  description,
  children,
}: {
  title: string;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="relative isolate z-0 pb-2 pt-6 sm:pb-4 lg:pb-6 lg:pt-9">
      <div className="mx-auto max-w-page px-4">
        <div className="max-w-4xl text-lg font-extralight leading-8">
          <div className="mb-2 flex items-center md:mb-6">
            <h1 className="text-[40px] font-extralight leading-none sm:text-[48px]">{title}</h1>
          </div>
          {description ? <p className="mb-2 mt-6 md:mb-0">{description}</p> : null}
        </div>
        {children}
      </div>
    </div>
  );
}
