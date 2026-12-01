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
  Check,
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

export default function Cegs() {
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
          <Text style={styles.logo}>Group orders</Text>
          <Pressable>
            <UserRound size={24} color={colors.title} />
          </Pressable>
        </View>

        <View style={styles.roleSelector}>
          <Pressable
            style={[
              styles.roleButton,
              role === "participant" && styles.activeRole,
            ]}
            onPress={() => changeRole("participant")}
          >
            <Text
              style={[
                styles.roleText,
                role === "participant" && styles.activeRoleText,
              ]}
            >
              PARTICIPANT
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.roleButton,
              role === "organizer" && styles.activeRole,
            ]}
            onPress={() => changeRole("organizer")}
          >
            <Text
              style={[
                styles.roleText,
                role === "organizer" && styles.activeRoleText,
              ]}
            >
              ORGANIZER
            </Text>
          </Pressable>

          <Pressable
            style={styles.addButton}
            onPress={() => setShowActions(!showActions)}
          >
            <Plus size={23} color={colors.title} />
          </Pressable>
        </View>

        {showActions && (
          <View style={styles.actionMenu}>
            <Pressable
              style={styles.actionItem}
              onPress={() => {
                setShowActions(false);
              }}
            >
              <Plus size={19} color={colors.primary} />
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>
                  Host a group order
                </Text>
                <Text style={styles.actionDescription}>
                  Create a group order and become a GOM.
                </Text>
              </View>
            </Pressable>

            <View style={styles.separator} />

            <Pressable
              style={styles.actionItem}
              onPress={() => {
                setShowActions(false);
              }}
            >
              <UserRound size={19} color={colors.primary} />
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>
                  Join with an invite code
                </Text>
                <Text style={styles.actionDescription}>
                  Join an existing group order.
                </Text>
              </View>
            </Pressable>
          </View>
        )}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {role === "participant"
              ? "MY PARTICIPATIONS"
              : "MY ORGANIZATIONS"}
          </Text>

          <Pressable
            style={styles.filterButton}
            onPress={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal
              size={17}
              color={colors.primary}
            />
            <Text style={styles.filterText}>Filter</Text>
            <ChevronDown
              size={15}
              color={colors.primary}
            />
          </Pressable>
        </View>

        {showFilters && (
          <View style={styles.filterPanel}>
            <Text style={styles.filterLabel}>STATUS</Text>

            <View style={styles.filterOptions}>
              {["All", "Open", "In progress", "Paused", "Closed"].map(
                (status) => (
                  <Pressable
                    key={status}
                    style={[
                      styles.filterChip,
                      statusFilter === status &&
                        styles.activeFilterChip,
                    ]}
                    onPress={() => setStatusFilter(status)}
                  >
                    <Text
                      style={[
                        styles.filterChipText,
                        statusFilter === status &&
                          styles.activeFilterText,
                      ]}
                    >
                      {status}
                    </Text>
                  </Pressable>
                )
              )}
            </View>

            <View style={styles.separator} />

            <Text style={styles.filterLabel}>ORDER BY</Text>

            {[
              { label: "Recent update", value: "recent" },
              { label: "GOM", value: "gom" },
              { label: "Name", value: "name" },
            ].map((option) => (
              <Pressable
                key={option.value}
                style={styles.sortOption}
                onPress={() => setSortBy(option.value)}
              >
                <Text style={styles.sortText}>
                  {option.label}
                </Text>
                {sortBy === option.value && (
                  <Check size={18} color="#a3214d"/>
                )}
              </Pressable>
            ))}
          </View>
        )}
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
  roleSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 13,
    alignItems: "center",
    borderRadius: 9,
    backgroundColor: "#eee5e5",
  },
  activeRole: {
    backgroundColor: "#7c4848",
  },
  roleText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#7c4848",
  },
  activeRoleText: {
    color: "#fff",
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 9,
    backgroundColor: "#eee5e5",
    alignItems: "center",
    justifyContent: "center",
  },
  actionMenu: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: "#eadede",
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },
  actionContent: {
    flex: 1,
    gap: 3,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.title,
  },
  actionDescription: {
    fontSize: 12,
    color: colors.text,
  },
  separator: {
    height: 1,
    backgroundColor: "#eee5e5",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.title,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  filterText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: "600",
  },
  filterPanel: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    gap: 12,
  },
  filterLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.text,
  },
  filterOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },
  filterChip: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 20,
    backgroundColor: "#f2eaea",
  },
  activeFilterChip: {
    backgroundColor: "#7c4848",
  },
  filterChipText: {
    fontSize: 11,
    color: colors.text,
  },
  activeFilterText: {
    color: "#fff",
  },
  sortOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 5,
  },
  sortText: {
    fontSize: 13,
    color: colors.title,
  }
});