import { useRouter } from "expo-router";
import { View, Text, Pressable, StyleSheet, SafeAreaView } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        {/* Status Indicator */}
        <View style={styles.statusBadge}>
        
        </View>

        {/* Content Section */}
        <View style={styles.content}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>
            Authentication and identity verification flow completed successfully.
          </Text>
        </View>

        {/* Action Section */}
        <View style={styles.footer}>
          <View style={styles.divider} />
          <Pressable 
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed
            ]} 
            onPress={() => router.replace("/login")}
          >
            <Text style={styles.buttonText}>Log Out</Text>
          </Pressable>
          <Text style={styles.version}>STEVEN</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  inner: {
    flex: 1,
    padding: 40,
    justifyContent: "space-between",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0a0a0a",
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#1a1a1a",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#fff", // Pure white status dot
    marginRight: 8,
  },
  statusText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  content: {
    marginTop: -100, // Visual balance
  },
  title: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "800",
    letterSpacing: -2,
  },
  subtitle: {
    color: "#444",
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
    fontWeight: "500",
  },
  footer: {
    width: "100%",
    alignItems: "center",
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#1a1a1a",
    marginBottom: 32,
  },
  button: {
    borderWidth: 1,
    borderColor: "#333",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 2,
    width: "100%",
    alignItems: "center",
  },
  buttonPressed: {
    backgroundColor: "#fff",
  },
  buttonText: {
    color: "#fff", // Text flips to black on press via style logic or simple opacity
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  version: {
    color: "#1a1a1a",
    fontSize: 10,
    fontWeight: "900",
    marginTop: 24,
    letterSpacing: 2,
  },
});