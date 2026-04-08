import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const CREDENTIALS_KEY = 'auth.credentials';
const SESSION_KEY = 'auth.session.email';

type Credentials = {
  email: string;
  password: string;
};

async function readCredentials(): Promise<Credentials | null> {
  const raw = await AsyncStorage.getItem(CREDENTIALS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Credentials;
  } catch {
    return null;
  }
}

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const normalizedEmail = useMemo(() => email.trim().toLowerCase(), [email]);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      const sessionEmail = await AsyncStorage.getItem(SESSION_KEY);
      if (!isMounted) return;
      if (sessionEmail) router.replace('/(tabs)');
    })();
    return () => {
      isMounted = false;
    };
  }, [router]);

  const onLogin = async () => {
    if (!normalizedEmail || !password) {
      Alert.alert('Validasi', 'Email dan password wajib diisi.');
      return;
    }

    const stored = await readCredentials();
    if (!stored) {
      Alert.alert('Akun belum ada', 'Silakan register terlebih dulu.');
      return;
    }

    const storedEmail = stored.email.trim().toLowerCase();
    if (storedEmail !== normalizedEmail || stored.password !== password) {
      Alert.alert('Gagal login', 'Email atau password salah.');
      return;
    }

    await AsyncStorage.setItem(SESSION_KEY, normalizedEmail);
    router.replace('/(tabs)');
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Login</ThemedText>

      <ThemedView style={styles.form}>
        <ThemedText>Email</ThemedText>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder="email@contoh.com"
          style={styles.input}
        />

        <ThemedText>Password</ThemedText>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="password"
          style={styles.input}
        />

        <Pressable style={styles.primaryButton} onPress={onLogin}>
          <ThemedText type="defaultSemiBold" style={styles.primaryButtonText}>
            Login
          </ThemedText>
        </Pressable>

        <Link href="/register">
          <ThemedText type="link">Belum punya akun? Register</ThemedText>
        </Link>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    gap: 16,
  },
  form: {
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  primaryButton: {
    marginTop: 6,
    backgroundColor: '#2563eb',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
  },
});
