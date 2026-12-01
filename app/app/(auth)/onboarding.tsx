import { FlatList, Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ClipboardList, PackageCheck, ShoppingBag, Users } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

const SLIDES = [
    {
        icon: Users,
        title: "Group buying in one place",
        text: "Bring people, orders and payments together in one app, no spreadsheets or chats.",
    },
    {
        icon: ClipboardList,
        title: "Organize the purchase",
        text: "Set items, prices and a deadline, and see who has already joined.",
    },
    {
        icon: ShoppingBag,
        title: "Pick your items",
        text: "Join a purchase, choose what you want and see how much you owe.",
    },
    {
        icon: PackageCheck,
        title: "Track every step",
        text: "From order to delivery, follow the status and get notified when it arrives.",
    },
]

export default function Onboarding(){
    const router = useRouter();
    const { width } = useWindowDimensions();
    const [index, setIndex] = useState<number>(0);
    const isLast = index === SLIDES.length - 1;

    return(
            <SafeAreaView style={styles.container}>
                <FlatList
                    data={SLIDES}
                    keyExtractor={(item) => item.title}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    onMomentumScrollEnd={(event) => setIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
                    renderItem={({ item }) => (
                        <View style={[styles.slide, { width }]}>
            <item.icon size={96} color={PRIMARY} strokeWidth={1.5} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.footer}>
        {isLast ? (
          <>
            <Pressable style={styles.button} onPress={() => router.push("/register")}>
              <Text style={styles.buttonText}>Sign in</Text>
            </Pressable>
            <Pressable onPress={() => router.push("/login")}>
              <Text style={styles.link}>Already have an account?</Text>
            </Pressable>
          </>
        ) : null}
      </View>
            </SafeAreaView>
    )
}

const PRIMARY = "rgb(163, 33, 77)";

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fbf4f5" },
  slide: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 16 },
  title: { fontSize: 26, fontWeight: "700", color: "#3b1f2b", textAlign: "center" },
  text: { fontSize: 16, lineHeight: 24, color: "#7c4848", textAlign: "center" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 8, marginBottom: 16 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#d4b5b5" },
  dotActive: { backgroundColor: PRIMARY },
  footer: { height: 120, paddingHorizontal: 24, gap: 16, alignItems: "center" },
  button: {
    alignSelf: "stretch",
    height: 52,
    borderRadius: 14,
    backgroundColor: PRIMARY,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  link: { color: PRIMARY, fontSize: 16, fontWeight: "600" },
});