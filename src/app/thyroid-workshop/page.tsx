import type { Metadata } from "next";
import WorkshopPage from "@/components/workshop/WorkshopPage";

export const metadata: Metadata = {
  title: "Thyroid Management Workshop | Divines Wellness Program",
  description:
    "A two-day live online workshop, 8–9 January 2027. Learn, interact, practise and take home practical resources to support your wellness journey.",
};

export default function ThyroidWorkshopPage() {
  return <WorkshopPage />;
}
