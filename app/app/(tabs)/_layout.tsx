import { Tabs } from 'expo-router';
import { House, ShoppingBag, Timeline, Users } from 'lucide-react-native';
import { useAuth } from '../../src/contexts/AuthContext';

export default function RootLayout(){

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarActiveTintColor: "#fff",
                tabBarInactiveTintColor: "#d4b5b5",
                tabBarStyle: { 
                    backgroundColor: "#a3214d",
                    alignSelf: 'center',
                    height: 72,
                    borderRadius: 30,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    paddingHorizontal: 10,
                    paddingTop: 10,
                },
                tabBarItemStyle: {
                    justifyContent: "center",
                    alignItems: "center",
                },
            }}>
            <Tabs.Screen
                name="index"
                options={{
                title: "Home",
                tabBarIcon: ({ color, size }) => <House color={color} size={size} />,
                }}
            />
            <Tabs.Screen
                name="cegs"
                options={{
                title: "CEGS",
                tabBarIcon: ({ color, size }) => <Users color={color} size={size} />,
                }}
            />
            <Tabs.Screen
                name="items"
                options={{
                title: "My items",
                tabBarIcon: ({ color, size }) => (
                    <ShoppingBag color={color} size={size} />
                ),
                }}
            />
            <Tabs.Screen
                name="timeline"
                options={{
                title: "Timeline",
                tabBarIcon: ({ color, size }) => (
                    <Timeline color={color} size={size} />
                ),
                }}
            />
        </Tabs>
    )
}