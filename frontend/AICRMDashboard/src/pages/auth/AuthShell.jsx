import { Sparkles, TrendingUp, Bot, ShieldCheck } from "lucide-react";

/* Split-screen auth layout: branding panel on the left, form on the right.
   Modern, professional design with a clean gradient and subtle animations. */
export function AuthShell({ children }) {
  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Brand / marketing panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-50 p-12 text-ink lg:flex">
        {/* Subtle geometric background elements */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-brand-100 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-brand-200/50 blur-2xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="font-display text-2xl font-bold text-ink">AICRM Dashboard</span>
        </div>

        <div>
          <h2 className="font-display text-3xl font-bold leading-tight text-ink">
            Manage your sales pipeline with confidence
          </h2>
          <p className="mt-4 max-w-md text-ink-soft">
            AICRM Dashboard unifies your leads, contacts and follow-ups in one
            intuitive interface. Focus on closing deals, not managing data.
          </p>

          <div className="mt-10 space-y-4">
            {[
              { icon: TrendingUp, text: "Visual pipeline with drag-and-drop stages" },
              { icon: Bot, text: "Smart insights & lead intelligence" },
              { icon: ShieldCheck, text: "Secure cloud sync, your data protected" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <Icon className="h-[18px] w-[18px]" />
                </div>
                <span className="text-sm text-ink-soft">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-ink-soft/60">
          © {new Date().getFullYear()} AICRM Dashboard. All rights reserved.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-sm animate-fade-up">{children}</div>
      </div>
    </div>
  );
}
