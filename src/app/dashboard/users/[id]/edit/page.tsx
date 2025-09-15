"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/components/ui/radio-group";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

type Props = {
  params: {
    id: string;
  };
};

type FormValues = {
  name: string;
  email: string;
  role: "admin" | "user" | "owner";
  status: "active" | "inactive";
};

export default function UserEditPage({ params }: Props) {
  const router = useRouter();
  const form = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    // TODO: Implement update logic
    console.log(data);
  };

  return (
    <DashboardPageLayout title="Edit User" description="Edit user details">
      <Card>
        <CardHeader>
          <CardTitle>Edit User</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input {...form.register("name")} />
              </div>
              <div>
                <Label>Email</Label>
                <Input {...form.register("email")} type="email" />
              </div>
              <div>
                <Label>Role</Label>
                <RadioGroup 
                  {...form.register("role")}
                  className="flex gap-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <input type="radio" value="user" id="user" />
                    <Label htmlFor="user">User</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" value="admin" id="admin" />
                    <Label htmlFor="admin">Admin</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" value="owner" id="owner" />
                    <Label htmlFor="owner">Owner</Label>
                  </div>
                </RadioGroup>
              </div>
              <div>
                <Label>Status</Label>
                <RadioGroup 
                  {...form.register("status")}
                  className="flex gap-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <input type="radio" value="active" id="active" />
                    <Label htmlFor="active">Active</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" value="inactive" id="inactive" />
                    <Label htmlFor="inactive">Inactive</Label>
                  </div>
                </RadioGroup>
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