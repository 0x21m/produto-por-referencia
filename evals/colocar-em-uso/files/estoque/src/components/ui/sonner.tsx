import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

/** Avisos escuros acima do dock, como o "Changes saved" da Shopify. O tema vem do app. */
const Toaster = ({ ...props }: ToasterProps) => (
  <Sonner
    className="toaster group"
    icons={{
      success: <CircleCheckIcon className="size-4 text-[oklch(0.8_0.15_155)]" />,
      info: <InfoIcon className="size-4" />,
      warning: <TriangleAlertIcon className="size-4 text-sol" />,
      error: <OctagonXIcon className="size-4 text-[oklch(0.75_0.17_25)]" />,
      loading: <Loader2Icon className="size-4 animate-spin" />,
    }}
    style={
      {
        "--normal-bg": "var(--tinta)",
        "--normal-text": "oklch(0.98 0 0)",
        "--normal-border": "oklch(1 0 0 / 0.08)",
        "--border-radius": "16px",
      } as React.CSSProperties
    }
    toastOptions={{
      classNames: {
        toast: "cn-toast !text-[14px] !shadow-xl",
        actionButton: "!bg-white/12 !text-white !font-semibold !rounded-lg !h-8 !px-3",
        description: "!text-white/70",
      },
    }}
    {...props}
  />
)

export { Toaster }
