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
  address: string;
  phone: string;
  email: string;
};

export default function ClubEditPage({ params }: Props) {
  const router = useRouter();
  const form = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    // TODO: Implement update logic
    console.log(data);
  };

  return (
    <DashboardPageLayout title="Edit Club" description="Edit club details">
      <Card>
        <CardHeader>
          <CardTitle>Edit Club</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input {...form.register("name")} />
              </div>
              <div>
                <Label>Address</Label>
                <Input {...form.register("address")} />
              </div>
              <div>
                <Label>Phone</Label>
                <Input {...form.register("phone")} />
              </div>
              <div>
                <Label>Email</Label>
                <Input {...form.register("email")} type="email" />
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