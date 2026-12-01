import { useRouter } from "expo-router";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PlusCircle, Users, ArrowRight, UserRound } from "lucide-react-native";
import { colors } from "../../src/theme";

export default function Home() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logo}>Welcome to Hallyul</Text>
          <Pressable>
            <UserRound size={24} color={colors.title} />
          </Pressable>
        </View>

        <View style={styles.header2}>
          <Text style={styles.subtitle}>
            What are you up to today?
          </Text>
        </View>

        <View style={styles.cards}>
          <Pressable
            style={styles.card}
          >

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>
                Create a group order
              </Text>

              <Text style={styles.cardDescription}>
                Host a group order, manage claims, and become a GOM.
              </Text>

              <View style={styles.cardAction}>
                <Text style={styles.actionText}>
                  Start hosting
                </Text>
                <ArrowRight size={18} color={colors.primary} />
              </View>
            </View>
          </Pressable>

          <Pressable
            style={styles.card}
          >

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>
                Join a group order
              </Text>

              <Text style={styles.cardDescription}>
                Got an invite code? Use it to join a group order as a buyer.
              </Text>

              <View style={styles.cardAction}>
                <Text style={styles.actionText}>
                  Enter code
                </Text>
                <ArrowRight size={18} color={colors.primary} />
              </View>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: 27,
    fontWeight: "700",
    color: colors.title,
  },
  header2: {
    marginBottom: 32,
    gap: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text,
  },
  cards: {
    gap: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    gap: 16,
  },
  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#f7eeee",
    alignItems: "center",
    justifyContent: "center",
  },
  cardContent: {
    gap: 10,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.title,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.text,
  },
  cardAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  actionText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: "700",
  },
});