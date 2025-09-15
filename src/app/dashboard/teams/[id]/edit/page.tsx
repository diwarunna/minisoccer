"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

type Props = {
  params: {
    id: string;
  };
};

type FormValues = {
  name: string;
  clubId: string;
  captainName: string;
  phoneNumber: string;
  totalPlayers: number;
};

export default function TeamEditPage({ params }: Props) {
  const router = useRouter();
  const form = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    // TODO: Implement update logic
    console.log(data);
  };

  return (
    <DashboardPageLayout title="Edit Team" description="Edit team details">
      <Card>
        <CardHeader>
          <CardTitle>Edit Team</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label>Team Name</Label>
                <Input {...form.register("name")} />
              </div>
              <div>
                <Label>Club</Label>
                <Input {...form.register("clubId")} />
              </div>
              <div>
                <Label>Captain Name</Label>
                <Input {...form.register("captainName")} />
              </div>
              <div>
                <Label>Contact Number</Label>
                <Input {...form.register("phoneNumber")} />
              </div>
              <div>
                <Label>Total Players</Label>
                <Input
                  type="number"
                  {...form.register("totalPlayers", { valueAsNumber: true })}
                />
              </div>
              <div className="flex justify-end gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </DashboardPageLayout>
  );
}