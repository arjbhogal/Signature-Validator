"use client";

import { Toaster as Sonner } from "sonner";

function Toaster(props: React.ComponentProps<typeof Sonner>) {
  return (
    <Sonner
      position="bottom-right"
      offset={20}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-lg !border !border-border !bg-card !text-foreground !shadow-[0_8px_24px_-8px_rgb(13_18_32_/_0.18)] !font-sans !text-sm",
          description: "!text-muted-foreground",
          icon: "!text-success",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
