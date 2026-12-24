import { Navbar } from "@/components/navbar";

/** Keeps one navbar in place while the pages below it change. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
