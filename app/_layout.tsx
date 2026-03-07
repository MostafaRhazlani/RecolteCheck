import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import '../global.css';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider, useAuth } from '@/src/presentation/context/AuthContext';
import { HarvestProvider } from '@/src/presentation/context/HarvestContext';
import { PlotProvider } from '@/src/presentation/context/PlotContext';
import { ActivityIndicator, View } from 'react-native';

function RootLayoutNav() {
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const colorScheme = useColorScheme();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!user && !inAuthGroup) {
      // Not logged in → send to login
      router.replace('/(auth)/login');
    } else if (user && inAuthGroup) {
      // Logged in → send to dashboard
      router.replace('/(tabs)/dashboard');
    }
  }, [user, isLoading, segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Colors.light.tint} />
      </View>
    );
  }

  const currentTheme = colorScheme === 'dark' ? DarkTheme : DefaultTheme;
  const customTheme = {
    ...currentTheme,
    colors: {
      ...currentTheme.colors,
      background: Colors[colorScheme ?? 'light'].background,
      primary: Colors[colorScheme ?? 'light'].tint,
    },
  };

  return (
    <ThemeProvider value={customTheme}>
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <PlotProvider>
        <HarvestProvider>
          <RootLayoutNav />
        </HarvestProvider>
      </PlotProvider>
    </AuthProvider>
  );
}
