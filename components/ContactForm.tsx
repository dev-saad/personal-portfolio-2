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
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
// Removed import of setTimeout from "timers/promises"
import Spinner from "./Spinner";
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
 access_key: z.string(),
});

export function ContactForm() {
 const [messageCount, setMessageCount] = useState(0); // Initialize word count with 0
 const [isSending, setIsSending] = useState(false); // State to track sending status
 // eslint-disable-next-line @typescript-eslint/no-unused-vars
 const [isSuccess, setIsSuccess] = useState(); // State to track success status
 // 1. Define your form.
 const form = useForm<z.infer<typeof formSchema>>({
  resolver: zodResolver(formSchema),
  defaultValues: {
   fullname: "",
   email: "",
   company: "",
   message: "",
   access_key: "9853f28f-7b3e-4274-8c45-0f888c2f455a",
  },
 });

 // 2. Define a submit handler.
 // eslint-disable-next-line @typescript-eslint/no-unused-vars
 const onSubmit = async (values: z.infer<typeof formSchema>) => {
  setIsSending(true); // Set sending status to true

  // const json = JSON.stringify(values);

  // const response = await fetch("https://api.web3forms.com/submit", {
  //  method: "POST",
  //  headers: {
  //   "Content-Type": "application/json",
  //   Accept: "application/json",
  //  },
  //  body: json,
  // });
  // const result = await response.json();
  setTimeout(() => {
   setIsSending(false); // Set sending status to false after 2 seconds
  }, 2000); // Using browser's setTimeout
  // setIsSuccess(result.success); // Set success status based on response
 };

 return (
  <Form {...form}>
   <form
    onSubmit={form.handleSubmit(onSubmit)}
    className="space-y-6"
    action="https://api.web3forms.com/submit"
    method="POST">
    <FormField
     control={form.control}
     name="fullname"
     render={({ field, fieldState }) => {
      return (
       <FormItem>
        <FormControl>
         <Input
          placeholder="Full Name*"
          className="capitalize"
          hasError={!!fieldState.error} // Pass a custom prop to indicate error state
          {...field}
         />
        </FormControl>
        <FormMessage />
       </FormItem>
      );
     }}
    />
    <FormField
     control={form.control}
     name="email"
     render={({ field, fieldState }) => (
      <FormItem>
       <FormControl>
        <Input placeholder="Email*" hasError={!!fieldState.error} {...field} />
       </FormControl>
       <FormMessage />
      </FormItem>
     )}
    />
    <FormField
     control={form.control}
     name="company"
     render={({ field, fieldState }) => (
      <FormItem>
       <FormControl>
        <Input
         placeholder="Business Name (optional)"
         hasError={!!fieldState.error}
         {...field}
        />
       </FormControl>
       <FormMessage />
      </FormItem>
     )}
    />
    <FormField
     control={form.control}
     name="message"
     render={({ field, fieldState }) => (
      <FormItem>
       <FormControl>
        <Textarea
         placeholder="About your project*"
         className="resize-none h-32 first-letter:capitalize"
         hasError={!!fieldState.error}
         {...field}
         onChange={(e) => {
          field.onChange(e); // Call the original onChange handler
          setMessageCount(e.target.value.length);
         }}
        />
       </FormControl>
       <div className="flex flex-wrap-reverse justify-between items-baseline gap-2">
        <FormMessage />
        <div className="text-xs text-muted-foreground ml-auto">
         {messageCount} / 500 characters
        </div>
       </div>
      </FormItem>
     )}
    />

    <Button
     type="submit"
     variant="secondary"
     className={`cursor-pointer flex items-center justify-center relative overflow-x-hidden`}
     disabled={isSending} // Disable button when sending
    >
     <AnimatePresence>
      {isSending && (
       <motion.div
        initial={{ width: 0, opacity: 0, x: -30 }}
        animate={{ width: "auto", opacity: 1, x: 0 }}
        exit={{ width: 0, opacity: 0, x: -30 }}
        transition={{ type: "tween", duration: 0.3 }}
        className="overflow-hidden absolute left-7">
        <Spinner className="w-4 border-2" />
       </motion.div>
      )}
     </AnimatePresence>
     <motion.span
      animate={{
       x: isSending ? 10 : 0,
       transition: {
        type: "tween",
        duration: 0.3,
       },
      }}
      className="text-noChangeSecondary flex items-center">
      Send
      <motion.span
       className="overflow-hidden inline-block text-noChangeSecondary"
       initial={{ width: 0 }}
       animate={{
        width: isSending ? "auto" : 0,
        transition: {
         type: "tween",
         duration: 0.2,
        },
       }}>
       ing
      </motion.span>
     </motion.span>
    </Button>
   </form>
  </Form>
 );
}
