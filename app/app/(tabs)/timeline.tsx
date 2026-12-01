import { useMemo, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  UserRound,
  Plus,
  SlidersHorizontal,
  ChevronDown,
  ArrowUpDown,
} from "lucide-react-native";
import { colors } from "../../src/theme";

type Role = "participant" | "organizer";

type CEG = {
  id: string;
  name: string;
  status: "Aberta" | "Em andamento" | "Encerrada";
  gom: string;
  openingDate: string;
  closingDate: string;
  updatedAt: string;
};

export default function Timeline() {
  const router = useRouter();

  const [role, setRole] = useState<Role>("participant");
  const [showActions, setShowActions] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState("Todas");
  const [sortBy, setSortBy] = useState("recent");

  function changeRole(nextRole: Role) {
    setRole(nextRole);
    setStatusFilter("Todas");
    setShowFilters(false);
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>Timeline</Text>
          <Pressable>
            <UserRound size={24} color={colors.title} />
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
    padding: 20,
    paddingBottom: 35,
    gap: 22,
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
});