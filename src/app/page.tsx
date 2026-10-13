import { profile } from "@/content/profile";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-semibold">{profile.name}</h1>
      <p>{profile.headline}</p>
    </main>
  );
}
