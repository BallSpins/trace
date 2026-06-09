import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

import fonts from '../styles/fonts';

export default function StatCard({ title, value }) {
    return (
        <View style={styles.card}>
            <View>
                <Text style={[styles.label, fonts.boldText]}>{title}</Text>
                <Text style={[styles.value, fonts.boldText]}>{value}</Text>
            </View>

            <View style={styles.circleContainer}>
                <View style={[styles.circle, styles.circleLeft]} />
                <View style={[styles.circle, styles.circleRight]} />                
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#3F72AF',
        borderRadius: 16,
        paddingVertical: 28,
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        elevation: 5, // shadow Android
        height: 150,
        overflow: 'hidden',
        marginVertical: 20,
    },
    label: {
        color: '#fff',
        fontSize: 24,
    },
    value: {
        color: '#fff',
        fontSize: 28,
    },
    circleContainer: {
        position: "absolute",
        right: 30,
        bottom: 30,
        width: 120,
        height: 80,
        flexDirection: "row",
    },
    circle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        position: "absolute",
    },
    circleLeft: {
        backgroundColor: "#112D4E",
        left: 0,
    },
    circleRight: {
        backgroundColor: "rgba(255,255,255,0.7)",
        left: 40,
        bottom: 20,
    },
})