"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { signUpSchema } from "@/lib/zodSchemas";
import { signUpAction } from "@/services/auth";
import { SignUpData } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";

const SignUpForm = () => {
  const mutation = signUpAction();

  const form = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      image: "",
    },
  });

  const handleSubmit = async (values: SignUpData) => {
    mutation.mutate(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="w-full flex flex-col items-center max-w-md bg-linear-to-b from-white/6 to-white/3 rounded-lg p-6"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel className="font-bold mb-2">Your name</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="John Doe"
                  className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="w-full  mt-6">
              <FormLabel className="font-bold mb-2">Your Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="example@example.com"
                  className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel className="font-bold mb-2 mt-6">
                Your Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="example password"
                  className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel className="font-bold mb-2 mt-6">
                Confirm Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="example password"
                  className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel className="font-bold mb-2 mt-6">Your Avatar</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="example password"
                  className="ring-0! outline-0! border-white/20 focus:border-white/20! rounded-sm"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button className="mt-4 cursor-pointer w-full" type="submit">
          Submit
        </Button>

        <Button
          className="w-max h-max mt-4 p-0 cursor-pointer bg-transparent hover:bg-transparent"
          type="button"
        >
          Use a guest account
        </Button>

        <p className="text-sm text-center mt-4">
          Already have an account? Try{" "}
          <Link href="/sign-in" className="text-blue-500">
            Sign in
          </Link>{" "}
          instead
        </p>
      </form>
    </Form>
  );
};

export default SignUpForm;
