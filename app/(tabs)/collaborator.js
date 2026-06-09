import { Tabs } from "../../layout";
import { useCallback, useState } from "react";
import { FAB, Portal } from "react-native-paper";
import { useIsFocused } from "@react-navigation/native";
import { Card, Greet, StatCard } from "../../components";
import { FlatList, StyleSheet, View } from "react-native";

export default function Collaborator() {
    const [refreshing, setRefreshing] = useState(false)
    const isFocused = useIsFocused()

    const data = [
        { iconName: 'person', name: 'user A', role: 'owner' },
        { iconName: 'person', name: 'user B', role: 'employee' },
        { iconName: 'person', name: 'user C', role: 'employee' },
    ]

    const renderItem = ({ item }) => {
        return (
            <Card
                iconName={item.iconName}
                title={item.name}
                description={item.role}
                onPress={() => {}}
            />
        )
    }

    const onRefresh = useCallback(() =>{
        setRefreshing(true)

        setTimeout(() => {
            console.log('reloaded')
            setRefreshing(false)
        }, 1500);
    }, [])

    return (
        <Tabs refreshing={refreshing} onRefresh={onRefresh}>
            <Greet title='Collaborator' />

            <StatCard title='Collaborator' value='3' />

            <View style={styles.items}>
                <FlatList
                    data={data}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => index.toString()}
                    scrollEnabled={false}
                />
            </View>

            {isFocused && (
                <Portal>
                    <FAB
                        style={styles.fab}
                        icon='plus'
                        onPress={() => console.log('fab clicked')}
                    />
                </Portal>
            )}
        </Tabs>
    )
}

const styles = StyleSheet.create({
    lowReminderContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: 16,
    },
    items: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        marginBottom: 18,
    },
    fab: {
        position: 'absolute',
        right: 24,
        bottom: 84,
    },
})