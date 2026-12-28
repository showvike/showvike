import { ThemeToggle } from "@/components/theme-toggle";
export const metadata = {
  title: "Portfolio admin",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      <header className="flex items-center justify-between mb-10">
        <span className="font-mono text-sm text-primary">
          Portfolio / Admin
        </span>
        <ThemeToggle />
      </header>
      {children}
    </main>
  );
}
