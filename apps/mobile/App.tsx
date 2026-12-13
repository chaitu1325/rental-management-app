import { StatusBar, StyleSheet, Text, View } from "react-native";

const destinations = ["Home", "Properties / Work", "Tasks", "Messages", "Account"];

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.brand}>Rental Management</Text>
        <Text style={styles.environment}>Development build</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>Workspace foundation</Text>
        <Text style={styles.title}>Manage your rentals on the move.</Text>
        <Text style={styles.description}>
          The Android and iOS application shell is ready for the product
          workflows that will be introduced in later stories.
        </Text>
        <View style={styles.navigation} accessibilityRole="list">
          {destinations.map((destination) => (
            <View key={destination} style={styles.navigationItem}>
              <Text style={styles.navigationText}>{destination}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    paddingTop: 56,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#dce4ee",
  },
  brand: {
    color: "#182230",
    fontSize: 18,
    fontWeight: "700",
  },
  environment: {
    marginTop: 5,
    color: "#637286",
    fontSize: 12,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 42,
  },
  eyebrow: {
    color: "#42658e",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    marginTop: 12,
    color: "#182230",
    fontSize: 34,
    fontWeight: "700",
    lineHeight: 40,
  },
  description: {
    marginTop: 14,
    color: "#5d6b7c",
    fontSize: 16,
    lineHeight: 24,
  },
  navigation: {
    gap: 10,
    marginTop: 30,
  },
  navigationItem: {
    borderWidth: 1,
    borderColor: "#dce4ee",
    borderRadius: 10,
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  navigationText: {
    color: "#30465f",
    fontSize: 15,
    fontWeight: "600",
  },
});
