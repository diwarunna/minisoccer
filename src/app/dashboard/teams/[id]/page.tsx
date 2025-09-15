"use client";

import DashboardPageLayout from "@/components/dashboard/dashboard-page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

type Props = {
  params: {
    id: string;
  };
};

export default function TeamViewPage({ params }: Props) {
  // TODO: Fetch team data using the id

  return (
    <DashboardPageLayout title="View Team" description="View team details">
      <Card>
        <CardHeader>
          <CardTitle>Team Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Team Name</Label>
            <p className="text-sm text-muted-foreground">Team Name Here</p>
          </div>
          <div>
            <Label>Club</Label>
            <p className="text-sm text-muted-foreground">Club Name Here</p>
          </div>
          <div>
            <Label>Captain Name</Label>
            <p className="text-sm text-muted-foreground">Captain Name Here</p>
          </div>
          <div>
            <Label>Contact Number</Label>
            <p className="text-sm text-muted-foreground">Phone Number Here</p>
          </div>
          <div>
            <Label>Total Players</Label>
            <p className="text-sm text-muted-foreground">0</p>
          </div>
        </CardContent>
      </Card>
    </DashboardPageLayout>
  );
}