"use client";

import { useState } from "react";
import { PageHeader } from "@/components/patterns/page-header";
import { SectionCard } from "@/components/patterns/section-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function AdminSettingsPage() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <div className="app-page mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader
        title="Settings"
        subtitle="Manage your account and preferences"
        actions={<Button>Save Changes</Button>}
      />

      <Tabs defaultValue="profile">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="detail-page-stack flex flex-col gap-4 pt-4">
            <SectionCard title="Personal Information">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <Avatar size="lg">
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="type-card-title text-foreground">John Doe</p>
                    <p className="type-caption text-muted-foreground">
                      john@example.com
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    Change Photo
                  </Button>
                </div>
                <Separator />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="John" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Doe" />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue="john@example.com"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Input id="bio" defaultValue="Product designer at HVA" />
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Workspace">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" defaultValue="HVA Studio" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="website">Website</Label>
                  <Input id="website" defaultValue="https://hva.studio" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input id="timezone" defaultValue="Europe/Paris (UTC+1)" />
                </div>
              </div>
            </SectionCard>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <div className="detail-page-stack flex flex-col gap-4 pt-4">
            <SectionCard title="Notification Preferences">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="type-card-title text-foreground">
                      Email Notifications
                    </p>
                    <p className="type-caption text-muted-foreground">
                      Receive email updates about account activity
                    </p>
                  </div>
                  <Switch
                    checked={emailNotif}
                    onCheckedChange={setEmailNotif}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="type-card-title text-foreground">
                      Push Notifications
                    </p>
                    <p className="type-caption text-muted-foreground">
                      Get push notifications on your devices
                    </p>
                  </div>
                  <Switch
                    checked={pushNotif}
                    onCheckedChange={setPushNotif}
                  />
                </div>
                <Separator />
                <div className="flex flex-col gap-2">
                  <p className="type-card-title text-foreground">
                    Email me about
                  </p>
                  <label className="flex items-center gap-2">
                    <Checkbox defaultChecked />
                    <span className="type-body text-foreground">
                      New features and updates
                    </span>
                  </label>
                  <label className="flex items-center gap-2">
                    <Checkbox defaultChecked />
                    <span className="type-body text-foreground">
                      Security alerts
                    </span>
                  </label>
                  <label className="flex items-center gap-2">
                    <Checkbox />
                    <span className="type-body text-foreground">
                      Marketing and promotions
                    </span>
                  </label>
                </div>
              </div>
            </SectionCard>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <div className="detail-page-stack flex flex-col gap-4 pt-4">
            <SectionCard title="Security Settings">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="type-card-title text-foreground">
                      Two-Factor Authentication
                    </p>
                    <p className="type-caption text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Switch
                    checked={twoFactor}
                    onCheckedChange={setTwoFactor}
                  />
                </div>
                <Separator />
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="currentPw">Current Password</Label>
                  <Input id="currentPw" type="password" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="newPw">New Password</Label>
                    <Input id="newPw" type="password" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="confirmPw">Confirm Password</Label>
                    <Input id="confirmPw" type="password" />
                  </div>
                </div>
                <Button variant="outline" className="w-fit">
                  Update Password
                </Button>
              </div>
            </SectionCard>
          </div>
        </TabsContent>

        <TabsContent value="billing">
          <div className="detail-page-stack flex flex-col gap-4 pt-4">
            <SectionCard
              title="Current Plan"
              action={<Badge variant="info">Pro</Badge>}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="type-metric text-foreground">$49/mo</p>
                  <p className="type-caption text-muted-foreground">
                    Next billing date: May 1, 2026
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Manage Plan
                </Button>
              </div>
            </SectionCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
