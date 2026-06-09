import { Tabs } from '../../layout'
import { useCallback, useState } from 'react'
import { useIsFocused } from '@react-navigation/native'
import { Card, Greet, StatCard } from '../../components'
import { View, StyleSheet, FlatList } from 'react-native'
import { FAB, Menu, Button, Portal } from 'react-native-paper'


export default function Items() {
    const [visible, setVisible] = useState(false)
    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState('Newest')
    const [refreshing, setRefreshing] = useState(false)

    const isFocused = useIsFocused()
    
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
        { iconName: 'cube', title: 'Item A', description: '30x' },
        { iconName: 'cube', title: 'Item B', description: '30x' },
        { iconName: 'cube', title: 'Item C', description: '30x' },
        { iconName: 'cube', title: 'Item D', description: '30x' },
        { iconName: 'cube', title: 'Item E', description: '30x' },
        { iconName: 'cube', title: 'Item E', description: '30x' },
        { iconName: 'cube', title: 'Item E', description: '30x' },
        { iconName: 'cube', title: 'Item E', description: '30x' },
        { iconName: 'cube', title: 'Item E', description: '30x' },
        { iconName: 'cube', title: 'Item E', description: '30x' },
        { iconName: 'cube', title: 'Item E', description: '30x' },
    ]

    const renderItem = ({ item }) => {
        return (
            <Card 
                iconName={item.iconName}
                title={item.title}
                description={item.description}
                onPress={() => {}}
                editable={true}
            />
        )
    }

    return (
        <Tabs refreshing={refreshing} onRefresh={onRefresh}>
            <Greet title='Inventory' />

            <StatCard title='Total Items' value='100' />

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
            
            {isFocused && (
                <Portal>
                    <FAB.Group
                        style={styles.fab}
                        open={open}
                        visible
                        icon={open ? 'close' : 'plus'}
                        actions={[
                        { icon: 'pencil', label: 'Manual', onPress: () => console.log('Pressed edit') },
                        { icon: 'barcode-scan', label: 'Scan', onPress: () => console.log('Pressed delete') },
                        ]}
                        onStateChange={({ open }) => setOpen(open)}
                        backdropColor='transparent'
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
        right: 8,
        bottom: 68,
    },
})