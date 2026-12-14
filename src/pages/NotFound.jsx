import PageHero from "../components/sections/PageHero";
import Button from "../components/ui/Button";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <PageHero className="!min-h-screen !pb-[120px]">
      <span className="font-display text-[clamp(110px,20vw,320px)] font-black leading-[.85] text-transparent [-webkit-text-stroke:1px_rgba(140,150,255,.55)] stretch-125">404</span>
      <h1 className="mt-6 max-w-[16ch] text-[clamp(32px,4vw,56px)] font-extrabold">This page is out of range.</h1>
      <p className="muted-d mt-4 max-w-[46ch]">The page you were looking for has moved or does not exist. Head back to the home page, or browse our services and projects.</p>
      <div className="mt-8 flex flex-wrap gap-3.5">
        <Button to="/" arrow>Back home</Button>
        <Button to="/projects" variant="ghost">View projects</Button>
      </div>
    </PageHero>
  );
}
