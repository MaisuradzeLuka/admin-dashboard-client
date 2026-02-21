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
import { signInSchema } from "@/lib/zodSchemas";
import { signInAction } from "@/services/auth";
import { SignInData } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";

const SignInForm = () => {
  const mutation = signInAction();

  const form = useForm<SignInData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleSubmit = async (values: SignInData) => {
    mutation.mutate(values, {
      onError: (error) => {
        console.error(error.message);
      },
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="w-full flex flex-col items-center max-w-md bg-linear-to-b from-white/6 to-white/3 rounded-lg p-6"
      >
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
          Don't have an account? Try{" "}
          <Link href="/sign-up" className="text-blue-500">
            Sign up
          </Link>{" "}
          instead
        </p>
      </form>
    </Form>
  );
};

export default SignInForm;
