import React, { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import * as ImagePicker from "expo-image-picker";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

type SetupFormData = {
  firstName: string;
  lastName: string;
  profilePhoto: string;
};

export default function SetupScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedImage, setSelectedImage] = useState("");
  const [activeField, setActiveField] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SetupFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      profilePhoto: "",
    },
  });

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission needed", "Please allow gallery access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setSelectedImage(uri);
      setValue("profilePhoto", uri, { shouldValidate: true });
    }
  };

  const onSubmit = (data: SetupFormData) => {
    router.replace("/home");
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.inner} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Identity</Text>
          <Text style={styles.subtitle}>
            Completing profile for {params.email ?? "authorized user"}
          </Text>
        </View>

        <View style={styles.photoSection}>
          <Pressable style={styles.photoCircle} onPress={pickImage}>
            {selectedImage ? (
              <Image source={{ uri: selectedImage }} style={styles.image} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoPlus}>+</Text>
              </View>
            )}
          </Pressable>
          <Text style={styles.photoLabel}>UPLOAD PROFILE IMAGE</Text>
          {errors.profilePhoto && (
            <Text style={styles.errorText}>Photo Required</Text>
          )}
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>FIRST NAME</Text>
          <Controller
            control={control}
            name="firstName"
            rules={{ required: "Required" }}
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                style={[styles.input, activeField === 'first' && styles.inputActive]}
                placeholder="Enter first name"
                placeholderTextColor="#333"
                onFocus={() => setActiveField('first')}
                onBlur={() => { onBlur(); setActiveField(null); }}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.firstName && <Text style={styles.errorText}>{errors.firstName.message}</Text>}

          <View style={styles.spacer} />

          <Text style={styles.label}>LAST NAME</Text>
          <Controller
            control={control}
            name="lastName"
            rules={{ required: "Required" }}
            render={({ field: { onChange, value, onBlur } }) => (
              <TextInput
                style={[styles.input, activeField === 'last' && styles.inputActive]}
                placeholder="Enter last name"
                placeholderTextColor="#333"
                onFocus={() => setActiveField('last')}
                onBlur={() => { onBlur(); setActiveField(null); }}
                value={value}
                onChangeText={onChange}
              />
            )}
          />
          {errors.lastName && <Text style={styles.errorText}>{errors.lastName.message}</Text>}

          <Pressable 
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} 
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.buttonText}>Finish Setup</Text>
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
    marginBottom: 40,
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
    lineHeight: 20,
  },
  photoSection: {
    alignItems: "center",
    marginBottom: 48,
  },
  photoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#0a0a0a",
    borderWidth: 1,
    borderColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginBottom: 16,
  },
  photoPlaceholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  photoPlus: {
    color: "#444",
    fontSize: 24,
    fontWeight: "300",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  photoLabel: {
    color: "#444",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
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
});