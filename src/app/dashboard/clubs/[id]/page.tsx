"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type Props = {
  params: {
    id: string;
  };
};

export default function ClubViewPage({ params }: Props) {
  // TODO: Fetch club data using the id

  return (
    <DashboardPageLayout title="View Club" description="View club details">
      <Card>
        <CardHeader>
          <CardTitle>Club Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Name</Label>
            <p className="text-sm text-muted-foreground">Club Name Here</p>
          </div>
          <div>
            <Label>Address</Label>
            <p className="text-sm text-muted-foreground">Club Address Here</p>
          </div>
          <div>
            <Label>Phone</Label>
            <p className="text-sm text-muted-foreground">Club Phone Here</p>
          </div>
          <div>
            <Label>Email</Label>
            <p className="text-sm text-muted-foreground">Club Email Here</p>
          </div>
        </CardContent>
      </Card>
    </DashboardPageLayout>
  );
}