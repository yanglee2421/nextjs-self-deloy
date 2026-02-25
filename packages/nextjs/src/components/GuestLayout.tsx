"use client";

import React from "react";
import Image from "next/image";
import { GuestGuard } from "./GuestGuard";
import { redirect } from "next/navigation";

const calculateIsEl = (el: unknown): el is Element => {
  return el instanceof Element;
};

export const useResizeObserver = <TEl extends Element>() => {
  const [inlineSize, setInlineSize] = React.useState(0);
  const [blockSize, setBlockSize] = React.useState(0);

  const ref = React.useRef<TEl>(null);

  React.useEffect(() => {
    const el = ref.current;
    const isEl = calculateIsEl(el);

    if (!isEl) return;

    let animationId = 0;

    const observer = new ResizeObserver((entries) => {
      cancelAnimationFrame(animationId);
      animationId = requestAnimationFrame(() => {
        const entry = entries.at(0);
        if (!entry) return;

        const borderBoxSize = entry.borderBoxSize.at(0);
        if (!borderBoxSize) return;

        setInlineSize(Math.floor(borderBoxSize.inlineSize));
        setBlockSize(Math.floor(borderBoxSize.blockSize));
      });
    });
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  return [ref, inlineSize, blockSize] as const;
};

const NavigateToHome = () => {
  return redirect("/");
};

export const GuestLayout = (props: React.PropsWithChildren) => {
  const [ref, inlineSize, blockSize] = useResizeObserver<HTMLDivElement>();

  return (
    <GuestGuard fallback={<NavigateToHome />}>
      <div className="fixed inset-0 flex">
        <div ref={ref} className="relative flex-1 overflow-hidden">
          <Image
            src={"/5_22.jpg"}
            alt="background"
            width={inlineSize}
            height={blockSize}
            className="absolute top-1/2 left-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover object-center"
          />
        </div>
        <div className="w-full border-l p-6 sm:w-96">{props.children}</div>
      </div>
    </GuestGuard>
  );
};
