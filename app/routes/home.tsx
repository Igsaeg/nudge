import type { Route } from "./+types/home";
import { Ellipsis, Funnel, Search } from "lucide-react";
import Header from "~/components/header";
import Button from "~/components/ui/button";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="bg-surface h-screen">
      <Header pageTitle="Home">
        <Button icon={Search} theme="ghost" />
        <Button icon={Funnel} theme="ghost" />
        <Button icon={Ellipsis} theme="ghost" />
      </Header>

      <h1>asdsfhjg</h1>
    </div>
  )
}