import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginScreen() {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormData) => {
    Alert.alert("Authorized", `Session started for ${data.email}`);
    router.replace("/home");
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.inner}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>EMAIL ADDRESS</Text>
          <Controller
            control={control}
            name="email"
            rules={{
              required: "Required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email format",
              },
            }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="name@domain.com"
                placeholderTextColor="#444"
                keyboardType="email-address"
                autoCapitalize="none"
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}

          <View style={styles.spacer} />

          <Text style={styles.label}>PASSWORD</Text>
          <Controller
            control={control}
            name="password"
            rules={{
              required: "Required",
              minLength: { value: 6, message: "Minimum 6 characters" },
            }}
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="••••••••"
                placeholderTextColor="#444"
                secureTextEntry
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}

          <Pressable 
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed
            ]} 
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.buttonText}>Sign In</Text>
          </Pressable>

          <Pressable 
            onPress={() => router.push("/register")}
            style={styles.linkContainer}
          >
            <Text style={styles.linkText}>Create an account</Text>
            <View style={styles.underline} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    padding: 32,
  },
  header: {
    marginBottom: 48,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -1,
  },
  subtitle: {
    color: "#666",
    fontSize: 15,
    marginTop: 4,
  },
  form: {
    width: "100%",
  },
  label: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: "#222",
    color: "#fff",
    fontSize: 16,
    paddingVertical: 12,
    marginBottom: 4,
  },
  inputError: {
    borderColor: "#fff", // White border for errors in B&W theme
  },
  errorText: {
    color: "#666",
    fontSize: 11,
    marginTop: 4,
  },
  spacer: {
    height: 24,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: "center",
    marginTop: 40,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  linkContainer: {
    marginTop: 24,
    alignItems: "center",
  },
  linkText: {
    color: "#666",
    fontSize: 13,
    fontWeight: "500",
  },
  underline: {
    height: 1,
    backgroundColor: "#222",
    width: 110,
    marginTop: 4,
  },
});