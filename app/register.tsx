import React, { useState } from "react";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

type RegisterFormData = {
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterScreen() {
  const router = useRouter();
  const [activeField, setActiveField] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const passwordValue = watch("password");

  const onSubmit = (data: RegisterFormData) => {
    router.push({
      pathname: "/setup",
      params: { email: data.email },
    });
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.inner} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Register</Text>
          <Text style={styles.subtitle}>Create a new identity</Text>
        </View>

        <View style={styles.form}>
          {/* Email */}
          <Text style={styles.label}>EMAIL ADDRESS</Text>
          <Controller
            control={control}
            name="email"
            rules={{
              required: "Required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid format" },
            }}
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                style={[styles.input, activeField === 'email' && styles.inputActive]}
                placeholder="name@domain.com"
                placeholderTextColor="#333"
                keyboardType="email-address"
                autoCapitalize="none"
                onFocus={() => setActiveField('email')}
                onBlur={() => { onBlur(); setActiveField(null); }}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}

          <View style={styles.spacer} />

          {/* Password */}
          <Text style={styles.label}>PASSWORD</Text>
          <Controller
            control={control}
            name="password"
            rules={{
              required: "Required",
              minLength: { value: 6, message: "Min 6 characters" },
            }}
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                style={[styles.input, activeField === 'password' && styles.inputActive]}
                placeholder="••••••••"
                placeholderTextColor="#333"
                secureTextEntry
                onFocus={() => setActiveField('password')}
                onBlur={() => { onBlur(); setActiveField(null); }}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

          <View style={styles.spacer} />

          {/* Confirm Password */}
          <Text style={styles.label}>CONFIRM PASSWORD</Text>
          <Controller
            control={control}
            name="confirmPassword"
            rules={{
              required: "Required",
              validate: (val) => val === passwordValue || "Mismatch",
            }}
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                style={[styles.input, activeField === 'confirm' && styles.inputActive]}
                placeholder="••••••••"
                placeholderTextColor="#333"
                secureTextEntry
                onFocus={() => setActiveField('confirm')}
                onBlur={() => { onBlur(); setActiveField(null); }}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>}

          <Pressable 
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} 
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.buttonText}>Initialize</Text>
          </Pressable>

          <Pressable onPress={() => router.push("/login")} style={styles.linkContainer}>
            <Text style={styles.linkText}>Already have an account? Sign In</Text>
            <View style={styles.underline} />
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  inner: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 40,
  },
  header: {
    marginBottom: 48,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -1.5,
  },
  subtitle: {
    color: "#444",
    fontSize: 14,
    marginTop: 4,
  },
  form: {
    width: "100%",
  },
  label: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 2,
    marginBottom: 4,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#1a1a1a",
    color: "#fff",
    fontSize: 16,
    paddingVertical: 12,
    marginBottom: 4,
  },
  inputActive: {
    borderColor: "#fff",
  },
  errorText: {
    color: "#444",
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    marginTop: 4,
  },
  spacer: {
    height: 28,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 18,
    borderRadius: 2,
    alignItems: "center",
    marginTop: 48,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#000",
    fontWeight: "900",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  linkContainer: {
    marginTop: 32,
    alignItems: "center",
  },
  linkText: {
    color: "#444",
    fontSize: 12,
    fontWeight: "600",
  },
  underline: {
    height: 1,
    backgroundColor: "#1a1a1a",
    width: 20,
    marginTop: 8,
  },
});