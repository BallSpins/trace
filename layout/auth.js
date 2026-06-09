import { View, StyleSheet } from 'react-native'

export default function Auth({ children }) {
    return (
        <View style={styles.container}>
        {children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#1A4578',
    }
})