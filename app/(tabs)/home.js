import { useCallback, useState } from 'react'
import { Text, Menu, Button } from 'react-native-paper'
import { StyleSheet, View, TouchableOpacity, FlatList } from 'react-native'

import { Tabs } from '../../layout'
import { Card, Greet } from '../../components'
import fonts from '../../styles/fonts'
import { useRouter } from 'expo-router'

export default function Home() {
    const router = useRouter()
    const user = 'employee'

    const [visible, setVisible] = useState(false)
    const [selected, setSelected] = useState('Newest')
    const [refreshing, setRefreshing] = useState(false)

    const onRefresh = useCallback(() =>{
        setRefreshing(true)

        setTimeout(() => {
            console.log('reloaded')
            setRefreshing(false)
        }, 1500);
    }, [])

    const toggleMenu = () => setVisible(!visible)

    const onSelect = (value) => {
        setSelected(value)
        toggleMenu()
    }

    const data = [
        { id: '1', iconName: 'cube', title: 'Item As', description: '3x (limits: 10)', data: {information: {id: "TASK-010",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}}},
        { id: '2', iconName: 'cube', title: 'Item B', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '3', iconName: 'cube', title: 'Item C', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '4', iconName: 'cube', title: 'Item D', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '5', iconName: 'cube', title: 'Item E', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '6', iconName: 'cube', title: 'Item E', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '7', iconName: 'cube', title: 'Item E', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '8', iconName: 'cube', title: 'Item E', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '9', iconName: 'cube', title: 'Item E', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '10', iconName: 'cube', title: 'Item E', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '11', iconName: 'cube', title: 'Item E', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
        { id: '12', iconName: 'cube', title: 'Item E', description: '3x (limits: 10)', data: {information: {id: "TASK-001",checker: "Fauzan",location: "Warehouse A - Section 3",datetime: "2025-09-26 14:30"},summary: {total: 120,matched: 115,discrepancy: 5}} },
    ]

    const renderItem = ({ item }) => {
        return (
            <Card 
                iconName={item.iconName}
                title={item.title}
                description={item.description}
                onPress={() => {
                    if (user == 'admin') {
                        router.push({
                            pathname: '/(addition)/report-view',
                            params: {
                                data: JSON.stringify(item.data)
                            }
                        })
                    } else if (user == 'employee') {
                        router.push({
                            pathname: '/(addition)/report-assigned',
                            params: {
                                data: JSON.stringify(item.data)
                            }
                        })
                    }
                }}
            />
        )
    }

    const onCreateClick = () => router.push('/(addition)/report-create')
    // const onCreateClick = () => router.push('/(addition)/report-assigned')

    return (
        <Tabs refreshing={refreshing} onRefresh={onRefresh}>
            <Greet title='Hello, John!' />

            <TouchableOpacity style={styles.startButton} activeOpacity={0.7} onPress={onCreateClick}>
                <Text style={[fonts.boldText, styles.startButtontext]}>Start Stock Count</Text>
            </TouchableOpacity>
            
            <View style={styles.lowReminderContainer}>
                <Text style={[fonts.boldText, styles.lowStockItem]}>Low Stock Items</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                    <Menu
                        visible={visible}
                        onDismiss={toggleMenu}
                        anchor={
                            <Button mode="outlined" onPress={toggleMenu}>
                                {selected}
                            </Button>
                        }
                        anchorPosition='bottom'
                    >
                        <Menu.Item onPress={() => onSelect('Newest')} title="Newest" />
                        <Menu.Item onPress={() => onSelect('Oldest')} title="Oldest" />
                        <Menu.Item onPress={() => onSelect('Lowest')} title="Lowest" />
                        <Menu.Item onPress={() => onSelect('Highest')} title="Highest" />
                    </Menu>
                </View>
            </View>
            
            <View style={styles.items}>
                <FlatList 
                    data={data}
                    renderItem={renderItem}
                    keyExtractor={(item, index) => index.toString()}
                    scrollEnabled={false}
                />
            </View>
        </Tabs>
    )
}

const styles = StyleSheet.create({
    startButton: {
        marginVertical: 24,
        paddingVertical: 24,
        backgroundColor: '#3F72AF',
        borderRadius: 15,
        elevation: 7,
    },
    startButtontext: {
        color: '#fff',
        fontSize: 20,
        textAlign: 'center',
    },
    lowStockItem: {
        fontSize: 20,
    },
    lowReminderContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    items: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        marginBottom: 18,
    }
})