"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <>
      <style jsx global>{`
        /* Toaster container - highest z-index to appear above everything */
        [data-sonner-toaster] {
          z-index: 999999 !important;
        }
        
        /* Success toast with black text for visibility - NO glass effect */
        [data-sonner-toast][data-type="success"] {
          background: #ffffff !important;
          border: 3px solid #10b981 !important;
          color: #000000 !important;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3) !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          z-index: 999999 !important;
        }
        [data-sonner-toast][data-type="success"] [data-title] {
          color: #000000 !important;
          font-weight: 700 !important;
          font-size: 16px !important;
        }
        [data-sonner-toast][data-type="success"] [data-description] {
          color: #1f2937 !important;
        }
        [data-sonner-toast][data-type="success"] [data-icon] {
          color: #10b981 !important;
        }
        
        /* Error toast with black text - NO glass effect */
        [data-sonner-toast][data-type="error"] {
          background: #ffffff !important;
          border: 3px solid #ef4444 !important;
          color: #000000 !important;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3) !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          z-index: 999999 !important;
        }
        [data-sonner-toast][data-type="error"] [data-title] {
          color: #000000 !important;
          font-weight: 700 !important;
          font-size: 16px !important;
        }
        [data-sonner-toast][data-type="error"] [data-description] {
          color: #1f2937 !important;
        }
      `}</style>
      <Sonner
        theme={theme as ToasterProps["theme"]}
        className="toaster group"
        toastOptions={{
          classNames: {
            toast:
              "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
            description: "group-[.toast]:text-muted-foreground",
            actionButton:
              "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
            cancelButton:
              "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          },
        }}
        {...props}
      />
    </>
  );
};

export { Toaster };
