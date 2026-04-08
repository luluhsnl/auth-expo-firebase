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

export default function RegisterScreen() {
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

  const onCreateAccount = async () => {
    if (!normalizedEmail || !password) {
      Alert.alert('Validasi', 'Email dan password wajib diisi.');
      return;
    }

    const credentials: Credentials = { email: normalizedEmail, password };
    await AsyncStorage.setItem(CREDENTIALS_KEY, JSON.stringify(credentials));
    await AsyncStorage.setItem(SESSION_KEY, normalizedEmail);
    router.replace('/(tabs)');
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Register</ThemedText>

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

        <Pressable style={styles.primaryButton} onPress={onCreateAccount}>
          <ThemedText type="defaultSemiBold" style={styles.primaryButtonText}>
            Create Account
          </ThemedText>
        </Pressable>

        <Link href="/login">
          <ThemedText type="link">Sudah punya akun? Login</ThemedText>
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
    backgroundColor: '#16a34a',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
  },
});
