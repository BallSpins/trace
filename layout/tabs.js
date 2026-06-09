import { RefreshControl, ScrollView, StyleSheet } from 'react-native'

export default function Tabs({ children, refreshing, onRefresh }) {
    return (
        <ScrollView 
            style={styles.container} 
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            { children }
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 16,
    }
})