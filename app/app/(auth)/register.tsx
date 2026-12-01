import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Button } from "../../src/components/Button";
import { TextField } from "../../src/components/TextField";
import { useAuth } from "../../src/contexts/AuthContext";
import { register } from "../../src/services/auth";
import { colors } from "../../src/theme";
import { brDateToIso, maskCpf, maskDate } from "../../src/utils/masks";

export default function Register() {
  const router = useRouter();
  const { signIn } = useAuth();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError(null);

    if (!name.trim() || !username.trim() || !email.trim() || !cpf || !birthDate || !password) {
      setError("Fill in all fields");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }
    const isoDate = brDateToIso(birthDate);
    if (!isoDate) {
      setError("Invalid date of birth");
      return;
    }

    try {
      setLoading(true);
      const { access_token } = await register({
        name: name.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
        cpf,
        birthDate: isoDate,
      });
      await signIn(access_token);
      router.replace("/(tabs)");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Sign in</Text>
          <Text style={styles.subtitle}>
            Fill in your details to start joining group purchases.
            </Text>

          <View style={styles.form}>
            <TextField
              label="Full name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              autoComplete="name"
            />
            <TextField
              label="Username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="ex.: fulana.silva"
            />
            <TextField
              label="E-mail"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <TextField
              label="CPF"
              value={cpf}
              onChangeText={(v) => setCpf(maskCpf(v))}
              keyboardType="number-pad"
              maxLength={14}
              placeholder="000.000.000-00"
            />
            <TextField
              label="Birth date"
              value={birthDate}
              onChangeText={(v) => setBirthDate(maskDate(v))}
              keyboardType="number-pad"
              maxLength={10}
              placeholder="DD/MM/AAAA"
            />
            <TextField
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              placeholder="Minimum of 8 characters"
            />

            {error && <Text style={styles.error}>{error}</Text>}

            <Button title="Create account" onPress={handleSubmit} loading={loading} />
          </View>

          <Pressable onPress={() => router.replace("/login")}>
            <Text style={styles.link}>Already have an account</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, justifyContent: "center", padding: 24, gap: 8 },
  title: { fontSize: 28, fontWeight: "700", color: colors.title },
  subtitle: { fontSize: 16, lineHeight: 24, color: colors.text, marginBottom: 16 },
  form: { gap: 16 },
  error: { color: colors.error, fontSize: 14 },
  link: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    marginTop: 24,
  },
});