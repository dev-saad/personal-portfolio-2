"use client";

import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
 Form,
 FormControl,
 FormField,
 FormItem,
 FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Textarea } from "./ui/textarea";

const formSchema = z.object({
 fullname: z
  .string()
  .min(1, "This field is required.") // Ensure the field is not empty
  .refine((value) => {
   const words = value.trim().split(/\s+/); // Split by any whitespace
   return words.length >= 2; // Check if there are at least 2 words
  }, "Please enter your full name."),
 email: z
  .string()
  .min(1, { message: "This field is required." })
  .email("Please enter a valid email address."),
 company: z.string().optional(),
 message: z
  .string()
  .min(30, "Message must be at least 30 characters.")
  .max(500, "Message cannot exceed 500 characters."),
});

export function ContactForm() {
 const [count, setCount] = useState(0);
 // 1. Define your form.
 const form = useForm<z.infer<typeof formSchema>>({
  resolver: zodResolver(formSchema),
  defaultValues: {
   fullname: "",
   email: "",
   company: "",
   message: "",
  },
 });

 // 2. Define a submit handler.
 function onSubmit(values: z.infer<typeof formSchema>) {
  // Do something with the form values.
  // ✅ This will be type-safe and validated.
  console.log(values);
 }

 return (
  <Form {...form}>
   <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 ">
    <FormField
     control={form.control}
     name="fullname"
     render={({ field }) => (
      <FormItem>
       <FormControl>
        <Input placeholder="Full Name*" className="capitalize" {...field} />
       </FormControl>
       <FormMessage />
      </FormItem>
     )}
    />
    <FormField
     control={form.control}
     name="email"
     render={({ field }) => (
      <FormItem>
       <FormControl>
        <Input placeholder="Email*" {...field} />
       </FormControl>
       <FormMessage />
      </FormItem>
     )}
    />
    <FormField
     control={form.control}
     name="company"
     render={({ field }) => (
      <FormItem>
       <FormControl>
        <Input placeholder="Business Name (optional)" {...field} />
       </FormControl>
       <FormMessage />
      </FormItem>
     )}
    />
    <FormField
     control={form.control}
     name="message"
     render={({ field }) => (
      <FormItem>
       <FormControl>
        <Textarea
         placeholder="About your project*"
         className="resize-none h-32 first-letter:capitalize"
         {...field}
         onChange={(e) => {
          field.onChange(e); // Call the original onChange handler
          setCount(e.target.value.length);
         }}
        />
       </FormControl>
       <div className="flex flex-wrap-reverse justify-between gap-2">
        <FormMessage />
        <div className="text-xs text-muted-foreground ml-auto">
         {count} / 500 characters
        </div>
       </div>
      </FormItem>
     )}
    />
    <Button type="submit" variant="secondary" className="cursor-pointer">
     Send
    </Button>
   </form>
  </Form>
 );
}
