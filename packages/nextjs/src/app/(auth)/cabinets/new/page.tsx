import { Card } from "@/components/ui/card";
import { CabinetAddForm } from "./CabinetAddForm";

export default function CabinetPage() {
  return (
    <div className="p-6">
      <div className="mx-auto max-inline-2xl">
        <Card>
          <CabinetAddForm />
        </Card>
      </div>
    </div>
  );
}
