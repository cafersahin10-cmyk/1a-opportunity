import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "student" | "company" | "admin";
    } & DefaultSession["user"];
  }
  interface User {
    role: "student" | "company" | "admin";
  }
}
