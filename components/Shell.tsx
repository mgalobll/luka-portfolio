import { Nav } from "./Nav";
import { Footer } from "./Footer";

/** Page frame: 880px column, 64px between blocks. */
export function Shell({ cwd, children }: { cwd?: string; children: React.ReactNode }) {
  return (
    <div className="px-6">
      <div className="mx-auto flex max-w-page flex-col gap-16 pb-16 pt-10">
        <Nav cwd={cwd} />
        <main className="flex flex-col gap-16">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
