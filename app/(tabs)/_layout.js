import { Tabs } from "expo-router";
import { Header } from '../../components'
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <>
        <Tabs
            initialRouteName='home'
            screenOptions={{
                tabBarShowLabel: false,
                header: () => <Header />,
                lazy: true,
                backBehavior: 'history',
                tabBarActiveTintColor: '#6200ee',
                tabBarInactiveTintColor: '#000',
                tabBarStyle: {
                    paddingTop: 10,
                    paddingBottom: 10,
                    height: 70,
                },
            }}
        >
            <Tabs.Screen
                name="logs"
                options={{
                  tabBarIcon: ({ color, size }) => <Ionicons name="document-text" color={color} size={size} />,
                }}
            />
            <Tabs.Screen
                name="items"
                options={{
                  tabBarIcon: ({ color, size }) => <Ionicons name="cube" color={color} size={size} />,
                }}
            />
            <Tabs.Screen
                name="home"
                options={{
                  tabBarIcon: ({ color, size }) => <Ionicons name="home-sharp" color={color} size={size} />,
                }}
            />
            <Tabs.Screen
                name="warehouse"
                options={{
                  tabBarIcon: ({ color, size }) => <Ionicons name="business" color={color} size={size} />,
                }}
            />
            <Tabs.Screen
                name="collaborator"
                options={{
                  tabBarIcon: ({ color, size }) => <Ionicons name="people" color={color} size={size} />,
                }}
            />
        </Tabs>
    </>
  )
}
