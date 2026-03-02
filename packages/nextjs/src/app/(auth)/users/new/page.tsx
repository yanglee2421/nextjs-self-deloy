import { Card } from "@/components/ui/card";
import { UserAddForm } from "./UserAddForm";

export default function Page() {
  return (
    <div>
      <div className="mx-auto max-inline-2xl">
        <Card>
          <UserAddForm />
        </Card>
      </div>
    </div>
  );
}
