"use client";

import { showToast } from "@calcom/ui/components/toast";
import { Button } from "@coss/ui/components/button";
import { Input } from "@coss/ui/components/input";
import { Label } from "@coss/ui/components/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@coss/ui/components/select";
import { useId } from "react";

interface ContactSalesFormProps {
  onSuccess?: () => void;
  className?: string;
}

export function ContactSalesForm({ onSuccess, className = "" }: ContactSalesFormProps): JSX.Element {
  const formId = useId();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const form = e.currentTarget;
    showToast("Form submitted successfully!", "success");
    form.reset();
    onSuccess?.();
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      <div>
        <Label htmlFor={`${formId}-companyName`}>Company Name</Label>
        <Input id={`${formId}-companyName`} placeholder="Enter your company name" required />
      </div>
      <div>
        <Label htmlFor={`${formId}-website`}>Website</Label>
        <Input id={`${formId}-website`} placeholder="https://example.com" />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor={`${formId}-fullName`}>Full Name</Label>
          <Input id={`${formId}-fullName`} placeholder="Enter your full name" required />
        </div>
        <div>
          <Label htmlFor={`${formId}-jobTitle`}>Job Title</Label>
          <Input id={`${formId}-jobTitle`} placeholder="Enter your job title" required />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor={`${formId}-email`}>Email</Label>
          <Input id={`${formId}-email`} type="email" placeholder="Enter your email" required />
        </div>
        <div>
          <Label htmlFor={`${formId}-phone`}>Phone Number</Label>
          <Input id={`${formId}-phone`} type="tel" placeholder="Enter your phone number" required />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <Label>Team Size</Label>
          <Select defaultValue="5-20">
            <SelectTrigger>
              <SelectValue placeholder="Select team size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5-20">5-20 team members</SelectItem>
              <SelectItem value="20-50">20-50 team members</SelectItem>
              <SelectItem value="50-100">50-100 team members</SelectItem>
              <SelectItem value="100+">100+ team members</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Multiple Offices?</Label>
          <Select defaultValue="no">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Yes</SelectItem>
              <SelectItem value="no">No</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button type="submit" className="w-full">
        Submit
      </Button>
    </form>
  );
}
