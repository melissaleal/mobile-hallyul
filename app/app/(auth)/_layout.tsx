import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export const unstable_settings = {
  anchor: "onboarding",
};

export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}