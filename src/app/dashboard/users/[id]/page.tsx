"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

type Props = {
  params: {
    id: string;
  };
};

export default function UserViewPage({ params }: Props) {
  // TODO: Fetch user data using the id

  return (
    <DashboardPageLayout title="View User" description="View user details">
      <Card>
        <CardHeader>
          <CardTitle>User Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Name</Label>
            <p className="text-sm text-muted-foreground">User Name Here</p>
          </div>
          <div>
            <Label>Email</Label>
            <p className="text-sm text-muted-foreground">user@example.com</p>
          </div>
          <div>
            <Label>Role</Label>
            <div className="mt-1">
              <Badge>user</Badge>
            </div>
          </div>
          <div>
            <Label>Status</Label>
            <div className="mt-1">
              <Badge variant="success">active</Badge>
            </div>
          </div>
          <div>
            <Label>Last Login</Label>
            <p className="text-sm text-muted-foreground">Never</p>
          </div>
        </CardContent>
      </Card>
    </DashboardPageLayout>
  );
}