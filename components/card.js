import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import fonts from '../styles/fonts'

export default function Card({ iconName, onPress = null, iconSize = 32, title = '', description = '', editable = false }) {
    const disabled = !onPress
    return (
        <TouchableOpacity 
            style={styles.container} 
            onPress={onPress} 
            activeOpacity={disabled ? 1 : 0.7}
            disabled={disabled}
        >
            <View style={styles.vectorLayout}>
                <Ionicons name={iconName} size={iconSize} color='#000' />
                <View>
                    <Text style={[fonts.boldText, styles.title]}>{title}</Text>
                    <Text style={[fonts.mediumText, styles.description]}>{description}</Text>
                </View>
            </View>
            {editable && <Text style={[fonts.regularText, styles.editable]}>Edit</Text>}
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#F9F7F7',
        paddingHorizontal: 20,
        marginVertical: 4,
        borderRadius: 8,
        height: 72,
        gap: 16,
        elevation: 2,
    },
    textLayout: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 8,   
    },
    vectorLayout: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16
    },
    title: {
        fontSize: 18,
        color: '#000',
    },
    description: {
        fontSize: 12,
        color: '#555555'
    },
    editable: {
        paddingTop: 8,
        fontSize: 12
    }
})