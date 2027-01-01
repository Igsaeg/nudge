import { useState } from "react";
import Button from "./ui/button";
import {
  ChartBarBig,
  House,
  Info,
  Plus,
  RotateCcwClock,
  SquareArrowLeftExit
} from "lucide-react";
import pfp from "../assets/Screenshot 2026-10-30 173035.png";

type Pages = "home" | "history" | "dashboard"
type LabeledListProps = {
  label: string;
  children?: React.ReactNode;
}

export default function Sidebar() {
  const [currentPage, setCurrentPage] = useState<Pages>("home")

  return (
    <div className="bg-canvas border-r border-border w-sidebar-w h-screen p-2 pt-0 flex flex-col">
      <div className="h-header-h mb-2 flex items-center justify-between">
        <h4 className="text-text-primary text-md font-black pl-sidebar-p">Nudge</h4>
        <Button icon={SquareArrowLeftExit} theme="ghost" />
      </div>

      <div className="flex flex-col gap-5">
        <Button text="New Task" icon={Plus} theme="accent" />
        <LabeledList label="Tasks">
          <Button
            text="Home"
            icon={House}
            theme="ghost"
            active={currentPage === "home"}
            onClick={() => setCurrentPage("home")}
          />
          <Button
            text="History"
            icon={RotateCcwClock}
            theme="ghost"
            active={currentPage === "history"}
            onClick={() => setCurrentPage("history")}
          />
        </LabeledList>
        
        <LabeledList label="Insight">
          <Button
            text="Dashboard"
            icon={ChartBarBig}
            theme="ghost"
            active={currentPage === "dashboard"}
            onClick={() => setCurrentPage("dashboard")}
          />
        </LabeledList>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <Button
          text="Igsaeg"
          src={pfp}
          theme="ghost"
        />
        <Button
          icon={Info}
          theme="ghost"
        />
      </div>
    </div>
  );
}

function LabeledList({ label, children }: LabeledListProps) {
  return (
    <div className="flex flex-col gap-1.25">
      <span className="text-text-secondary text-xs font-medium">{label}</span>
      <div className="flex flex-col">
        {children}
      </div>
    </div>
  );
}