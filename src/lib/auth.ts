import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { MongoDBAdapter } from '@auth/mongodb-adapter';
import { MongoClient } from 'mongodb';
import connectDB from './mongodb';
import User from '@/models/User';

const client = new MongoClient(process.env.MONGODB_URI!);
const clientPromise = client.connect();

export const authOptions: NextAuthOptions = {
  adapter: MongoDBAdapter(clientPromise),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token, user }) {
      // Ensure user exists in our custom User model
      if (session.user?.email) {
        await connectDB();
        let dbUser = await User.findOne({ email: session.user.email });
        
        if (!dbUser) {
          dbUser = await User.create({
            email: session.user.email,
            name: session.user.name || '',
            image: session.user.image || '',
          });
        }
        
        session.user.id = dbUser._id.toString();
        session.user.points = dbUser.points;
        session.user.level = dbUser.level;
        session.user.country = dbUser.country;
      }
      
      return session;
    },
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
};

// Extend the session type
declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      image?: string;
      points?: number;
      level?: number;
      country?: string;
    };
  }
}
