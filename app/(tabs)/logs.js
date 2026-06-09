import { Tabs } from '../../layout'
import { useCallback, useState } from 'react'
import { Menu, Button } from 'react-native-paper'
import { Card, Greet, StatCard } from '../../components'
import { View, StyleSheet, FlatList } from 'react-native'


export default function Logs() {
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
        { iconName: 'time-outline', title: 'Item A', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item B', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item C', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item D', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item E', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item E', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item E', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item E', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item E', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item E', description: '20 December 2022' },
        { iconName: 'time-outline', title: 'Item E', description: '20 December 2022' },
    ]

    const renderItem = ({ item }) => {
        return (
            <Card 
                iconName={item.iconName}
                title={item.title}
                description={item.description}
                onPress={() => {}}
            />
        )
    }

    return (
        <Tabs refreshing={refreshing} onRefresh={onRefresh}>
            <Greet title='Logs' />

            <StatCard title='Total Logs' value='100' />

            <View style={styles.lowReminderContainer}>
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
})