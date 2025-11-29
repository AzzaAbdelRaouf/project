import { nextAuthConfig } from "@/next-Auth/nextAuth.config";
import NextAuth from "next-auth";
const nextHandler = NextAuth(nextAuthConfig);
export{nextHandler as GET,nextHandler as POST};