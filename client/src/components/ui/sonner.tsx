import { Toaster as Sonner } from "sonner";

const Toaster = () => {
  return (
    <Sonner
      theme="dark"
      position="top-right"
      toastOptions={{
        style: {
          background: "#1a2e1a",
          color: "#ffffff",
          border: "1px solid rgba(74, 222, 68, 0.3)",
        },
      }}
    />
  );
};

export { Toaster };
